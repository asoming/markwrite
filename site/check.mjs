import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../_site');
const origin = 'https://asoming.github.io';
const prefix = '/markwrite/';
let checked = 0;
for (const file of ['index.html', 'zh-CN/index.html']) {
  const html = await readFile(path.join(out, file), 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size, `Duplicate IDs in ${file}`);
  assert.match(html, /<video[^>]+controls[^>]+preload="none"/);
  assert.doesNotMatch(html, /\bautoplay\b/);
  assert.equal((html.match(/class="download-link"/g) || []).length, 5);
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
console.log(`Website checks passed: ${checked} local references, bilingual routes, 5 installers, captions and controlled video.`);
