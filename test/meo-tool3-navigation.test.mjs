import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const directory = new URL('../public/meo-tool3/', import.meta.url);
const markup = await readFile(new URL('index.html', directory), 'utf8');

test('lodging LP links stay in the page and point to existing sections', () => {
  const targets = new Set([...markup.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]));
  const links = [...markup.matchAll(/<a\b([^>]+)>/gi)];
  assert.ok(links.length);
  for (const [, attributes] of links) {
    const fragment = attributes.match(/\bhref="#([^"]+)"/)?.[1];
    assert.ok(targets.has(fragment), 'Expected a same-page link: ' + attributes);
    assert.doesNotMatch(attributes, /\btarget=/i);
  }
  assert.doesNotMatch(markup, /<(?:iframe|object|embed)\b/i);
});

test('lodging guide ships with a local film, poster and captions in all page languages', async () => {
  const player = markup.match(/<video\b[\s\S]+?<\/video>/)?.[0];
  assert.ok(player);
  assert.match(player, /\bcontrols\b/);
  const requiredLanguages = new Set(['ja', 'en', 'zh-Hans', 'zh-Hant']);
  const trackLanguages = new Set([...player.matchAll(/\bsrclang="([^"]+)"/g)].map(match => match[1]));
  assert.deepEqual(trackLanguages, requiredLanguages);
  for (const [, reference] of player.matchAll(/\b(?:poster|src)="([^"]+)"/g)) {
    assert.match(reference, /^\.\/media\//);
    const bytes = await readFile(new URL(reference, directory));
    assert.ok(bytes.length > 0);
    if (reference.endsWith('.vtt')) assert.match(bytes.toString('utf8'), /^WEBVTT\b/);
  }
});
