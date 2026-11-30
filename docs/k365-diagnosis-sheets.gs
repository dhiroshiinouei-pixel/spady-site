// Deploy as the workbook owner. No editor or link access to the workbook is required for applicants.
const K365_TAB = '診断申込';
const K365_HEADERS = ['受付日時（JST）','紹介ID','店舗・施設名','ご担当者名','メールアドレス','電話番号','本部共有の同意','送付識別ID','状況','本部への共有日','メモ','受付キー'];
const K365_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
function k365Json(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
function k365SafeText(value) {
  // Force literal strings (including leading zero and plus sign in phone numbers).
  return "'" + value;
}
function doPost(event) {
  try {
    const raw = event && event.postData && event.postData.contents;
    if (!raw || raw.length > 6000) return k365Json({ok:false});
    const envelope = JSON.parse(raw);
    const props = PropertiesService.getScriptProperties();
    const secret = props.getProperty('K365_SHEETS_SECRET');
    const id = props.getProperty('K365_SHEET_ID');
    if (!/^[0-9a-f]{64}$/.test(secret || '') || !id || typeof envelope.payload !== 'string' ||
        !/^\d{13}$/.test(envelope.timestamp) || Math.abs(Date.now() - Number(envelope.timestamp)) > 120000 ||
        !/^[0-9a-f]{64}$/.test(envelope.digest)) return k365Json({ok:false});
    const expected = Utilities.computeHmacSha256Signature(envelope.timestamp + '.' + envelope.payload, secret, Utilities.Charset.UTF_8)
      .map(n => ((n + 256) % 256).toString(16).padStart(2,'0')).join('');
    let diff = 0;
    for (let i=0;i<64;i++) diff |= expected.charCodeAt(i) ^ envelope.digest.charCodeAt(i);
    if (diff) return k365Json({ok:false});
    const d = JSON.parse(envelope.payload);
    const limits = {store:120,name:100,email:200,phone:32,ref:27,request_key:36,consent:3};
    if (Object.keys(d).length !== Object.keys(limits).length ||
        Object.keys(limits).some(k => typeof d[k] !== 'string' || d[k].length > limits[k] || /[\x00-\x1f\x7f]/.test(d[k])) ||
        !d.store.trim() || !d.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) ||
        !/^[0-9+()\-\s]{6,32}$/.test(d.phone) || !/^\d{6,15}$/.test(d.phone.replace(/[^0-9]/g,'')) ||
        d.consent !== 'yes' || !K365_UUID.test(d.request_key) || (d.ref && !/^sp_[A-Za-z0-9_-]{24}$/.test(d.ref))) return k365Json({ok:false});
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(5000)) return k365Json({ok:false});
    try {
      const tab = SpreadsheetApp.openById(id).getSheetByName(K365_TAB);
      if (!tab || JSON.stringify(tab.getRange(1,1,1,12).getValues()[0]) !== JSON.stringify(K365_HEADERS)) return k365Json({ok:false});
      const last = tab.getLastRow();
      const old = last > 1 && tab.getRange(2,12,last-1,1).createTextFinder(d.request_key).matchEntireCell(true).findNext();
      if (old) {
        const prev = tab.getRange(old.getRow(),2,1,7).getValues()[0];
        const expectedValues = [d.store,d.name,d.email,d.phone,'同意済み',d.ref];
        if (prev.slice(1).some((v,i) => String(v) !== expectedValues[i])) return k365Json({ok:false});
        return k365Json({ok:true,id:prev[0],request_key:d.request_key});
      }
      const refId = 'SP-' + Utilities.getUuid();
      tab.appendRow([Utilities.formatDate(new Date(),'Asia/Tokyo','yyyy-MM-dd HH:mm:ss'),refId,k365SafeText(d.store),
        k365SafeText(d.name),k365SafeText(d.email),k365SafeText(d.phone),'同意済み',d.ref,'新規','','',d.request_key]);
      SpreadsheetApp.flush();
      return k365Json({ok:true,id:refId,request_key:d.request_key});
    } finally { lock.releaseLock(); }
  } catch (_) { return k365Json({ok:false}); }
}
