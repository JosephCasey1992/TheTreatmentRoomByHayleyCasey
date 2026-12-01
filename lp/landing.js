/* Landing pages — shared script (no dependencies).
   1. Builds the Tally embed URL (base + treatment + utm_* from this page's URL)
      and only THEN loads Tally's embed.js, which reads data-tally-src.
   2. Safety-net redirect of the whole window after submission (see below).
   3. Sticky mobile "Check availability" bar that hides while the form is on screen. */
(function () {
  'use strict';

  var THANK_YOU = '/thank-you/';
  var THANK_YOU_PRIORITY = '/thank-you-priority/';
  var UTM_KEYS = ['utm_source', 'utm_campaign', 'utm_content'];

  /* ---------- 1. Build the Tally URL, then load Tally ---------- */
  var iframe = document.querySelector('iframe[data-tally-base]');
  if (iframe) {
    var base = iframe.getAttribute('data-tally-base');
    var params = [['treatment', iframe.getAttribute('data-treatment') || '']];
    var pageParams = new URLSearchParams(window.location.search);
    UTM_KEYS.forEach(function (key) {
      var value = pageParams.get(key);
      if (value) params.push([key, value]);
    });
    var query = params.map(function (p) {
      return encodeURIComponent(p[0]) + '=' + encodeURIComponent(p[1]);
    }).join('&');
    iframe.setAttribute('data-tally-src', base + (base.indexOf('?') === -1 ? '?' : '&') + query);

    var s = document.createElement('script');
    s.src = 'https://tally.so/widgets/embed.js';
    s.async = true;
    s.onload = function () { if (window.Tally) window.Tally.loadEmbeds(); };
    s.onerror = function () {
      // Embed script blocked/failed: load the iframe directly so the form still works.
      iframe.src = iframe.getAttribute('data-tally-src');
    };
    document.body.appendChild(s);
  }

  /* ---------- 2. Safety-net redirect ----------
     Normally the redirect is done by Tally itself: the form has a calculated
     field "redirect_url" (set to /thank-you-priority when booking is
     "As soon as possible"/"Within the next 3 months" AND budget is "Yes"),
     and Tally's embed.js receives "Tally.FormRedirect" and navigates the
     TOP window. If for any reason that hasn't happened within 3 seconds of
     "Tally.FormSubmitted", we work out the destination ourselves. */
  var SOON = ['as soon as possible', 'within the next 3 months',
    '4279d774-b947-4e92-91ef-e639cb04e992', 'd6e4c61c-597b-4f7a-accd-cfe1f9c2a4eb'];
  var BUDGET_YES = ['yes', '7bdd645d-7156-48a8-b421-dc0d9d0e63f7'];

  function answerStrings(answer) {
    var out = [];
    (function walk(v) {
      if (v == null) return;
      if (typeof v === 'string') out.push(v.trim().toLowerCase());
      else if (Array.isArray(v)) v.forEach(walk);
      else if (typeof v === 'object') Object.keys(v).forEach(function (k) { walk(v[k]); });
    })(answer);
    return out;
  }
  function matches(answer, wanted) {
    return answerStrings(answer).some(function (s) { return wanted.indexOf(s) !== -1; });
  }
  function destination(fields) {
    var soon = false, budget = false;
    (fields || []).forEach(function (f) {
      var title = String(f.title || '').toLowerCase();
      if (title.indexOf('when are you looking to book') !== -1) soon = matches(f.answer, SOON);
      if (title.indexOf('budget') !== -1) budget = matches(f.answer, BUDGET_YES);
    });
    return soon && budget ? THANK_YOU_PRIORITY : THANK_YOU;
  }

  window.addEventListener('message', function (e) {
    if (!/^https:\/\/([a-z0-9-]+\.)?tally\.so$/.test(e.origin)) return;
    var data;
    try { data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (err) { return; }
    if (!data || data.event !== 'Tally.FormSubmitted') return;
    var target = destination(data.payload && data.payload.fields);
    setTimeout(function () { window.top.location.href = target; }, 3000);
  });

  /* ---------- Collapsible long reviews ----------
     A review is collapsed to 6 lines only if its measured text is taller than
     6 lines at the current width. Re-measured after web fonts load (the serif
     changes line breaks) and when the width changes (phone ↔ desktop). */
  var MAX_LINES = 6;
  var reviewCards = Array.prototype.slice.call(document.querySelectorAll('.review-card'));
  reviewCards.forEach(function (card, i) {
    var quote = card.querySelector('blockquote');
    if (!quote) return;
    if (!quote.id) quote.id = 'review-text-' + (i + 1);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'review-more';
    btn.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', quote.id);
    btn.textContent = 'Read more';
    quote.insertAdjacentElement('afterend', btn);
    btn.addEventListener('click', function () {
      var open = !card.classList.contains('is-expanded');
      card.classList.toggle('is-expanded', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Show less' : 'Read more';
      // After collapsing, keep the card in view if its top scrolled off-screen.
      if (!open && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: 'start' });
    });
  });

  function measureReviews() {
    reviewCards.forEach(function (card) {
      var quote = card.querySelector('blockquote');
      var btn = card.querySelector('.review-more');
      if (!quote || !btn) return;
      var lh = parseFloat(window.getComputedStyle(quote).lineHeight);
      card.style.setProperty('--lh', lh + 'px');
      card.classList.remove('is-clamped');            // measure the full, natural height
      var tooLong = quote.scrollHeight > lh * MAX_LINES + 2;
      card.classList.toggle('is-clamped', tooLong);
      btn.hidden = !tooLong;
      if (!tooLong && card.classList.contains('is-expanded')) {
        card.classList.remove('is-expanded');
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = 'Read more';
      }
    });
  }
  if (reviewCards.length) {
    measureReviews();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureReviews);
    var lastW = window.innerWidth, rt;
    window.addEventListener('resize', function () {
      if (window.innerWidth === lastW) return;     // ignore mobile URL-bar height changes
      lastW = window.innerWidth;
      clearTimeout(rt);
      rt = setTimeout(measureReviews, 150);
    });
  }

  /* ---------- Results row arrows ---------- */
  var track = document.getElementById('resultsTrack');
  if (track) {
    var arrows = document.querySelectorAll('.results-arrow');
    var step = function () {
      var card = track.querySelector('.result-card');
      return card ? card.getBoundingClientRect().width + 12 : 300;
    };
    var sync = function () {
      var max = track.scrollWidth - track.clientWidth - 2;
      arrows[0].disabled = track.scrollLeft <= 2;
      arrows[1].disabled = track.scrollLeft >= max;
    };
    arrows.forEach(function (btn) {
      btn.addEventListener('click', function () {
        track.scrollBy({ left: step() * Number(btn.getAttribute('data-dir')), behavior: 'smooth' });
      });
    });
    track.addEventListener('scroll', function () { window.requestAnimationFrame(sync); }, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  }

  /* ---------- 3. Sticky CTA ---------- */
  var sticky = document.querySelector('.sticky-cta');
  var formSec = document.getElementById('check-availability');
  if (sticky && formSec && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      sticky.classList.toggle('is-hidden', entries[0].isIntersecting);
    }, { threshold: 0.05 }).observe(formSec);
  }
})();
