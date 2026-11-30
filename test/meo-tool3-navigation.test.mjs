import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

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

test('the official film loads on request and retries replace the same in-page player', async () => {
  const elements = new Map();
  const frames = new Set();
  const document = {
    documentElement: { lang: 'ja' },
    addEventListener() {},
    getElementById(id) { return elements.get(id); },
    createElement(tag) {
      assert.equal(tag, 'iframe');
      const frame = {
        focus() {},
        replaceWith(next) {
          assert.ok(frames.delete(frame));
          frames.add(next);
        }
      };
      return frame;
    }
  };

  for (const [, id] of markup.matchAll(/id="(officialMovie\w+)"/g)) {
    elements.set(id, new EventTarget());
  }
  elements.get('officialMoviePlayer').append = frame => frames.add(frame);
  elements.get('officialMovieName').textContent = '口コミ365公式動画';

  const script = await readFile(new URL('movie.js', directory), 'utf8');
  runInNewContext(script, { document, URL });
  assert.equal(frames.size, 0);
  assert.match(markup, /frame-src https:\/\/www\.youtube-nocookie\.com;/);
  const poster = markup.match(/id="officialMoviePoster" src="([^"]+)"/)[1];
  assert.ok((await readFile(new URL(poster, directory))).length > 0);

  elements.get('officialMoviePlay').dispatchEvent(new Event('click'));
  assert.equal(frames.size, 1);
  const [frame] = frames;
  const src = new URL(frame.src);
  assert.equal(src.origin, 'https://www.youtube-nocookie.com');
  assert.equal(src.pathname, '/embed/PYlKfw8bIQY');
  assert.equal(src.searchParams.get('playsinline'), '1');
  assert.equal(frame.allowFullscreen, true);

  elements.get('officialMovieRetry').dispatchEvent(new Event('click'));
  assert.equal(frames.size, 1);
  assert.equal(frames.has(frame), false);
});
