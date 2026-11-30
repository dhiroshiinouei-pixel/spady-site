import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHmac } from 'node:crypto';
import vm from 'node:vm';
import path from 'node:path';
// Run from the spady-site repository with Node 22+ and Playwright, or set SPADY_REPO.
// Set PLAYWRIGHT_MODULE to a local Playwright ESM path when using a bundled runtime.
// Set PLAYWRIGHT_CHANNEL=chrome to use installed Chrome instead of Playwright Chromium.
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');


const repo = path.resolve(process.env.SPADY_REPO || process.cwd());
const { onRequestGet, onRequestPost } = await import(path.join(repo, 'functions/api/meo-tool/diagnosis.js'));
const files = path.join(repo, 'public');
const endpoint = '/api/meo-tool/diagnosis';
const live = 'https://spady.net';
const preview = 'http://localhost:21994';
const script = await readFile(path.join(repo, 'docs/k365-diagnosis-sheets.gs'), 'utf8');
const env = { K365_SHEETS_ENABLED: 'true', K365_SHEETS_SECRET: '1'.repeat(64), K365_SHEETS_WEBAPP: 'https://script.google.com/macros/s/localtest/exec' };
const blocked = [];
const rows = [];
const props = new Map([['K365_SHEET_ID', 'memory-only'], ['K365_SHEETS_SECRET', env.K365_SHEETS_SECRET]]);
let posts = [];
const locationValues = values => ({ getValues: () => values });
const tab = {
  getLastRow: () => rows.length + 1,
  appendRow: row => rows.push(row),
  getRange(row, col, height, width) {
    if (row === 1) return locationValues([col === 18 ? ctx.extras : ctx.headers]);
    if (row === 2 && col === 2 && width === 1) return locationValues(rows.slice(0, height).map(r => [r[1]]));
    if (col === 18) return locationValues([Array.from({length: 5}, (_, i) => String(rows[row-2][17+i] ?? '').replace(/^'/, ''))]);
    if (col === 12) return { createTextFinder(value) {
      return {matchEntireCell: () => ({findNext() {
        const i = rows.findIndex(r => r[11] === value);
        return i < 0 ? null : { getRow: () => i + 2 };
      }})};
    }};
    return locationValues([rows[row-2].slice(1,8).map(v => String(v).replace(/^'/, ''))]);
  }
};
const ctx = vm.createContext({
  ContentService: {createTextOutput: v => ({setMimeType: () => JSON.parse(v)}), MimeType: {JSON: 'json'}},
  PropertiesService: {getScriptProperties: () => ({getProperty: k => props.get(k) || null, setProperty: (k,v) => props.set(k,v)})},
  Utilities: {Charset:{UTF_8:'utf8'},computeHmacSha256Signature:(s,k)=>[...createHmac('sha256',k).update(s).digest()], formatDate: () => '2026-11-30 00:00:00'},
  LockService: {getScriptLock: () => ({tryLock:()=>true,releaseLock(){}})},
  SpreadsheetApp: {openById: k => {assert.equal(k, 'memory-only'); return {getSheetByName: () => tab};},flush(){}},
});
vm.runInContext(script + '\nthis.headers=K365_HEADERS; this.extras=K365_EXTRA_HEADERS; this.receive=doPost;', ctx);
// Replace outbound Node fetch. Apps Script runs in-memory with no UrlFetchApp or network access.
globalThis.fetch = async (target, options) => {
  assert.equal(target, env.K365_SHEETS_WEBAPP);
  assert.equal(options.method, 'POST');
  return Response.json(ctx.receive({postData: {contents: options.body}}));
};

const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
  headless: true,
  args: ['--disable-background-networking', '--host-resolver-rules=MAP * ~NOTFOUND'],
});
const userAgentErrors = [];
const results = [];
const langs = ['ja','en','zh-Hant','zh-Hans'];
const clinicHeading = {
  "ja": "貴院のGoogleマップを無料で診断",
  "en": "A free Google Maps assessment for your clinic",
  "zh-Hans": "免费查看贵院的 Google 地图资料",
  "zh-Hant": "免費檢視貴院的 Google 地圖商家資訊"
};
const consultationExample = {
  ja: /「吉祥寺 整体」での自院の順位.*口コミへの返信/,
  en: /rank for ‘Kichijoji seitai’.*replying to reviews/,
  'zh-Hans': /吉祥寺 整体.*排名.*回复评价/,
  'zh-Hant': /吉祥寺 整體.*搜尋排名.*回覆評論/,
};
const successText = ['お申し込みを受け付けました。','Your application has been received.','已收到您的申請。','已收到您的申请。'];
const sampleText = ['模擬送信が完了しました。','Simulated submission complete.','模擬送出已完成。','模拟提交已完成。'];
const types = {'.html': 'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.jpeg':'image/jpeg','.jpg':'image/jpeg','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.ico':'image/x-icon','.json':'application/json'};

async function scenario(origin, lang, {outreach = false, unavailable = false, savedLanguage = false} = {}) {
  const index = langs.indexOf(lang);
  const countBefore = rows.length;
  const context = await browser.newContext({ locale: 'ja-JP', serviceWorkers:'block', viewport:{ width: 1024, height: 800 }, reducedMotion:'reduce' });
  // A saved consent for the original LP must not enable measurement on this path.
  await context.addInitScript(() => { try { localStorage.setItem('spady_k365_meta_consent', 'yes'); } catch {} });
  const routeErrors = [];
  const calls = [];
  let swallowed = false;
  if (savedLanguage) {
    await context.addInitScript(language => localStorage.setItem('spady-k365-meo-tool5-language', language), lang);
  }
  const page = await context.newPage();
  page.on('pageerror', e => userAgentErrors.push(e.message));
  await context.route('**/*', async route => {
    try {
      const raw = route.request();
      const url = new URL(raw.url());
      if (url.origin !== origin) {
        blocked.push(raw.url());
        return route.abort();
      }
      if (url.pathname === endpoint) {
        calls.push(raw.method());
        assert.equal(origin, live);
        const request = new Request(url, {method:raw.method(),headers:await raw.allHeaders(),body:raw.postDataBuffer() ?? undefined});
        if (raw.method() === 'GET') {
          const response = onRequestGet({request,env: unavailable ? {} : env});
          return route.fulfill({status:response.status,contentType:'application/json',body:await response.text()});
        }
        assert.equal(raw.method(), 'POST');
        const data = Object.fromEntries(await request.clone().formData());
        posts.push(data);
        assert.equal(data.email, 'owner@example.invalid');
        assert.equal(data.consent, 'yes');
        assert.equal(data.store_count, '2店舗');
        assert.equal(data.website, '');
        if (outreach) assert.equal(data.outreach_ref, 'sp_'+'z'.repeat(24)); else assert.equal(data.outreach_ref, undefined);
        const response = await onRequestPost({request,env});
        assert.equal(response.status, 200);
        assert.equal((await response.clone().json()).ok, true);
        if (!swallowed) {
          swallowed = true;
          return route.abort('failed'); // write accepted locally, response lost
        }
        return route.fulfill({status:200,contentType:'application/json',body:await response.text()});
      }
      const resolved = path.resolve(files, '.' + decodeURIComponent(url.pathname) + (url.pathname.endsWith('/') ? 'index.html' : ''));
      assert.ok(resolved.startsWith(files + path.sep));
      let body;
      try { body = await readFile(resolved); }
      catch (err) { if (err.code === 'ENOENT') return route.fulfill({status:404,body:''}); throw err; }
      return route.fulfill({contentType: types[path.extname(resolved)] || 'application/octet-stream', body});
    } catch (err) { routeErrors.push(err.stack); return route.abort(); }
  });
  try {
    const search = new URLSearchParams(savedLanguage ? {} : {lang});
    if (outreach) search.set('ref', 'sp_' + 'z'.repeat(24));
    await page.goto(origin + '/meo-tool5/?' + search, {waitUntil:'load'});
    if (unavailable) {
      await page.waitForFunction(() => document.readyState === 'complete');
      assert.deepEqual(calls, ['GET']);
      assert.equal(await page.locator('#formUnavailable').isVisible(), true);
      assert.equal(await page.locator('#diagnosisForm').isVisible(), false);
      assert.equal(await page.locator('#applicationSuccess').isVisible(), false);
      return;
    }
    await page.locator('#diagnosisForm').waitFor({state:'visible'});
    assert.equal(await page.locator('html').getAttribute('lang'), lang);
    assert.equal(await page.locator('#formUnavailable').isVisible(), false);
    const isPreview = origin === preview;
    assert.equal(await page.locator('#diagnosisPreviewNote').isVisible(), isPreview);
    if (isPreview) {
      assert.equal(await page.locator('#diagnosisForm').getAttribute('method'), 'dialog');
      assert.equal(await page.locator('#diagnosisForm').getAttribute('action'), null);
    }
    if (isPreview && lang === 'ja') {
      await page.evaluate(() => document.fonts.ready);
      for (const width of [320, 390, 768, 1024, 1440]) {
        await page.setViewportSize({width,height:820});
        const errors = await page.locator('#reserve').evaluate(el => {
          const controls = [...el.querySelectorAll('input, textarea, select, button, label, h2, h3, .booking-card, .reserve-copy, .preview-notice')];
          return controls.filter(node => {
            const rect = node.getBoundingClientRect();
            if (!node.getClientRects().length) return false;
            return rect.left < -.5 || rect.right > innerWidth + .5 || node.scrollWidth > node.clientWidth + 1;
          }).map(node => [node.tagName, node.name || node.id || node.className]);
        });
        assert.deepEqual(errors, [], 'Form layout at '+width);
        if (process.env.FORM_SCREENSHOT_DIR && (width === 390 || width === 1440)) {
          await page.locator(width === 390 ? '#reserve .booking-card' : '#reserve').evaluate(e => e.scrollIntoView({behavior:'instant',block:'start'}));
          await page.evaluate(() => new Promise(resolve => {
            requestAnimationFrame(() => requestAnimationFrame(resolve));
          }));
          await page.screenshot({path:path.join(process.env.FORM_SCREENSHOT_DIR, 'form-view-'+width+'.png')});
        }
      }
      await page.setViewportSize({width:1024,height:800});
    }
    const form = page.locator('#diagnosisForm');
    const example = form.locator('label').filter({has: page.locator('[name=consultation]')}).locator('small');
    assert.equal(await page.locator('#reserve-title').textContent(), clinicHeading[lang]);
    assert.match(await example.textContent(), consultationExample[lang]);
    await page.locator('#hero-cta').evaluate(a => a.click());
    assert.equal(new URL(page.url()).hash, '#reserve');
    await form.locator('[name=store]').fill('架空の整体院（模擬専用）');
    await form.locator('[name=last_name]').fill('テスト');
    await form.locator('[name=first_name]').fill('担当');
    await form.locator('[name=email]').fill('owner@example.invalid');
    await form.locator('[name=consultation]').fill('受付時間の掲載とシフトの引き継ぎ');
    await form.locator('[name=store_count]').selectOption('2店舗');
    await page.locator('#applicationSubmit').click();
    assert.equal(await form.locator('[name=phone]').evaluate(el => el.validity.valueMissing), true);
    await form.locator('[name=phone]').fill('0000000000');
    await page.locator('#applicationSubmit').click();
    assert.equal(await form.locator('[name=consent]').evaluate(el => el.validity.valueMissing), true);
    assert.equal(calls.filter(method=>method==='POST').length, 0);
    await form.locator('[name=consent]').check();
    // Switch languages without losing the pending form's values, consent or stable backend option.
    const select = page.locator('#lpLanguage');
    const second = langs[(index+1)%4];
    await select.selectOption(second);
    await page.waitForFunction(expected => document.documentElement.lang === expected, second);
    assert.equal(await page.locator('#reserve-title').textContent(), clinicHeading[second]);
    assert.match(await example.textContent(), consultationExample[second]);
    assert.equal(await form.locator('[name=email]').inputValue(), 'owner@example.invalid');
    assert.equal(await form.locator('[name=store_count]').inputValue(), '2店舗');
    assert.equal(await form.locator('[name=consent]').isChecked(), true);
    await select.selectOption(lang);
    await page.waitForFunction(expected => document.documentElement.lang === expected, lang);
    await page.locator('#applicationSubmit').click();
    if (!isPreview) {
      await page.locator('#applicationError').waitFor({state:'visible'});
      assert.equal(calls.filter(method=>method==='POST').length, 1);
      assert.equal(rows.length, countBefore+1);
      assert.equal(await form.locator('[name=store]').inputValue(), '架空の整体院（模擬専用）');
      assert.equal(await page.locator('#applicationSuccess').isVisible(), false);
      assert.equal(await page.locator('#applicationError').evaluate(el => el===document.activeElement), true);
      await form.evaluate(el => { el.requestSubmit(); el.requestSubmit(); });
    }
    await page.locator('#applicationSuccess').waitFor({state:'visible'});
    assert.equal(await page.locator('#applicationSuccess strong:visible').innerText(), isPreview ? sampleText[index] : successText[index]);
    assert.equal(await page.locator('#applicationSuccess').evaluate(el => el===document.activeElement), true);
    assert.equal(await form.count(), 0);
    assert.equal(new URL(page.url()).pathname, '/meo-tool5/');
    assert.equal(new URL(page.url()).hash, '#reserve');
    const tags = await page.evaluate(() => ({ q: window.dataLayer, urls: Array.from(document.scripts, el=>el.src).filter(s=>s.includes('googletagmanager')||s.includes('facebook')) }));
    assert.deepEqual(tags, {q:undefined, urls:[]});
    if (!isPreview) {
      assert.deepEqual(calls, ['GET','POST','POST']);
      const [a,b] = posts.slice(-2);
      assert.match(a.request_key, /^[0-9a-f-]{36}$/i);
      assert.deepEqual(a,b);
      assert.equal(rows.length, countBefore+1);
    } else {
      assert.deepEqual(calls, []);
      assert.equal(rows.length, countBefore);
    }
    results.push({
      mode: isPreview ? 'preview-offline' : 'production-path-intercepted',
      lang,
      languageSource: savedLanguage ? 'storage' : 'query',
      requests: calls,
      simulatedRows: rows.length - countBefore,
    });
  } finally {
    await context.close();
    assert.deepEqual(routeErrors, []);
  }
}
try {
  for (const lang of langs) await scenario(live, lang, {outreach:lang==='ja'});
  for (const lang of langs) await scenario(preview, lang);
  await scenario(preview, 'zh-Hant', {savedLanguage:true});
  await scenario(live, 'ja', {unavailable:true});
  assert.deepEqual(blocked, []);
  assert.deepEqual(userAgentErrors, []);
  console.log(JSON.stringify({results,readinessOff:true,externalNetworkRequests:0,realReceipts:0,realNotifications:0},null,2));
} finally { await browser.close(); }
