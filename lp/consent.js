/* Cookie consent + Meta Pixel — shared by every page that uses the pixel
   (main site, landing pages, thank-you pages, privacy notice).

   - The Meta Pixel is NOT loaded until the visitor clicks "OK".
   - "No thanks" means it is never loaded (and, if it was loaded earlier on this
     page, it is told to stop sending via fbq('consent', 'revoke')).
   - The choice is remembered in localStorage, so the banner only shows once.
   - Any element with [data-cookie-settings] (the footer "Cookie settings" link)
     reopens the banner.
   Load with: <script src="/lp/consent.js" defer></script> */
(function () {
  'use strict';

  var PIXEL_ID = '1170426292128266';
  var LEAD_KEY = 'ttr-pending-lead';         // set by /lp/landing.js when the Tally form is submitted
  var KEY = 'ttr-cookie-consent';            // 'accepted' | 'declined'

  function getChoice() { try { return window.localStorage.getItem(KEY); } catch (e) { return null; } }
  function saveChoice(v) { try { window.localStorage.setItem(KEY, v); } catch (e) { /* private mode etc. */ } }

  /* ---------- Meta Pixel (standard base code, only ever run after OK) ---------- */
  var pixelLoaded = false;
  function loadPixel() {
    if (pixelLoaded) { if (window.fbq) window.fbq('consent', 'grant'); return; }
    pixelLoaded = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
      n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
    sendPendingLead();
  }

  /* ---------- Lead: sent once, on the thank-you page after a form submission ----------
     /lp/landing.js notes { treatment, id } in sessionStorage when the Tally form
     is submitted. Here we send Lead with just the treatment name, then delete the
     note, so it fires once per submission (never on a refresh or a direct visit). */
  function sendPendingLead() {
    if (!/^\/thank-you(-priority)?\/?$/.test(window.location.pathname)) return;
    var lead = null;
    try {
      lead = JSON.parse(window.sessionStorage.getItem(LEAD_KEY) || 'null');
      window.sessionStorage.removeItem(LEAD_KEY);
    } catch (e) { return; }
    if (!lead) return;
    var names = { 'lip-blush': 'lip-blush', 'brows': 'brows', 'eyeliner': 'eyeliner' };
    var name = names[lead.treatment];
    if (!name) return;
    // ?sid= (added by the form's redirect) gives the same event ID as our server-side
    // Lead, so Meta counts the two as one. It must be used exactly as received.
    // (Tally's redirect text can carry invisible zero-width characters: strip those.)
    var sid = (new URLSearchParams(window.location.search).get('sid') || '').replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
    var eventID = sid && /^[\w-]{1,128}$/.test(sid) ? 'lead_' + sid : 'lead-' + String(lead.id).slice(0, 64);
    window.fbq('track', 'Lead', { content_name: name }, { eventID: eventID });
  }
  function revokePixel() { if (window.fbq) window.fbq('consent', 'revoke'); }

  /* ---------- Styles (uses the colour variables both stylesheets define) ---------- */
  var css =
    '.cc-banner{position:fixed;left:0;right:0;bottom:0;z-index:250;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.5rem 1.25rem;padding:.55rem 1rem calc(.55rem + env(safe-area-inset-bottom));background:rgba(250,247,245,.97);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-top:1px solid var(--border,#e8ddd8);box-shadow:0 -6px 30px rgba(58,40,34,.14),0 -1px 6px rgba(58,40,34,.06);font-family:Jost,sans-serif;font-size:.85rem;font-weight:400;line-height:1.4;color:var(--dark,#3a2822);text-align:center}' +
    '.cc-banner[hidden]{display:none}' +
    '.cc-banner p{margin:0}' +
    '.cc-banner a{font-size:.75rem;color:var(--rose,#8a5a52);text-decoration:none;border-bottom:1px solid var(--blush,#d4b0a8);white-space:nowrap;transition:color .2s,border-color .2s}' +
    '.cc-banner a:hover{color:var(--dark,#3a2822);border-color:var(--dark,#3a2822)}' +
    '.cc-actions{display:flex;gap:.6rem}' +
    /* OK and No thanks are deliberately identical (equal prominence). */
    '.cc-btn{width:7rem;min-height:2.5rem;padding:.4rem .75rem;border-radius:999px;background:var(--dark,#3a2822);color:var(--cream-light,#faf7f5);border:1px solid var(--dark,#3a2822);font-family:Jost,sans-serif;font-size:.85rem;font-weight:400;cursor:pointer;transition:background-color .2s,border-color .2s,transform .25s cubic-bezier(.34,1.56,.64,1)}' +
    '.cc-btn:hover{background:var(--deep,#7a4f48);border-color:var(--deep,#7a4f48)}' +
    '.cc-btn:active{transform:scale(.96)}' +
    '.cc-btn:focus-visible,.cc-banner a:focus-visible,[data-cookie-settings]:focus-visible{outline:2px solid var(--rose,#8a5a52);outline-offset:3px}' +
    /* Footer "Cookie settings" button, made to look like the footer links. */
    'button[data-cookie-settings]{background:none;border:0;border-bottom:1px solid rgba(245,237,232,.25);padding:0;font:inherit;color:inherit;cursor:pointer;transition:color .2s,border-color .2s}' +
    'button[data-cookie-settings]:hover{color:#fff;border-color:#fff}' +
    'button[data-cookie-settings]:active{opacity:.7}' +
    /* Keep everything reachable while the banner is open: extra page space, and
       the landing pages' sticky "Check availability" button sits above the banner. */
    'body.cc-open:not(.has-sticky){padding-bottom:var(--cc-h,0)}' +
    'body.has-sticky.cc-open{padding-bottom:var(--cc-h,0)}' +
    '@media (max-width:879px){body.has-sticky.cc-open{padding-bottom:calc(5rem + var(--cc-h,0px))}body.cc-open .sticky-cta{bottom:var(--cc-h,0)}}';

  var banner = null;
  function addStyles() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
  }
  function build() {
    banner = document.createElement('div');
    banner.className = 'cc-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie choice');
    banner.hidden = true;
    banner.innerHTML =
      '<p>We use cookies to measure and improve our adverts. <a href="/privacy/">Privacy</a></p>' +
      '<div class="cc-actions">' +
        '<button type="button" class="cc-btn" data-cc="accepted">OK</button>' +
        '<button type="button" class="cc-btn" data-cc="declined">No thanks</button>' +
      '</div>';
    document.body.appendChild(banner);

    banner.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-cc]');
      if (btn) choose(btn.getAttribute('data-cc'));
    });
  }

  function syncHeight() {
    if (banner && !banner.hidden) document.documentElement.style.setProperty('--cc-h', banner.offsetHeight + 'px');
  }
  function show(focus) {
    if (!banner) build();
    banner.hidden = false;
    document.body.classList.add('cc-open');
    syncHeight();
    if (focus) banner.querySelector('.cc-btn').focus();
  }
  function hide() {
    if (!banner) return;
    banner.hidden = true;
    document.body.classList.remove('cc-open');
  }
  function choose(value) {
    saveChoice(value);
    hide();
    if (value === 'accepted') loadPixel(); else revokePixel();
  }

  function init() {
    addStyles();
    var choice = getChoice();
    if (choice === 'accepted') loadPixel();
    else if (choice !== 'declined') show(false);

    document.addEventListener('click', function (e) {
      var link = e.target.closest('[data-cookie-settings]');
      if (!link) return;
      e.preventDefault();
      show(true);
    });
    window.addEventListener('resize', syncHeight);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
