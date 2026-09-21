import { cp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { languages } from './content.mjs';
import { guides } from './guides.mjs';
import { guidePath, renderGuide, renderGuideLinks } from './render-guides.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, '_site');
const base = 'https://asoming.github.io/markwrite/';
const repo = 'https://github.com/asoming/markwrite';
const releaseArg = process.argv.indexOf('--release');
if (releaseArg >= 0 && !process.argv[releaseArg + 1]) throw new Error('--release requires a JSON file');
const release = JSON.parse(await readFile(releaseArg >= 0 ? process.argv[releaseArg + 1] : path.join(root, 'site/release.json'), 'utf8'));
if (release.draft || release.prerelease || !/^v\d+\.\d+\.\d+$/.test(release.tag_name)) throw new Error('A stable release is required');
const patterns = {
  windows: /^Markwrite_.+_x64-setup\.exe$/,
  arm: /^Markwrite_.+_aarch64\.dmg$/,
  intel: /^Markwrite_.+_x64\.dmg$/,
  deb: /^Markwrite_.+_amd64\.deb$/,
  portable: /^Markwrite_.+_linux_x86_64\.tar\.gz$/,
};
const downloads = Object.fromEntries(Object.entries(patterns).map(([key, pattern]) => {
  const matches = release.assets.filter((asset) => pattern.test(asset.name));
  if (matches.length !== 1) throw new Error(`Expected one ${key} installer in ${release.tag_name}`);
  const asset = matches[0];
  if (asset.browser_download_url !== `${repo}/releases/download/${release.tag_name}/${asset.name}`) throw new Error('Unexpected installer URL');
  return [key, asset.browser_download_url];
}));
const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

function render(t) {
  const assets = t.path ? '../assets/' : 'assets/';
  const guide = `${repo}/blob/main/${t.guide}`;
  const canonical = base + t.path;
  const shot = (name) => `${assets}${name}-${t.lang}.png`;
  const link = (url, label, suffix = '') => `<a class="download-link" href="${esc(url)}">${esc(label)}<span>${suffix} <span aria-hidden="true">↓</span></span></a>`;
  return `<!doctype html>
<html lang="${t.lang}">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
  <meta name="theme-color" content="#f7f9fd"><link rel="icon" href="${assets}mark.svg" type="image/svg+xml">
  <link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="en" href="${base}"><link rel="alternate" hreflang="zh-CN" href="${base}zh-CN/"><link rel="alternate" hreflang="x-default" href="${base}">
  <meta property="og:type" content="website"><meta property="og:site_name" content="Markwrite"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${base}assets/social-preview.png"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="640"><meta property="og:image:alt" content="Markwrite: Read. Compare. Commit.">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${base}assets/social-preview.png">
  <link rel="stylesheet" href="${assets}style.css"><script src="${assets}site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="header wrap">
  <a class="brand" href="${t.path ? './' : './'}"><img src="${assets}icon.png" width="38" height="38" alt=""><span>Markwrite <small>墨页</small></span></a>
  <nav aria-label="${t.navLabel}"><a href="#features">${t.nav[0]}</a><a href="#guides">${t.lang === 'en' ? 'Guides' : '操作指南'}</a><a href="#demo">${t.nav[1]}</a><a href="#download">${t.nav[2]}</a><a href="${t.other}" hreflang="${t.lang === 'en' ? 'zh-CN' : 'en'}" lang="${t.lang === 'en' ? 'zh-CN' : 'en'}">${t.otherLabel}</a><a href="${repo}">GitHub <span aria-hidden="true">↗</span></a></nav>
</header>
<main id="main">
  <section class="hero wrap" aria-labelledby="hero-title">
    <p class="eyebrow">${t.eyebrow}</p>
    <h1 id="hero-title">${t.headline[0]}<br><span>${t.headline[1]}</span></h1>
    <p class="intro">${t.intro}</p>
    <div class="hero-actions"><a class="button" href="#download">${t.download}<span aria-hidden="true">↓</span></a><a class="text-link" href="#demo">${t.watch}<span aria-hidden="true"> →</span></a></div>
    <p class="platforms">${t.platform}</p>
    <figure class="app-showcase">
      <div class="showcase-top"><span class="window-title">Markwrite</span><div class="view-switch" role="group" aria-label="${t.shotsLabel}">${t.shots.map(([key, label, caption, alt], i) => `<button type="button" data-shot="${shot(key)}" data-caption="${esc(caption)}" data-alt="${esc(alt)}" aria-pressed="${i === 0}" aria-controls="app-image">${label}</button>`).join('')}</div></div>
      <a id="app-image-link" href="${shot('overview')}" aria-label="${esc(t.shots[0][3])}"><img id="app-image" src="${shot('overview')}" width="1280" height="960" alt="${esc(t.shots[0][3])}" fetchpriority="high"></a>
      <figcaption id="shot-caption" aria-live="polite">${t.shots[0][2]}</figcaption>
    </figure>
    <p class="screenshot-note">${t.screenshotNote}</p>
  </section>
  <section id="features" class="features wrap" aria-labelledby="features-title">
    <div class="feature-heading"><p class="eyebrow">${t.featureEyebrow}</p><h2 id="features-title">${t.featureTitle}</h2><p>${t.featureIntro}</p><a class="text-link" href="${guide}">${t.guideLabel} <span aria-hidden="true">↗</span></a></div>
    <div class="feature-grid">${t.features.map(([heading, text]) => `<article><h3>${heading}</h3><p>${text}</p></article>`).join('')}<p class="extra">${t.extra}</p></div>
  </section>
  ${renderGuideLinks(t, guides[t.lang])}
  <section id="demo" class="demo" aria-labelledby="demo-title"><div class="wrap">
    <div class="section-intro"><p class="eyebrow">${t.demoEyebrow}</p><h2 id="demo-title">${t.demoTitle}</h2><p>${t.demoText}</p></div>
    <video id="demo-video" controls playsinline preload="none" poster="${shot('same-document')}" width="1280" height="796" aria-label="${t.videoLabel}" aria-describedby="demo-note"><source src="${assets}demo.mp4" type="video/mp4"><track kind="captions" src="${assets}demo-${t.lang}.vtt" srclang="${t.lang}" label="${t.lang === 'en' ? 'English' : '中文'}"><a href="${assets}demo.mp4">${t.videoFallback}</a></video>
    <div class="chapters" role="group" aria-label="${t.lang === 'en' ? 'Demo chapters' : '演示章节'}">${t.chapters.map((label, i) => `<button type="button" data-time="${[0,6,13,21][i]}" aria-controls="demo-video"><span>${['00:00','00:06','00:13','00:21'][i]}</span>${label}</button>`).join('')}</div>
    <p id="demo-note" class="demo-note">${t.demoNote} <a href="${assets}demo.mp4">MP4 ↓</a></p>
  </div></section>
  <section id="download" class="downloads wrap" aria-labelledby="download-title">
    <div class="section-intro"><p class="eyebrow">MARKWRITE · ${release.tag_name}</p><h2 id="download-title">${t.downloadTitle}</h2><p>${t.downloadIntro}</p></div>
    <div class="download-grid">
      <article><span class="os-symbol" aria-hidden="true">⊞</span><h3>Windows</h3><p class="os-version">${t.windows}</p>${link(downloads.windows,t.setup,'.exe')}<p class="install-note">${t.winNote}</p></article>
      <article><span class="os-symbol" aria-hidden="true">⌘</span><h3>macOS</h3><p class="os-version">${t.mac}</p>${link(downloads.arm,t.apple,'.dmg')}${link(downloads.intel,t.intel,'.dmg')}<p class="install-note">${t.macNote}<br><a href="${guide}#${t.lang === 'en' ? 'native-macos-installation' : 'macos-原生安装与操作'}">${t.installGuide} ↗</a></p></article>
      <article><span class="os-symbol linux-symbol" aria-hidden="true">&gt;_</span><h3>Linux</h3><p class="os-version">${t.linux}</p>${link(downloads.deb,t.debian,'.deb')}${link(downloads.portable,t.portable,'.tar.gz')}<p class="install-note">${t.linuxNote}</p></article>
    </div>
    <div class="download-more"><a class="text-link" href="${repo}/releases/latest">${t.allReleases} <span aria-hidden="true">↗</span></a><a href="${guide}#${t.lang === 'en' ? '8-installation-and-updates' : '8-安装和更新'}">${t.installGuide}</a></div>
  </section>
  <section class="faq wrap" aria-labelledby="faq-title"><h2 id="faq-title">${t.faqTitle}</h2><div>${t.faqs.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}</div></section>
</main>
<footer class="footer wrap"><div><a class="brand" href="${repo}"><img src="${assets}icon.png" width="32" height="32" alt=""><span>Markwrite <small>墨页</small></span></a><p>${t.footer}</p></div><nav aria-label="${t.lang === 'en' ? 'More information' : '更多信息'}"><a href="${repo}/issues/new/choose">${t.issue}</a><a href="${repo}">${t.source}</a><a href="${repo}/blob/main/LICENSE">${t.license}</a></nav></footer>
</body></html>`;
}

await rm(out, { recursive: true, force: true });
await mkdir(path.join(out, 'assets'), { recursive: true });
for (const t of Object.values(languages)) {
  const dir = path.join(out, t.path);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), render(t));
  for (const guide of guides[t.lang]) {
    const guideDir = path.join(out, guidePath(t.lang, guide.slug));
    await mkdir(guideDir, { recursive: true });
    await writeFile(path.join(guideDir, 'index.html'), renderGuide(t, guide, guides[t.lang]));
  }
  for (const [key] of t.shots) await cp(path.join(root, 'screenshots', `${key}-${t.lang}.png`), path.join(out, 'assets', `${key}-${t.lang}.png`));
}
for (const name of ['style.css','site.js']) await cp(path.join(root,'site',name), path.join(out,'assets',name));
await cp(path.join(root,'site/assets'),path.join(out,'assets'), { recursive: true });
await cp(path.join(root,'src-tauri/icons/128x128.png'),path.join(out,'assets/icon.png'));
await cp(path.join(root,'public/mark.svg'),path.join(out,'assets/mark.svg'));
await cp(path.join(root,'screenshots/social-preview.png'),path.join(out,'assets/social-preview.png'));
await writeFile(path.join(out,'.nojekyll'),'');
// A project-site robots.txt would be ignored: crawlers use the host root.
// Submit this sitemap directly in Search Console for /markwrite/.
const pagePaths = Object.values(languages).flatMap((t) => [t.path, ...guides[t.lang].map((guide) => guidePath(t.lang, guide.slug))]);
await writeFile(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pagePaths.map((pagePath)=>`<url><loc>${base+pagePath}</loc></url>`).join('')}</urlset>\n`);
await writeFile(path.join(out,'release.json'),JSON.stringify({version:release.tag_name,downloads},null,2)+'\n');
console.log(`Built ${pagePaths.length} English and Chinese Markwrite pages for ${release.tag_name} in _site/`);
