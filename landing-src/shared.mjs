// Helpers shared by landing-src/build.mjs (ad pages) and site-src/build.mjs (main site).
import { readFileSync } from 'fs';
import { createHash } from 'crypto';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { JOSEPH_SITE_URL } from './site-config.mjs';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Cache-busting: append ?v=<short content hash> so browsers/Cloudflare fetch a
// file again whenever its contents change (images are cached for a year).
export const asset = (urlPath) => {
  const file = join(root, decodeURIComponent(urlPath.split('?')[0]));
  const hash = createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 8);
  return `${urlPath.split('?')[0].replace(/ /g, '%20')}?v=${hash}`;
};

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Laser removal links are marked data-joseph-link="<path>". While JOSEPH_SITE_URL
// isn't a real web address yet, they're shown as plain "coming soon" text instead
// of a broken link. Set the address in site-config.mjs and rebuild to turn them on.
const JOSEPH_LIVE = /^https?:\/\/[^\s[\]]+$/.test(JOSEPH_SITE_URL);
const JOSEPH_PENDING_TEXT = "Joseph's laser removal website is coming soon.";
const LINK_STYLE = 'color:var(--rose);text-decoration:none;border-bottom:1px solid var(--blush)';
export const josephLinks = (html) => html.replace(
  /<(a|span)\s([^>]*?)data-joseph-link=(["'])([^"']*)\3([^>]*)>[^<]*<\/\1>/g,
  (m, tag, before, q, path, after) => {
    const attrs = before + after;
    const isLanding = /class=["']text-link["']/.test(attrs) || /data-joseph-kind=["']landing["']/.test(attrs);
    const kind = ` data-joseph-kind=${q}${isLanding ? 'landing' : 'main'}${q}`;
    // Optional link text, e.g. data-joseph-label="See Joseph&#39;s laser removal prices →"
    const labelAttr = attrs.match(/data-joseph-label=(["'])(.*?)\1/);
    const label = labelAttr ? labelAttr[2] : 'Find out more about laser removal →';
    const keepLabel = labelAttr ? ` data-joseph-label=${q}${labelAttr[2]}${q}` : '';
    if (!JOSEPH_LIVE) return `<span data-joseph-link=${q}${path}${q}${kind}${keepLabel} style=${q}font-style:italic${q}>${JOSEPH_PENDING_TEXT}</span>`;
    const look = isLanding ? ` class=${q}text-link${q}` : ` style=${q}${LINK_STYLE}${q}`;
    return `<a${look} href=${q}${JOSEPH_SITE_URL}${path}${q} data-joseph-link=${q}${path}${q}${kind}${keepLabel} target=${q}_blank${q} rel=${q}noopener${q}>${label}</a>`;
  });
