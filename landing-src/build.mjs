// Generates /lip-blush/index.html, /brows/index.html and /eyeliner/index.html
// from landing-src/template.html + landing-src/pages.mjs.
// Usage (from the project root):  npm run build   (builds the main site too)
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import { pages, GOOGLE_REVIEWS_URL } from './pages.mjs';
import { JOSEPH_SITE_URL, LASER_REMOVAL_PATH } from './site-config.mjs';
import { root, asset, esc, josephLinks } from './shared.mjs';

const LASER_REMOVAL_URL = JOSEPH_SITE_URL + LASER_REMOVAL_PATH;
const template = readFileSync(join(root, 'landing-src', 'template.html'), 'utf8');
// The Meta Pixel lives in /lp/consent.js and only loads after cookie consent.

const WA_ICON = '<svg class="wa-icon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.45-5.02c0-5.2 4.24-9.44 9.46-9.44a9.4 9.4 0 0 1 6.68 2.77 9.38 9.38 0 0 1 2.77 6.68c0 5.21-4.24 9.44-9.46 9.44zm8.05-17.5A11.3 11.3 0 0 0 12.05.67C5.78.67.67 5.77.67 12.04c0 2 .52 3.96 1.52 5.68L.57 23.33l5.74-1.5a11.33 11.33 0 0 0 5.73 1.46h.01c6.27 0 11.38-5.1 11.38-11.37 0-3.04-1.18-5.9-3.33-8.05z"/></svg>';
const tick = '<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="9"/><polyline points="6 10.5 9 13.5 14.5 7.5"/></svg>';

// Optional per-page changes to the shared template (a page without these settings is unchanged):
// sectionOrder, ctaText (button and form heading wording), whatsapp (link under the form), pageCss.
function pageTemplate(p) {
  let t = template;
  const swap = (from, to) => {
    if (!t.includes(from)) throw new Error(`Template text not found: ${from}`);
    t = t.replaceAll(from, () => to);
  };
  if (p.ctaText) swap('href="#check-availability">Check availability</a>', `href="#check-availability">${esc(p.ctaText)}</a>`);
  if (p.ctaText) swap('<h2 class="section-title">Check availability</h2>', `<h2 class="section-title">${esc(p.ctaText)}</h2>`);
  if (p.ctaWhatsapp) {
    const wa = `<a class="wa-alt" href="${esc(p.ctaWhatsapp.href)}" target="_blank" rel="noopener" data-wa-contact>${WA_ICON}<span>${esc(p.ctaWhatsapp.label)}</span></a>`;
    const cta = esc(p.ctaText || 'Check availability');
    swap(`<a class="btn rise rise-4" href="#check-availability">${cta}</a>`, `<a class="btn rise rise-4" href="#check-availability">${cta}</a>\n        <p class="wa-alt-wrap rise rise-4">${wa}</p>`);
    swap(`<div class="after-cta"><a class="btn" href="#check-availability">${cta}</a></div>`, `<div class="after-cta"><a class="btn" href="#check-availability">${cta}</a><p class="wa-alt-wrap">${wa}</p></div>`);
  }
  if (p.pageCss) swap('</head>', `<style>${p.pageCss}</style>\n</head>`);
  if (p.whatsapp) swap('</noscript>\n      </div>\n', `</noscript>\n      </div>\n      <p class="wa-line"><a class="text-link" href="${esc(p.whatsapp)}" target="_blank" rel="noopener" data-wa-contact>Got a question? Message Hayley on WhatsApp</a></p>\n`);
  if (p.sectionOrder) {
    const sections = {};
    const start = t.indexOf('<main>\n') + 7;
    const end = t.indexOf('</main>');
    for (const m of t.slice(start, end).matchAll(/^  <!-- (\d+)\. [^\n]*-->\n  <section[\s\S]*?^  <\/section>\n/gm)) sections[m[1]] = m[0];
    const wanted = [...p.sectionOrder].map(String).sort().join();
    if (wanted !== Object.keys(sections).sort().join()) throw new Error('sectionOrder must list every template section once');
    t = t.slice(0, start) + p.sectionOrder.map((n) => sections[n]).join('\n') + t.slice(end);
  }
  return t;
}

function render(p) {
  const awardHero = p.awardProminent
    ? `<div class="award rise" role="img" aria-label="Award: Best Lip Blush Artist 0–3 Years, UK &amp; Ireland 2025">
          <p class="award-stars" aria-hidden="true">★ ★ ★ ★ ★</p>
          <p class="award-label">Award winner</p>
          <p class="award-title">Best Lip Blush Artist</p>
          <p class="award-sub">0–3 Years<span>UK &amp; Ireland 2025</span></p>
        </div>`
    : `<p class="eyebrow hero-award-small rise"><span class="star" aria-hidden="true">★</span> From an award-winning permanent makeup artist</p>`;

  const awardAbout = p.awardProminent
    ? `<p class="eyebrow" style="margin-bottom:var(--s2)"><span style="color:var(--gold)">★</span> Best Lip Blush Artist 0–3 Years, UK &amp; Ireland 2025</p>`
    : `<p class="eyebrow" style="margin-bottom:var(--s2)"><span style="color:var(--gold)">★</span> Award-winning permanent makeup artist</p>`;

  const stages = p.stages.map(([name, val], i) =>
    `          <li class="stage"><span class="stage-n">${i + 1}</span><span class="stage-name">${esc(name)}</span><span class="stage-val">${esc(val)}</span></li>`).join('\n');

  const included = p.included.map((t) => `        <li>${tick}<span>${esc(t)}</span></li>`).join('\n');

  const cols = p.styles.length === 3 ? 'cols-3' : 'cols-2';
  const styles = `<p class="lead" style="margin-top:var(--s4)">${esc(p.stylesIntro)}</p>` +
    (p.styles.length
      ? `\n      <div class="styles ${cols}">\n` + p.styles.map(([h, d]) =>
          `        <div class="style-card"><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join('\n') + '\n      </div>'
      : '');

  const reviews = p.reviews.map((r) => r.ph
    ? `        <figure class="review-card is-ph"><blockquote>${esc(r.text)}</blockquote></figure>`
    : `        <figure class="review-card"><p class="stars" aria-label="5 stars">★★★★★</p><blockquote>“${esc(r.text)}”</blockquote><figcaption><cite>${esc(r.by)}</cite></figcaption></figure>`).join('\n');

  // Responsive WebP: <name>-600.webp (600w) + <name>.webp (1200w), full uncropped 4:5 collages.
  const small = (n) => asset(`/brand_assets/${n}-600.webp`);
  const large = (n) => asset(`/brand_assets/${n}.webp`);
  const img = (im, sizes, extra) =>
    `<img src="${small(im.name)}" srcset="${small(im.name)} 600w, ${large(im.name)} 1200w" sizes="${sizes}" width="1200" height="${im.height || 1500}" alt="${esc(im.alt)}" ${extra}>`;

  const hasPhotos = p.gallery.some((g) => typeof g !== 'string');
  const gallery = hasPhotos
    // Swipeable row, styled like the main site's Results page (rounded, natural ratio).
    ? `        <div class="results-track" id="resultsTrack" tabindex="0" aria-label="Results gallery — swipe or use the arrows">\n` +
      p.gallery.map((g) => `          <figure class="result-card">${img(g, '(min-width:768px) 340px, 300px', 'loading="lazy" decoding="async"')}</figure>`).join('\n') +
      `\n        </div>
        <div class="results-nav">
          <button class="results-arrow" type="button" data-dir="-1" aria-label="Previous result"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M9 2L4 7L9 12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          <span class="results-hint">Swipe to see more</span>
          <button class="results-arrow" type="button" data-dir="1" aria-label="Next result"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M5 2L10 7L5 12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        </div>`
    : `      <div class="gallery">\n` + p.gallery.map((g) => `        <div class="ph">${esc(g)}</div>`).join('\n') + `\n      </div>`;

  const hero = p.heroImg
    // <picture> forces phones (<880px) onto the 600px file even on 2x/3x screens.
    ? `<figure class="result-hero"><picture><source media="(max-width:879px)" srcset="${small(p.heroImg.name)}">${img(p.heroImg, '(min-width:880px) 420px, 100vw', 'fetchpriority="high"')}</picture></figure>`
    : `<div class="ph ph-hero">${esc(p.heroPh)}</div>`;

  const faqs = p.faqs.map((f) => f.ph
    ? `        <details class="is-ph"><summary>${esc(f.q)}<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-a"><p>FAQ ANSWER – to be added</p></div></details>`
    : `        <details><summary>${esc(f.q)}<span class="faq-icon" aria-hidden="true">+</span></summary><div class="faq-a"><p>${f.aHtml ? f.aHtml.replace(/\{\{LASER_REMOVAL_URL\}\}/g, esc(LASER_REMOVAL_URL)) : esc(f.a)}</p></div></details>`).join('\n');

  const aboutImg = `<div class="img-frame"><img src="${asset('/brand_assets/Headshot.webp')}" alt="Hayley Casey" width="370" height="516" loading="lazy" decoding="async" style="object-position:center 0%"></div>`;

  const priceExtra = p.priceExtra ? `<p class="price-extra">${esc(p.priceExtra)}</p>` : '';

  const vars = {
    CONSENT_JS: asset('/lp/consent.js'),
    TITLE: esc(p.title),
    SLUG: p.slug,
    TREATMENT_NAME: esc(p.treatmentName),
    HEADLINE: esc(p.headline),
    SUBHEADING: esc(p.subheading),
    HERO: hero,
    AWARD_HERO: awardHero,
    AWARD_ABOUT: awardAbout,
    PRICE_TOTAL: esc(p.priceTotal),
    STAGES: stages,
    PRICE_EXTRA: priceExtra,
    INCLUDED: included,
    STYLES: styles,
    ABOUT_IMG: aboutImg,
    REVIEWS: reviews,
    // Small label above the gallery heading; a page can hide it with galleryEyebrow: ''.
    GALLERY_EYEBROW: (p.galleryEyebrow ?? 'Real results') ? `<p class="eyebrow">${esc(p.galleryEyebrow ?? 'Real results')}</p>` : '',
    GALLERY_TITLE: esc(p.galleryTitle),
    GALLERY: gallery,
    FAQS: faqs,
    GOOGLE_REVIEWS_URL: esc(GOOGLE_REVIEWS_URL),
    CSS: asset('/lp/landing.css'),
    JS: asset('/lp/landing.js'),
  };
  return josephLinks(pageTemplate(p).replace(/\{\{([A-Z_]+)\}\}/g, (m, k) => {
    if (!(k in vars)) throw new Error(`Unknown placeholder ${m} in template`);
    return vars[k];
  }));
}

for (const p of pages) {
  const outDir = join(root, p.slug);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), render(p));
  console.log(`✓ ${p.slug}/index.html`);
}

// Hand-written pages: keep their shared stylesheet / consent script links versioned.
// (The main site pages are built by site-src/build.mjs.)
for (const rel of ['thank-you/index.html', 'thank-you-priority/index.html', 'privacy/index.html']) {
  const file = join(root, rel);
  const html = readFileSync(file, 'utf8')
    .replace(/href="\/lp\/landing\.css(\?v=[0-9a-f]+)?"/, `href="${asset('/lp/landing.css')}"`)
    .replace(/src="\/lp\/consent\.js(\?v=[0-9a-f]+)?"/, `src="${asset('/lp/consent.js')}"`)
    // Laser removal links (data-joseph-link): working links, or "coming soon" text until the address is set.
    .replace(/[\s\S]*/, josephLinks);
  writeFileSync(file, html);
  console.log(`✓ ${rel} (shared file versions updated)`);
}
