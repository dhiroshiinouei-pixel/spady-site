import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
const html = readFileSync('public/meo-tool5/index.html', 'utf8');
const locales = readFileSync('public/meo-tool5/language.js', 'utf8');
test('the clinic LP presents the paid plan before the free application in all four languages', () => {
  const plan = html.indexOf('id="plan"');
  assert.ok(plan > 0 && plan < html.indexOf('id="reserve"'));
  assert.match(html, /月額33,000円（税込）/);
  assert.match(html, /最低利用期間：3か月/);
  for (const key of ['title','price','term','cost','aiBody','clinicBody','hqBody']) {
    assert.match(locales, new RegExp('"plan\\.' + key + '": \\[\\s*".*",\\s*".*",\\s*".*",\\s*".*"'));
  }
});
test('clinic copy describes workflow rather than guaranteeing improved rankings', () => {
  assert.match(html, /Google マップの運用を続けやすく/);
  assert.doesNotMatch(html, /店舗評価もまとめて改善|来院数と売上の向上/);
  assert.match(html, /他業種の参考事例｜歯科医院/);
});
