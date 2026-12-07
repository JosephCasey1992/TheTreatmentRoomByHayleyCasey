// Builds the main website: one real page per folder (/, /prices/, /lip-blush-manchester/ ...),
// all sharing the header, menu, footer, styles (/assets/site.css) and script (/assets/site.js).
//
// Edit the sources, then run (from the project root):  npm run build
//   site-src/site.mjs       page list, titles, descriptions, treatment page content
//   site-src/pages/*.html   page content (home, prices, results, the-treatment-room, faqs, contact)
//   site-src/partials/      shared blocks (Find us)
//   site-src/faqs.mjs       FAQs for /faqs/ (also its FAQPage schema)
//   site-src/results.mjs    results photos and their descriptions (alt text)
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import { root, asset, esc, josephLinks } from '../landing-src/shared.mjs';
import { SITE, NAP, NAV, PAGES, TREATMENTS, businessSchema } from './site.mjs';
import { faqs } from './faqs.mjs';
import { results, eyelinerPhoto } from './results.mjs';
import { pages as adPages, GOOGLE_PROFILE_URL } from '../landing-src/pages.mjs';

const src = (p) => readFileSync(join(root, 'site-src', p), 'utf8');
const findUs = src('partials/find-us.html');
const homeHtml = src('pages/home.html');

/* ---------- small pieces ---------- */
const caret = '<svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const arrowL = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M9 2L4 7L9 12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const arrowR = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M5 2L10 7L5 12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const stripTags = (html) => html
  .replace(/<br\s*\/?>/gi, ' ').replace(/<\/li>\s*<li[^>]*>/gi, ' ').replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const absolute = (path) => SITE.url + path;

/* ---------- header / menu ---------- */
function nav(current, mobile) {
  const cur = (href) => (href === current ? ' aria-current="page"' : '');
  const items = NAV.map((item, i) => {
    if (item.children) {
      const active = item.children.some((c) => c.href === current);
      const id = `${mobile ? 'm' : 'd'}-treatments`;
      const links = item.children.map((c) => `<li><a href="${c.href}"${cur(c.href)}>${esc(c.label)}</a></li>`).join('');
      return mobile
        ? `<li class="nav-dd" data-dd><button type="button" class="nav-link nav-dd-btn${active ? ' active' : ''}" data-dd-btn aria-expanded="false" aria-controls="${id}">${esc(item.label)} ${caret}</button><ul class="mobile-sub" id="${id}" data-dd-menu hidden>${links}</ul></li>`
        : `<li class="nav-dd" data-dd><button type="button" class="nav-link nav-dd-btn${active ? ' active' : ''}" data-dd-btn aria-expanded="false" aria-controls="${id}" aria-haspopup="true">${esc(item.label)} ${caret}</button><ul class="nav-dd-menu" id="${id}" data-dd-menu>${links}</ul></li>`;
    }
    const a = `<a class="nav-link${item.href === current ? ' active' : ''}" href="${item.href}"${cur(item.href)}>${esc(item.label)}</a>`;
    return mobile ? `${i ? '<li class="mobile-nav-divider" aria-hidden="true"></li>' : ''}<li>${a}</li>` : `<li>${a}</li>`;
  });
  if (mobile) {
    // dividers before the dropdown too
    return items.map((h, i) => (i && h.startsWith('<li class="nav-dd"') ? '<li class="mobile-nav-divider" aria-hidden="true"></li>' + h : h)).join('');
  }
  return items.join('');
}

function header(current) {
  return `<header> <div class="header-inner" style="position:relative;display:flex;flex-direction:column"> <div class="header-top"> <a class="logo-link" href="/" aria-label="The Treatment Room by Hayley Casey, home"><img src="/brand_assets/Brand Logo.webp" alt="The Treatment Room by Hayley Casey" class="logo-img" width="208" height="200" fetchpriority="high"></a> <nav class="desktop-nav" aria-label="Main"><ul>${nav(current, false)}</ul></nav> <button type="button" class="mobile-nav-btn" id="mobileBtn" aria-label="Menu" aria-expanded="false" aria-controls="mobileNav"> <svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"> <line x1="0" y1="1" x2="22" y2="1"/> <line x1="0" y1="8" x2="22" y2="8"/> <line x1="0" y1="15" x2="22" y2="15"/> </svg> </button> </div> </div> </header>
<nav class="mobile-nav" id="mobileNav" aria-label="Main"> <button type="button" class="mobile-nav-close" aria-label="Close menu">&#x2715;</button> <img src="/brand_assets/Brand Logo.webp" alt="" class="mobile-nav-logo" loading="lazy" decoding="async" width="208" height="200"> <ul style="width:100%">${nav(current, true)}</ul> </nav>`;
}

function footer() {
  return `<footer> <img src="/brand_assets/Brand Logo.webp" alt="The Treatment Room by Hayley Casey" class="footer-logo" loading="lazy" decoding="async" width="208" height="200"> <p style="font-size:.65rem;letter-spacing:.2em;text-transform:uppercase;color:var(--blush);margin-bottom:.4rem">The Treatment Room by Hayley Casey</p> <address class="footer-nap">${esc(NAP.full)}<br>WhatsApp: <a href="${NAP.whatsappUrl}" target="_blank" rel="noopener" data-wa-contact>${NAP.whatsappDisplay}</a></address> <p style="font-size:.78rem;color:rgba(245,237,232,.7);margin-top:.4rem">© 2026 &nbsp;·&nbsp; <a class="f-link" href="https://www.instagram.com/hayleycaseypmu" target="_blank" rel="noopener">@hayleycaseypmu</a></p> <p style="font-size:.78rem;color:rgba(245,237,232,.7);margin-top:.4rem"><a class="f-link" href="/privacy/">Privacy</a> &nbsp;·&nbsp; <button type="button" data-cookie-settings style="color:rgba(245,237,232,.7);text-decoration:none;border-bottom:1px solid rgba(245,237,232,.2)">Cookie settings</button></p> </footer>`;
}

/* ---------- whole page ---------- */
const fontPreloads = ['cg-normal-latin', 'cg-italic-latin', 'jost-latin']
  .map((f) => `<link rel="preload" as="font" type="font/woff2" href="/fonts/${f}.woff2" crossorigin>`).join('');

function layout(page, body) {
  const url = absolute(page.path);
  const ogImage = SITE.url + '/brand_assets/HP%20Pic1.webp';
  const schema = page.schema ? `<script type="application/ld+json">${JSON.stringify(page.schema)}</script>\n` : '';
  const headExtra = page.headExtra || '';
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"><link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png"><link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="The Treatment Room by Hayley Casey">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="800">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.ogTitle || page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${ogImage}">
${fontPreloads}
<link rel="stylesheet" href="/assets/site.css">
${headExtra}${schema}<!-- Meta Pixel: loaded by consent.js only after the visitor clicks "OK" on the cookie banner -->
<script src="/lp/consent.js" defer></script>
<script src="/assets/site.js" defer></script>
</head>
<body>
<!-- AUTO-GENERATED by site-src/build.mjs. Edit the files in site-src/ and run "npm run build"; don't edit this file directly. -->
${header(page.path)}
<main>
<div class="page active">
${body}
</div>
</main>
${footer()}
</body>
</html>
`;
  // Version shared files and images (?v=<hash>) so browsers fetch them again when they change.
  return josephLinks(html.replace(/\?v=[0-9a-f]{8}/g, ''))
    .replace(/(["' ,])\/(assets\/site\.(?:css|js)|lp\/consent\.js|brand_assets\/[^"'?,]+?\.webp)(?=["' ])/g, (m, pre, path) => pre + asset('/' + path));
}

/* ---------- shared blocks ---------- */
const findUsBlock = (button) => findUs.replace('{{FIND_US_BUTTON}}', button);

function faqItems(list, prefix) {
  return list.map((f, i) => {
    const id = f.id || `${prefix}-${i + 1}`;
    return `<div class="faq-item" id="${id}"><button type="button" class="faq-q" aria-expanded="false" aria-controls="${id}-a"><span>${f.q}</span><span class="faq-icon" aria-hidden="true">+</span></button><div class="faq-a" id="${id}-a"><div class="faq-a-in">${f.a}</div></div></div>`;
  }).join('\n');
}

const resultImg = (r, extra = '') =>
  `<img src="/brand_assets/${r.file}.webp" alt="${esc(r.alt)}" width="560" height="700" loading="lazy" decoding="async"${extra}>`;

function resultsRow(list) {
  return `<div data-results>
<div class="results-track" tabindex="0" aria-label="Results photos: swipe or use the arrows">
${list.map((r) => `<figure class="result-card">${resultImg(r)}</figure>`).join('\n')}
</div>
<div class="results-nav"><button class="results-arrow" type="button" data-dir="-1" aria-label="Previous photo">${arrowL}</button><span class="results-hint">Swipe to see more</span><button class="results-arrow" type="button" data-dir="1" aria-label="Next photo">${arrowR}</button></div>
</div>`;
}

// Reviews already on the homepage, filtered by treatment ("Name — Lip Blush").
const homeReviews = [...homeHtml.matchAll(/class="review-text">"([\s\S]*?)"<\/p>\s*<p[^>]*>([^<]+)<\/p>/g)]
  .map((m) => ({ text: m[1], by: m[2].trim() }));
// Reviews that describe numbing are left off treatment pages (numbing is only described in general terms).
const reviewsFor = (label) => homeReviews.filter((r) => r.by.endsWith('— ' + label) && !/numb/i.test(r.text));

function reviewsBlock(list) {
  const cards = list.map((r) => `<figure class="review-card"><p class="stars" style="margin-bottom:1rem;font-size:.85rem" aria-label="5 stars">★★★★★</p><blockquote class="review-text">“${r.text}”</blockquote><figcaption class="review-by">${esc(r.by)}</figcaption></figure>`).join('\n');
  return `${list.length ? `<div class="t-reviews">\n${cards}\n</div>` : ''}
<a class="google-reviews" href="${GOOGLE_PROFILE_URL}" target="_blank" rel="noopener"><span class="google-reviews-stars" aria-hidden="true">★★★★★</span><span class="google-reviews-text"><strong>Rated 5 stars on Google</strong> with over 70 reviews</span><span class="google-reviews-link">Read them on Google <span aria-hidden="true">→</span></span></a>`;
}

const priceRows = (rows) => rows.map(([name, desc, val, muted]) =>
  `<div class="price-row${muted ? ' muted' : ''}"><span class="price-name">${name}${desc ? ` <span class="price-desc">— ${desc}</span>` : ''}</span><span class="price-dot"></span><span class="price-val">${val}</span></div>`).join('\n');

const head = (eyebrow, title, sub) => `<div class="t-head"><p class="eyebrow">${eyebrow}</p><h2 class="section-title">${title}</h2>${sub ? `<p class="t-sub">${sub}</p>` : ''}<span class="divider-line"></span></div>`;

/* ---------- treatment pages ---------- */
function treatmentBody(t) {
  const ad = t.adSlug && adPages.find((p) => p.slug === t.adSlug);
  const faqList = (t.faqs || ad.faqs).map((f) => ({ q: esc(f.q), a: f.aHtml || esc(f.a) }));
  const photos = t.photos === 'eyeliner'
    ? `<div class="single-photo"><img src="${eyelinerPhoto.src}" alt="${esc(eyelinerPhoto.alt)}" width="${eyelinerPhoto.width}" height="${eyelinerPhoto.height}" loading="lazy" decoding="async"></div>`
    : resultsRow(results.filter((r) => r.show.includes(t.photos)));
  const styles = t.styles ? `<div class="styles cols-${t.styles.length}">\n${t.styles.map(([h, d, price]) => `<div class="style-card"><h3>${h}</h3><p>${d}</p>${price ? `<p class="style-price">${price}</p>` : ''}</div>`).join('\n')}\n</div>` : '';
  const sections = [];
  sections.push(`<section class="t-hero"><div class="t-hero-inner">
<p class="eyebrow">${t.eyebrow}</p>
<h1>${t.h1}</h1>
<p class="t-lead">${t.lead}</p>
<div class="btn-row"><a class="btn" href="/contact/">Book Now</a><a class="btn btn-ghost" href="/prices/">View Full Price List</a></div>
${t.award ? `<p class="t-award"><span>★</span> ${t.award}</p>` : ''}
</div></section>`);
  if (t.copy || styles) sections.push(`<section class="section" style="background:var(--cream-light)"><div class="section-inner">
${head(t.aboutEyebrow, t.aboutTitle)}
<div class="t-copy">${(t.copy || []).map((p) => `<p>${p}</p>`).join('\n')}</div>
${styles}
</div></section>`);
  if (t.photos) sections.push(`<section class="section" style="background:var(--cream)"><div class="section-inner">
${head('Healed &amp; Immediately After', t.resultsTitle, t.photos === 'eyeliner' ? '' : 'Some swelling &amp; redness is normal immediately after your treatment. This reduces after a couple of hours. Healed results typically soften by around 30-40%.')}
${photos}
</div></section>`);
  sections.push(`<section class="section-sm"><div class="section-sm-inner">
${head('Permanent Makeup Services', t.pricesTitle)}
<div class="price-box">
${t.priceHeading ? `<h3 class="price-category-title">${t.priceHeading}</h3>` : ''}
${priceRows(t.prices)}
${t.priceAfter || ''}
${t.noDepositNote ? '' : `<p class="price-note">To secure your appointment, a £75 non-refundable deposit is required, which is deducted from the full price on the day of your first appointment. <a class="text-link" href="/faqs/#booking-policy">Read my booking &amp; cancellation policy →</a></p>`}
</div>
</div></section>`);
  if (t.reviews !== false) sections.push(`<section class="section" style="background:var(--cream)"><div class="section-inner">
${head('From My Clients', 'Reviews')}
${reviewsBlock(t.reviews ? reviewsFor(t.reviews) : [])}
</div></section>`);
  sections.push(`<section class="section-sm"><div class="section-sm-inner">
${head('Ask Me Anything', t.faqTitle)}
<div class="faq-list">
${faqItems(faqList, t.key + '-faq')}
</div>
<div style="text-align:center;margin-top:3rem"><p style="color:var(--muted);font-size:.9rem;margin-bottom:1.5rem">Still have a question? I'd love to hear from you.</p><div class="btn-row"><a class="btn" href="/contact/">Contact Me</a><a class="btn btn-ghost" href="/faqs/">All FAQs</a></div></div>
</div></section>`);
  return sections.join('\n');
}

/* ---------- build ---------- */
const written = [];
function write(page, body) {
  const dir = page.path === '/' ? root : join(root, page.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), layout(page, body));
  written.push(page.path);
}

for (const page of PAGES) {
  let body = src(`pages/${page.file}.html`);
  body = body
    .replace('{{FIND_US}}', findUsBlock(page.findUsButton || '<a class="btn" href="/contact/">Book Now</a>'))
    .replace('{{FAQ_LIST}}', faqItems(faqs, 'faq'))
    .replace('{{RESULTS_MARQUEE}}', results.map((r) => resultImg(r)).join('\n') + '\n' +
      results.map((r) => `<img src="/brand_assets/${r.file}.webp" alt="" aria-hidden="true" width="560" height="700" loading="lazy" decoding="async">`).join('\n'));
  if (/\{\{[A-Z_]+\}\}/.test(body)) throw new Error(`Unfilled placeholder in ${page.file}: ${body.match(/\{\{[A-Z_]+\}\}/)[0]}`);
  const schema = page.file === 'home' ? businessSchema
    : page.file === 'faqs' ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: stripTags(f.q), acceptedAnswer: { '@type': 'Answer', text: stripTags(josephLinks(f.a)) } })) }
    : null;
  write({ ...page, schema }, body);
}
for (const t of TREATMENTS) write(t, treatmentBody(t));

// FAQPage schema must match the visible answers word for word: check it.
{
  const html = readFileSync(join(root, 'faqs', 'index.html'), 'utf8');
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const visible = [...html.matchAll(/<div class="faq-a" id="[^"]+"><div class="faq-a-in">([\s\S]*?)<\/div><\/div><\/div>/g)].map((m) => stripTags(m[1]));
  ld.mainEntity.forEach((q, i) => { if (q.acceptedAnswer.text !== visible[i]) throw new Error(`FAQ schema mismatch: ${q.name}`); });
}

// Sitemap: the real pages (the ad and thank-you pages stay out of it).
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...written, '/privacy/'].map((p) => `  <url>
    <loc>${absolute(p)}</loc>
    <lastmod>${today}</lastmod>
  </url>`).join('\n')}
</urlset>
`);
written.forEach((p) => console.log('✓', p));
console.log('✓ sitemap.xml');
