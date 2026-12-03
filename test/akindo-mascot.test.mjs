import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const html=readFileSync('public/akindo/index.html','utf8');
const css=readFileSync('public/akindo/assets/akindo-renewal.css','utf8');
const js=readFileSync('public/akindo/assets/akindo-play.js','utf8');

test('the updated artwork stays in the AKINDO LINE control and needs no WebGL',()=>{
  const control=html.match(/<aside class="akindo-dotto"[\s\S]*?<\/aside>/)?.[0];
  assert.ok(control);
  assert.match(control,/class="dotto-toggle"[^>]*popovertarget="dotto-guide"/);
  assert.match(control,/<svg class="dotto-character"/);
  assert.match(control,/id="akindo-crown-gold"/);
  assert.match(control,/class="dotto-eyes"/);
  assert.doesNotMatch(control,/<canvas/);
  assert.doesNotMatch(js,/getContext\('webgl'/);
  assert.match(control,/<a[^>]*href="https:\/\/s\.lmes\.jp\//);
});

test('the LINE guide retains dismissal and reduced-motion support',()=>{
  assert.match(html,/popovertargetaction="hide"/);
  assert.match(js,/sessionStorage\.setItem\('akindo-motion'/);
  assert.match(js,/e\.key === 'Escape'/);
  assert.match(css,/\.dotto-eyes\s*\{[^}]*akindo-blink/);
  assert.match(css,/body\.akindo-still[^\n]*\.dotto-eyes/);
  assert.match(css,/prefers-reduced-motion:\s*reduce/);
});
