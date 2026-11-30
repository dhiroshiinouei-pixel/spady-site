import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('the restaurant LP links a new stylesheet URL when the form layout changes', async () => {
  const directory = new URL('../public/meo-tool2/', import.meta.url);
  const html = await readFile(new URL('index.html', directory), 'utf8');
  const link = html.match(/href="\.\/(diagnosis-form\.([0-9a-f]{12})\.css)"/);
  assert.ok(link, 'The embedded form needs a content-versioned stylesheet');
  const css = await readFile(new URL(link[1], directory));
  assert.equal(createHash('sha256').update(css).digest('hex').slice(0, 12), link[2]);
});
