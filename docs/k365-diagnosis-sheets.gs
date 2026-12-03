// Deploy as the workbook owner. No editor or link access to the workbook is required for applicants.
const K365_TAB = '診断申込';
const K365_HEADERS = ['受付日時（JST）','紹介ID','店舗・施設名','ご担当者名','メールアドレス','電話番号','本部共有の同意','送付識別ID','状況','本部への共有日','メモ','受付キー','LINE通知','通知試行回数','最終試行日時','LINE用紹介文','自動通知期限'];
const K365_DETAILS = {last_name:49,first_name:49,consultation:1000,location:100,store_count:20};
const K365_EXTRA_HEADERS = ['姓','名','ご相談内容','店舗所在地（都道府県・地域）','店舗数'];
const K365_SOURCE_HEADERS = ['申込LP','流入区分'];
const K365_SOURCE_LPS = ['general','restaurant','lodging','salon'];
const K365_SOURCE_CHANNELS = ['outreach','email','meta_ads','google_ads','other_paid','unattributed'];
const K365_STORE_COUNTS = ['','1店舗','2店舗','3〜5店舗','6〜10店舗','11店舗以上'];
const K365_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
function k365Json(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
// Called only under the intake lock, after checking the request key.
function k365NextReferral(tab, last, props) {
  const key = 'K365_REFERRAL_SEQUENCE';
  const stored = Number(props.getProperty(key) || 0);
  if (!Number.isSafeInteger(stored) || stored < 0 || stored >= 999999999) throw new Error('Invalid referral sequence');
  let highest = stored;
  if (last > 1) {
    for (const [value] of tab.getRange(2,2,last-1,1).getValues()) {
      const match = /^SP-((?!0+$)\d{3,9})$/.exec(String(value));
      if (match) highest = Math.max(highest, Number(match[1]));
    }
  }
  const next = highest + 1;
  if (next > 999999999) throw new Error('Referral sequence exhausted');
  // Reserve first; a failed append can skip a number but can never reuse one.
  props.setProperty(key,String(next));
  return 'SP-' + String(next).padStart(3,'0');
}
function k365SafeText(value) {
  // Force literal strings (including leading zero and plus sign in phone numbers).
  return "'" + value;
}
function k365CopyText(id, store, phone) {
  return ['口コミ365の無料診断をご希望の店舗をご紹介します。','紹介：Spady（井上博史）','紹介ID：'+id,
    '店舗・施設名：'+store,'電話番号：'+phone,'本部への情報共有：同意済み',
    'お客様へのご連絡と日程調整をお願いいたします。'].join('\n');
}
function doPost(event) {
  try {
    const raw = event && event.postData && event.postData.contents;
    if (!raw || raw.length > 16000) return k365Json({ok:false});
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
    if (d?.kind === 'outreach-access-v1') return k365OutreachAccess(props,d);
    if (d?.kind === 'line-owner-pair') return k365PairOwner(props,d);
    const limits = {store:120,name:100,email:200,phone:32,ref:27,request_key:36,consent:3};
    const extended = Object.keys(K365_DETAILS).some(k => Object.prototype.hasOwnProperty.call(d,k));
    if (extended) Object.assign(limits,K365_DETAILS);
    const attributed = Object.prototype.hasOwnProperty.call(d,'lp_source') || Object.prototype.hasOwnProperty.call(d,'lead_channel');
    if (attributed) {
      if (!K365_SOURCE_LPS.includes(d.lp_source) || !K365_SOURCE_CHANNELS.includes(d.lead_channel)) return k365Json({ok:false});
      Object.assign(limits,{lp_source:12,lead_channel:12});
    }
    if (Object.keys(d).length !== Object.keys(limits).length ||
        Object.keys(limits).some(k => typeof d[k] !== 'string' || d[k].length > limits[k] || (k === 'consultation' ? /[\x00-\x08\x0b-\x1f\x7f]/ : /[\x00-\x1f\x7f]/).test(d[k])) ||
        !d.store.trim() || !d.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) ||
        !/^[0-9+()\-\s]{6,32}$/.test(d.phone) || !/^\d{6,15}$/.test(d.phone.replace(/[^0-9]/g,'')) ||
        d.consent !== 'yes' || !K365_UUID.test(d.request_key) || (d.ref && !/^sp_[A-Za-z0-9_-]{24}$/.test(d.ref))) return k365Json({ok:false});
    if (extended && (!d.last_name.trim() || !d.first_name.trim() || !d.consultation.trim() ||
        d.name !== d.last_name + ' ' + d.first_name || !K365_STORE_COUNTS.includes(d.store_count))) return k365Json({ok:false});
    const detailValues = extended ? Object.keys(K365_DETAILS).map(k => d[k]) : K365_EXTRA_HEADERS.map(()=>'');
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(5000)) return k365Json({ok:false});
    try {
      const tab = SpreadsheetApp.openById(id).getSheetByName(K365_TAB);
      if (!tab || JSON.stringify(tab.getRange(1,1,1,K365_HEADERS.length).getValues()[0]) !== JSON.stringify(K365_HEADERS)) return k365Json({ok:false});
      const extraStart = K365_HEADERS.length + 1;
      if (extended && JSON.stringify(tab.getRange(1,extraStart,1,K365_EXTRA_HEADERS.length).getValues()[0]) !== JSON.stringify(K365_EXTRA_HEADERS)) return k365Json({ok:false});
      const sourceStart = extraStart + K365_EXTRA_HEADERS.length;
      const sourceHeaders = attributed && tab.getRange(1,sourceStart,1,K365_SOURCE_HEADERS.length).getValues()[0];
      const sourceReady = attributed && JSON.stringify(sourceHeaders) === JSON.stringify(K365_SOURCE_HEADERS);
      const last = tab.getLastRow();
      const old = last > 1 && tab.getRange(2,12,last-1,1).createTextFinder(d.request_key).matchEntireCell(true).findNext();
      if (old) {
        const prev = tab.getRange(old.getRow(),2,1,7).getValues()[0];
        const expectedValues = [d.store,d.name,d.email,d.phone,'同意済み',d.ref];
        if (prev.slice(1).some((v,i) => String(v) !== expectedValues[i])) return k365Json({ok:false});
        const extra = tab.getRange(old.getRow(),extraStart,1,K365_EXTRA_HEADERS.length).getValues()[0];
        if (extra.some((v,i) => String(v) !== detailValues[i])) return k365Json({ok:false});
        if (sourceReady) {
          const [previousLp, previousChannel] = tab.getRange(old.getRow(),sourceStart,1,2).getValues()[0];
          if ((previousLp || previousChannel) && (previousLp !== d.lp_source || previousChannel !== d.lead_channel)) return k365Json({ok:false});
        }
        return k365Json({ok:true,id:prev[0],request_key:d.request_key});
      }
      const refId = k365NextReferral(tab,last,props);
      tab.appendRow([Utilities.formatDate(new Date(),'Asia/Tokyo','yyyy-MM-dd HH:mm:ss'),refId,k365SafeText(d.store),
        k365SafeText(d.name),k365SafeText(d.email),k365SafeText(d.phone),'同意済み',d.ref,'新規','','',d.request_key,'待機',0,'',k365CopyText(refId,d.store,d.phone),Date.now()+20*60*60*1000,
        ...(extended || sourceReady ? detailValues.map(v => v ? k365SafeText(v) : '') : []),
        ...(sourceReady ? [d.lp_source,d.lead_channel] : [])]);
      SpreadsheetApp.flush();
      return k365Json({ok:true,id:refId,request_key:d.request_key});
    } finally { lock.releaseLock(); }
  } catch (_) { return k365Json({ok:false}); }
}

// Signed, minimal access statistics. Only pre-issued links may change a row.
const K365_OUTREACH_HEADERS = ['送付識別ID','施設名','営業メール用リンク','計測状態','計測期限（JST）','アクセス回数','初回アクセス（JST）','最終アクセス（JST）'];
// Run as owner from the Apps Script editor. Issue IDs for rows marked 準備中 with a
// facility name and a blank A cell. The key never leaves script properties.
function issueK365OutreachLinks() {
  const props=PropertiesService.getScriptProperties();
  const key=props.getProperty('K365_SHEETS_SECRET') || '';
  const id=props.getProperty('K365_OUTREACH_LEDGER_ID') || '';
  if (!/^[a-f0-9]{64}$/.test(key) || !/^[A-Za-z0-9_-]{25,100}$/.test(id) ||
      id===props.getProperty('K365_SHEET_ID')) throw new Error('Outreach settings missing');
  const tab=SpreadsheetApp.openById(id).getSheetByName('口コミ365_リンク反応');
  if (!tab || JSON.stringify(tab.getRange(1,1,1,8).getValues()[0])!==JSON.stringify(K365_OUTREACH_HEADERS)) throw new Error('Outreach headers missing');
  const lock=LockService.getScriptLock();
  if (!lock.tryLock(1000)) throw new Error('Outreach sheet busy');
  try {
    const last=tab.getLastRow();
    if (last<2) return 0;
    const rows=tab.getRange(2,1,last-1,8).getValues();
    const used=new Set(rows.map(r=>r[0]).filter(Boolean));
    let written=0;
    for (let i=0;i<rows.length;i++) {
      const [existing,name,url,state,expiry,count,first,recent]=rows[i];
      if (existing || !name || url || state!=='準備中' || count!==0 || first || recent ||
          typeof expiry!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(expiry)) continue;
      const hex=Utilities.getUuid().replace(/-/g,'').slice(-18);
      const bytes=(hex.match(/../g)||[]).map(h=>{const n=parseInt(h,16);return n>127?n-256:n;});
      const nonce=Utilities.base64EncodeWebSafe(bytes);
      const tag=Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature('k365.outreach.link.v1.'+nonce,key,Utilities.Charset.UTF_8)).slice(0,12);
      const ref='sp_'+nonce+tag;
      if (used.has(ref)) throw new Error('Outreach ID collision. Retry.');
      tab.getRange(i+2,1).setValue(ref);
      tab.getRange(i+2,3).setValue('https://spady.net/meo-tool3/?ref='+ref);
      used.add(ref);
      written++;
    }
    SpreadsheetApp.flush();
    return written;
  } finally { lock.releaseLock(); }
}

function k365OutreachAccess(props,d) {
  const id = props.getProperty('K365_OUTREACH_LEDGER_ID') || '';
  if (!/^[A-Za-z0-9_-]{25,100}$/.test(id) || id===props.getProperty('K365_SHEET_ID') ||
      Object.keys(d).length!==2 || typeof d.ref!=='string' || !/^sp_[A-Za-z0-9_-]{24}$/.test(d.ref)) return k365Json({ok:false});
  const tab=SpreadsheetApp.openById(id).getSheetByName('口コミ365_リンク反応');
  if (!tab || JSON.stringify(tab.getRange(1,1,1,8).getValues()[0])!==JSON.stringify(K365_OUTREACH_HEADERS)) return k365Json({ok:false});
  const lock=LockService.getScriptLock();
  if (!lock.tryLock(300)) return k365Json({ok:false});
  try {
    const last=tab.getLastRow();
    if (last<2) return k365Json({ok:true});
    const matches=tab.getRange(2,1,last-1,1).createTextFinder(d.ref).matchEntireCell(true).matchCase(true).findAll();
    if (matches.length!==1) return k365Json({ok:true});
    const row=matches[0].getRow();
    const [state,expiry,count,first,previous]=tab.getRange(row,4,1,5).getValues()[0];
    const now=new Date(Date.now());
    const stamp=Utilities.formatDate(now,'Asia/Tokyo','yyyy-MM-dd HH:mm:ss');
    if (state!=='有効' || typeof expiry!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(expiry) || expiry<stamp.slice(0,10)) return k365Json({ok:true});
    if (!Number.isSafeInteger(count) || count<0 || count>=100000000) return k365Json({ok:false});
    const earlier=typeof previous==='string' && /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(previous)
      ? Date.parse(previous.replace(' ','T')+'+09:00') : NaN;
    const increment=!Number.isFinite(earlier) || +now-earlier>=300000;
    tab.getRange(row,6,1,3).setValues([[count+(increment?1:0),first || stamp,stamp]]);
    SpreadsheetApp.flush();
    return k365Json({ok:true});
  } finally { lock.releaseLock(); }
}

// Install a time trigger (every 1 minute). This is independent of application receipt.
function notifyK365Owner() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('K365_LINE_ENABLED') !== 'true') return;
  const owner = props.getProperty('K365_LINE_OWNER_USER_ID') || '';
  const token = props.getProperty('K365_LINE_ACCESS_TOKEN') || '';
  const sheetId = props.getProperty('K365_SHEET_ID');
  // Never accept destinations from the public request or from the spreadsheet.
  if (!/^U[0-9a-f]{32}$/.test(owner) || !token || !sheetId) return;
  const lock = LockService.getUserLock();
  if (!lock.tryLock(1000)) return;
  try {
    const tab = SpreadsheetApp.openById(sheetId).getSheetByName(K365_TAB);
    if (!tab || JSON.stringify(tab.getRange(1,1,1,K365_HEADERS.length).getValues()[0]) !== JSON.stringify(K365_HEADERS)) return;
    const last = tab.getLastRow();
    if (last < 2) return;
    const finder=tab.getRange(2,13,last-1,1).createTextFinder('待機').matchEntireCell(true);
    for (const item of finder.findAll().slice(0,8)) {
      const row=item.getRow(), vals=tab.getRange(row,1,1,K365_HEADERS.length).getValues()[0];
      const [,_id,store,,,phone,consent,,,,,key,state,count,at,,expiry]=vals;
      if (state !== '待機') continue;
      const now=Date.now();
      const attempts=Number(count)||0;
      if (!/^SP-(?:(?!0+$)\d{3,9}|[0-9a-f-]{36})$/.test(_id) || !K365_UUID.test(key) || consent !== '同意済み' ||
          typeof store !== 'string' || !store.trim() || store.length > 120 || /[\x00-\x1f\x7f]/.test(store) ||
          typeof phone !== 'string' || !/^[0-9+()\-\s]{6,32}$/.test(phone) || !/^\d{6,15}$/.test(phone.replace(/[^0-9]/g,'')) ||
          !Number.isFinite(Number(expiry)) || Number(expiry) < now || attempts >= 3) {
        tab.getRange(row,13).setValue('手動確認'); continue;
      }
      if (now - Number(at || 0) < 60000) continue;
      const outgoing={
        to:owner,
        messages:[{type:'text',text:'口コミ365の無料診断申込みが1件入りました。次のメッセージを確認して、必要に応じて本部のグループLINEへコピーしてください。'},
          {type:'text',text:k365CopyText(_id,store,phone)}],
      };
      let delivered=false, retry=true;
      try {
        const response=UrlFetchApp.fetch('https://api.line.me/v2/bot/message/push',{
          method:'post',contentType:'application/json',payload:JSON.stringify(outgoing),muteHttpExceptions:true,followRedirects:false,
          headers:{Authorization:'Bearer '+token,'X-Line-Retry-Key':key},
        });
        const code=response.getResponseCode();
        const headers=response.getAllHeaders();
        delivered=code === 200 || (code === 409 && Object.keys(headers).some(k=>k.toLowerCase()==='x-line-accepted-request-id' && headers[k]));
        retry=code>=500 || code===429;
      } catch (_) { /* Keep the sheet entry; retry once the transient error has passed. */ }
      const next=delivered?'LINE受付済み':retry&&attempts+1<3?'待機':'手動確認';
      tab.getRange(row,13,1,3).setValues([[next,attempts+1,now]]);
    }
  } finally { lock.releaseLock(); }
}

function k365PairOwner(props,d) {
  if (Object.keys(d).length !== 2 || !/^U[0-9a-f]{32}$/.test(d.owner || '') ||
      props.getProperty('K365_LINE_ENABLED') === 'true') return k365Json({ok:false});
  const until = Number(props.getProperty('K365_LINE_PAIRING_UNTIL'));
  if (!Number.isSafeInteger(until) || until <= Date.now() || until - Date.now() > 1800000) return k365Json({ok:false});
  const token=props.getProperty('K365_LINE_ACCESS_TOKEN');
  if(!token) return k365Json({ok:false});
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(5000)) return k365Json({ok:false});
  try {
    if(Number(props.getProperty('K365_LINE_PAIRING_UNTIL')) !== until ||
       props.getProperty('K365_LINE_ENABLED') === 'true') return k365Json({ok:false});
    const r=UrlFetchApp.fetch('https://api.line.me/v2/bot/profile/'+d.owner,{
      method:'get',headers:{Authorization:'Bearer '+token},muteHttpExceptions:true,followRedirects:false,
    });
    if(r.getResponseCode()!==200 || JSON.parse(r.getContentText()).userId!==d.owner) return k365Json({ok:false});
    props.setProperty('K365_LINE_OWNER_USER_ID',d.owner);
    props.deleteProperty('K365_LINE_PAIRING_UNTIL');
    return k365Json({ok:true,paired:true});
  } finally {lock.releaseLock();}
}
