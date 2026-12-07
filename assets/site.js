/* The Treatment Room by Hayley Casey: shared script for every main-site page.
   Generated pages load this with defer. Functions used by onclick="" stay global. */

/* ---------- Menu: mobile overlay + "Treatments" dropdown ---------- */
(function () {
  var mobile = document.getElementById('mobileNav');
  var openBtn = document.getElementById('mobileBtn');
  function setMobile(open) {
    if (!mobile) return;
    mobile.classList.toggle('open', open);
    if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) { var first = mobile.querySelector('a,button:not(.mobile-nav-close)'); if (first) first.focus(); }
    else if (openBtn) openBtn.focus();
  }
  window.toggleMobile = function () { setMobile(!mobile.classList.contains('open')); };
  window.closeMobile = function () { setMobile(false); };
  if (openBtn) openBtn.addEventListener('click', window.toggleMobile);
  var closeBtn = mobile && mobile.querySelector('.mobile-nav-close');
  if (closeBtn) closeBtn.addEventListener('click', window.closeMobile);

  // Dropdowns: tap/click toggles, hover opens on desktop (CSS), Escape closes.
  var dds = Array.prototype.slice.call(document.querySelectorAll('[data-dd]'));
  function setDD(dd, open) {
    dd.classList.toggle('open', open);
    var b = dd.querySelector('[data-dd-btn]');
    var menu = dd.querySelector('[data-dd-menu]');
    b.setAttribute('aria-expanded', String(open));
    if (menu.hasAttribute('hidden') || dd.hasAttribute('data-dd-hidden')) { dd.setAttribute('data-dd-hidden', ''); menu.hidden = !open; }
  }
  dds.forEach(function (dd) {
    var b = dd.querySelector('[data-dd-btn]');
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !dd.classList.contains('open');
      dds.forEach(function (o) { if (o !== dd) setDD(o, false); });
      setDD(dd, open);
    });
    dd.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && dd.classList.contains('open')) { setDD(dd, false); b.focus(); }
    });
    dd.addEventListener('focusout', function (e) {
      if (!dd.contains(e.relatedTarget) && dd.closest('.desktop-nav')) setDD(dd, false);
    });
  });
  document.addEventListener('click', function (e) {
    dds.forEach(function (dd) { if (!dd.contains(e.target) && dd.closest('.desktop-nav')) setDD(dd, false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobile && mobile.classList.contains('open')) window.closeMobile();
  });
})();

/* ---------- FAQs: open/close, and open the one named in the address (#booking-policy) ---------- */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  function setItem(item, open) {
    item.classList.toggle('open', open);
    var b = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    if (b) b.setAttribute('aria-expanded', String(open));
    if (a) a.classList.toggle('open', open);
  }
  items.forEach(function (item) {
    var b = item.querySelector('.faq-q');
    if (!b) return;
    b.addEventListener('click', function () {
      var open = !item.classList.contains('open');
      items.forEach(function (o) { if (o !== item && o.parentNode === item.parentNode) setItem(o, false); });
      setItem(item, open);
    });
  });
  function openFromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    var item = id && document.getElementById(id);
    if (!item || !item.classList.contains('faq-item')) return;
    setItem(item, true);
    setTimeout(function () { window.scrollTo({ top: item.getBoundingClientRect().top + window.pageYOffset - 140, behavior: 'smooth' }); }, 100);
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();

/* ---------- Results row (treatment pages): arrows ---------- */
(function () {
  document.querySelectorAll('[data-results]').forEach(function (wrap) {
    var track = wrap.querySelector('.results-track');
    var arrows = wrap.querySelectorAll('.results-arrow');
    if (!track || arrows.length < 2) return;
    var step = function () { var c = track.querySelector('.result-card'); return c ? c.getBoundingClientRect().width + 12 : 300; };
    var sync = function () {
      var max = track.scrollWidth - track.clientWidth - 2;
      arrows[0].disabled = track.scrollLeft <= 2;
      arrows[1].disabled = track.scrollLeft >= max;
      wrap.classList.toggle('no-scroll', max <= 0);
    };
    arrows.forEach(function (b) { b.addEventListener('click', function () { track.scrollBy({ left: step() * Number(b.getAttribute('data-dir')), behavior: 'smooth' }); }); });
    track.addEventListener('scroll', function () { window.requestAnimationFrame(sync); }, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  });
})();

/* ---------- "Read more" on long review cards (treatment pages; the homepage slider adds its own) ---------- */
function toggleReviewText(e){const t=e.previousElementSibling.classList.toggle("expanded");e.textContent=t?"Read less":"Read more";e.setAttribute("aria-expanded",String(t))}
function addReadMoreButtons(){const e=[];document.querySelectorAll(".review-text").forEach(t=>{t.nextElementSibling&&t.nextElementSibling.classList.contains("review-more")||e.push({p:t,clamped:t.scrollHeight>t.clientHeight+1})}),e.forEach(({p:e,clamped:t})=>{if(!t)return;const n=document.createElement("button");n.type="button",n.className="review-more",n.textContent="Read more",n.setAttribute("aria-expanded","false"),n.setAttribute("onclick","toggleReviewText(this)"),e.insertAdjacentElement("afterend",n)})}
if (!document.getElementById("reviewTrack") && document.querySelector(".review-text")) {
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(addReadMoreButtons);
}

/* ---------- Homepage: reviews slider ---------- */
if (document.getElementById("reviewTrack")) {
const reviewTotal=document.querySelectorAll("#reviewTrack .review-card").length,reviewVisible=3,reviewGap=24;let resizeRaf,reviewIndex=3,cachedCardW=0,reviewBusy=!1;function initReview(){const e=document.getElementById("reviewTrack");if(e.dataset.cloned)return void sizeReviewCards();e.dataset.cloned="1";const t=Array.from(e.querySelectorAll(".review-card"));t.slice(-3).reverse().forEach(t=>{e.insertBefore(t.cloneNode(!0),e.firstChild)}),t.slice(0,3).forEach(t=>{e.appendChild(t.cloneNode(!0))}),e.addEventListener("transitionend",onReviewEnd),requestAnimationFrame(()=>{sizeReviewCards(),addReadMoreButtons()})}function sizeReviewCards(){const e=document.getElementById("reviewSlider"),t=document.getElementById("reviewTrack").querySelectorAll(".review-card");if(!t.length)return;const n=window.innerWidth<=640?1:3;cachedCardW=(e.offsetWidth-24*(n-1))/n,t.forEach(e=>{e.style.minWidth=cachedCardW+"px",e.style.width=cachedCardW+"px"}),applyReviewTransform(!1)}function applyReviewTransform(e){const t=document.getElementById("reviewTrack"),n=t.querySelectorAll(".review-card");if(!n.length)return;const o=(cachedCardW||n[0].offsetWidth)+24;t.style.transition=e?"transform 0.45s cubic-bezier(0.4,0,0.2,1)":"none",t.style.transform=`translateX(-${reviewIndex*o}px)`,updateReviewDots()}function updateReviewDots(){const e=Math.max(0,Math.min(reviewIndex-3,reviewTotal-3));document.querySelectorAll("#reviewDots span").forEach((t,n)=>{t.style.opacity=n===e?"1":"0.25"})}function onReviewEnd(){document.getElementById("reviewTrack").querySelectorAll(".review-card").length;reviewIndex>=reviewTotal+3?(reviewIndex=3,applyReviewTransform(!1)):reviewIndex<=0&&(reviewIndex=reviewTotal,applyReviewTransform(!1)),reviewBusy=!1}function moveReview(e){reviewBusy||(reviewBusy=!0,reviewIndex+=e,applyReviewTransform(!0))}window.addEventListener("resize",()=>{cancelAnimationFrame(resizeRaf),resizeRaf=requestAnimationFrame(sizeReviewCards)}),window.addEventListener("load",function(){window.requestIdleCallback?requestIdleCallback(initReview,{timeout:1500}):setTimeout(initReview,200)});
}

/* ---------- Results page: tap to pause the scrolling photos ---------- */
const galleryTrack=document.querySelector(".gallery-scroll-track");galleryTrack&&galleryTrack.addEventListener("click",()=>{galleryTrack.classList.toggle("paused")});

/* ---------- Homepage: treatment cards slider on phones ---------- */
let treatmentIndex=0;
window.moveTreatment=function(e){window.innerWidth>640||(treatmentIndex=(treatmentIndex+e+3)%3,document.getElementById("treatmentsTrack").style.transform=`translateX(-${100*treatmentIndex}%)`,document.getElementById("treatmentCurrent").textContent=treatmentIndex+1)};

/* ---------- Contact form (sends to /send-message.php, which notifies Hayley on WhatsApp) ---------- */
async function submitForm(e){e.preventDefault();const t=document.getElementById("contactForm");if(!t.checkValidity()){const _f=t.querySelector(":invalid");if(_f){const _r=_f.getBoundingClientRect();window.scrollTo({top:Math.max(0,_r.top+window.pageYOffset-140),behavior:"smooth"});if(_f.type==="radio"){const _row=_f.closest(".cf-yn-row");if(_row){_row.classList.add("has-error");_f.addEventListener("change",()=>_row.classList.remove("has-error"),{once:true});}}else{_f.classList.add("has-error");const _msg=_f.validity.patternMismatch?"Please enter a valid UK number (e.g. 07700 000000)":_f.validity.tooShort?"Please enter your full address including postcode":"This field is required";let _em=_f.parentElement.querySelector(".field-err-msg");if(!_em){_em=document.createElement("span");_em.className="field-err-msg";_f.parentElement.appendChild(_em);}_em.textContent=_msg;_f.addEventListener("input",()=>{_f.classList.remove("has-error");_em.remove();},{once:true});}}return;}const n=t.querySelector('button[type="submit"]'),o=t.querySelectorAll("input, select, textarea");n.disabled=!0,n.textContent="Sending…";const[a,i]=[o[0].value,o[1].value],s=o[2].value,r=o[3].value,l=o[4].value,d=o[5].value,c=o[6].value;try{if(!(await fetch("/send-message.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({firstName:a,lastName:i,email:s,phone:r,treatment:l,previousPmu:d,message:c})})).ok)throw new Error("Server error");t.style.display="none",document.getElementById("formSuccess").classList.add("show")}catch{n.textContent="Something went wrong — please try again",n.style.background="#8b2020",setTimeout(()=>{n.disabled=!1,n.textContent="Send Message",n.style.background=""},4e3)}}

/* ---------- WhatsApp buttons marked data-wa-contact: count a Meta "Contact" only if the visitor clicked OK on the cookie bar ---------- */
document.querySelectorAll("[data-wa-contact]").forEach(a=>a.addEventListener("click",()=>{let ok=!1;try{ok=localStorage.getItem("ttr-cookie-consent")==="accepted"}catch(e){}ok&&typeof window.fbq==="function"&&window.fbq("track","Contact")}));
