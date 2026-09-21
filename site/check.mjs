import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../_site');
const origin = 'https://asoming.github.io';
const prefix = '/markwrite/';
let checked = 0;
const files = (await readdir(out, { recursive: true })).filter((file) => file.endsWith('.html')).sort();
assert.equal(files.length, 8, 'Expected two home pages and six guides');
const sitemap = await readFile(path.join(out, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(sitemapUrls.length, files.length);
assert.equal(new Set(sitemapUrls).size, files.length);
for (const file of files) {
  const html = await readFile(path.join(out, file), 'utf8');
  const canonical = `${origin}${prefix}${file.replace(/index\.html$/, '')}`;
  assert.ok(sitemapUrls.includes(canonical), `Missing sitemap entry ${file}`);
  assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`));
  assert.match(html, /<meta name="description" content="[^"]+">/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `Expected one primary heading: ${file}`);
  assert.equal((html.match(/hreflang="x-default"/g) || []).length, 1);
  assert.doesNotMatch(html, /noindex/);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size, `Duplicate IDs in ${file}`);
  assert.doesNotMatch(html, /\bautoplay\b/);
  if (!file.includes('guides/')) {
    assert.match(html, /<video[^>]+controls[^>]+preload="none"/);
    assert.equal((html.match(/class="download-link"/g) || []).length, 5);
  } else {
    assert.match(html, /class="guide-toc"/);
    assert.match(html, /<img loading="lazy"/);
    assert.doesNotMatch(html, /<script/);
    const translated = `${origin}${prefix}${file.startsWith('zh-CN/') ? file.replace(/^zh-CN\//, '') : 'zh-CN/' + file}`.replace(/index\.html$/, '');
    const switcher = html.match(/<a href="([^"]+)" hreflang="[^"]+" lang="[^"]+">/);
    assert.ok(switcher, `Missing language switcher: ${file}`);
    assert.equal(new URL(switcher[1], canonical).href, translated, `Wrong translated guide: ${file}`);
  }
  for (const match of html.matchAll(/\b(?:href|src|poster|data-shot)="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll('&amp;', '&'), `${origin}${prefix}${file}`);
    if (url.origin !== origin) {
      assert.equal(url.origin, 'https://github.com', `Unexpected external host in ${file}`);
      continue;
    }
    assert.ok(url.pathname.startsWith(prefix), `Path escapes project: ${url.href}`);
    let local = decodeURIComponent(url.pathname.slice(prefix.length));
    if (!local || local.endsWith('/')) local += 'index.html';
    await access(path.join(out, local));
    if (url.hash && local.endsWith('.html')) {
      const target = await readFile(path.join(out, local), 'utf8');
      assert.ok(target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `Missing anchor ${url.href}`);
    }
    checked++;
  }
}
for (const file of ['assets/demo-en.vtt', 'assets/demo-zh-CN.vtt']) assert.match(await readFile(path.join(out,file),'utf8'), /^WEBVTT/);
const release = JSON.parse(await readFile(path.join(out,'release.json'),'utf8'));
assert.equal(Object.keys(release.downloads).length, 5);
console.log(`Website checks passed: ${checked} local references, 8 bilingual pages, sitemap, 5 installers, captions and controlled video.`);
