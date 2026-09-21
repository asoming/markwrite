const base = 'https://asoming.github.io/markwrite/';
const repo = 'https://github.com/asoming/markwrite';
const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export const guidePath = (lang, slug) => `${lang === 'en' ? '' : 'zh-CN/'}guides/${slug}/`;

export function renderGuide(t, guide, allGuides) {
  const chinese = t.lang === 'zh-CN';
  const assets = chinese ? '../../../assets/' : '../../assets/';
  const home = '../../';
  const canonical = base + guidePath(t.lang, guide.slug);
  const english = base + guidePath('en', guide.slug);
  const chineseUrl = base + guidePath('zh-CN', guide.slug);
  const translated = `${chinese ? '../../../' : '../../zh-CN/'}guides/${guide.slug}/`;
  const title = `${guide.title} | Markwrite`;
  const text = chinese ? {
    home: '产品首页', download: '下载', guide: '操作指南', toc: '本页内容',
    related: '继续探索', more: '完整功能与安装说明', back: '全部教程',
    note: '基于 Markwrite v1.2.1；截图来自真实应用。',
  } : {
    home: 'Home', download: 'Download', guide: 'Practical guides', toc: 'On this page',
    related: 'Keep exploring', more: 'Complete features and installation', back: 'All guides',
    note: 'Based on Markwrite v1.2.1. Screenshots show the running application.',
  };
  return `<!doctype html>
<html lang="${t.lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(guide.description)}">
<meta name="theme-color" content="#f7f9fd"><link rel="icon" href="${assets}mark.svg" type="image/svg+xml">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="en" href="${english}"><link rel="alternate" hreflang="zh-CN" href="${chineseUrl}"><link rel="alternate" hreflang="x-default" href="${english}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Markwrite"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(guide.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${base}assets/social-preview.png"><meta property="og:image:alt" content="Markwrite: Read. Compare. Commit.">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(guide.description)}"><meta name="twitter:image" content="${base}assets/social-preview.png">
<link rel="stylesheet" href="${assets}style.css"></head><body>
<a class="skip" href="#main">${t.skip}</a>
<header class="header wrap"><a class="brand" href="${home}"><img src="${assets}icon.png" width="38" height="38" alt=""><span>Markwrite <small>墨页</small></span></a><nav aria-label="${t.navLabel}"><a href="${home}">${text.home}</a><a href="${home}#guides">${text.guide}</a><a href="${home}#download">${text.download}</a><a href="${translated}" hreflang="${chinese ? 'en' : 'zh-CN'}" lang="${chinese ? 'en' : 'zh-CN'}">${t.otherLabel}</a><a href="${repo}">GitHub ↗</a></nav></header>
<main id="main" class="wrap guide-page">
<div class="guide-heading"><a class="eyebrow" href="${home}#guides">← ${text.guide}</a><h1>${esc(guide.title)}</h1><p class="intro">${esc(guide.intro)}</p><p class="guide-note">${text.note}</p></div>
<div class="guide-layout"><aside class="guide-toc"><nav aria-label="${text.toc}"><p>${text.toc}</p><ol>${guide.sections.map((section) => `<li><a href="#${esc(section.id)}">${esc(section.title)}</a></li>`).join('')}</ol></nav></aside>
<article class="guide-body" aria-label="${esc(guide.title)}">${guide.sections.map((section) => `<section aria-labelledby="${esc(section.id)}"><h2 id="${esc(section.id)}">${esc(section.title)}</h2>${(section.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join('')}${section.steps ? `<ol class="guide-steps">${section.steps.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>` : ''}${section.code ? `<pre><code>${esc(section.code)}</code></pre>` : ''}${section.screenshot ? `<figure><a href="${assets}${section.screenshot.key}-${t.lang}.png"><img loading="lazy" src="${assets}${section.screenshot.key}-${t.lang}.png" width="1280" height="960" alt="${esc(section.screenshot.alt)}"></a><figcaption>${esc(section.screenshot.caption)}</figcaption></figure>` : ''}</section>`).join('')}
<div class="guide-next"><h2>${text.related}</h2><ul>${allGuides.filter((other) => other.slug !== guide.slug).map((other) => `<li><a href="../${other.slug}/">${esc(other.title)}</a></li>`).join('')}</ul><a href="${repo}/blob/main/${t.guide}">${text.more} ↗</a></div>
</article></div></main>
<footer class="footer wrap"><div><a class="brand" href="${home}">Markwrite <small>墨页</small></a><p>${t.footer}</p></div><nav aria-label="${chinese ? '更多信息' : 'More information'}"><a href="${home}#download">${text.download}</a><a href="${repo}/issues/new/choose">${t.issue}</a><a href="${repo}/blob/main/LICENSE">${t.license}</a></nav></footer>
</body></html>`;
}

export function renderGuideLinks(t, guides) {
  const chinese = t.lang === 'zh-CN';
  return `<section id="guides" class="guides wrap" aria-labelledby="guides-title"><div><p class="eyebrow">${chinese ? '从实际问题开始' : 'START WITH A REAL TASK'}</p><h2 id="guides-title">${chinese ? '把工具用起来。' : 'Put your files to work.'}</h2><p>${chinese ? '打开、对照、记录。三篇指南带你走完具体操作。' : 'Open, compare, and commit. Three guides walk through practical workflows.'}</p></div><ol class="guide-list">${guides.map((guide, i) => `<li><span aria-hidden="true">0${i+1}</span><div><h3><a href="guides/${guide.slug}/">${esc(guide.title)} <span aria-hidden="true">↗</span></a></h3><p>${esc(guide.description)}</p></div></li>`).join('')}</ol></section>`;
}
