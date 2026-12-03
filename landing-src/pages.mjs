// Link for "Rated 5 stars on Google with over 70 reviews" (shown under the reviews on all three pages).
// For an exact link: Google Business Profile → "Read reviews" → Share, and paste it here.
export const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/search/?api=1&query=The%20Treatment%20Room%20by%20Hayley%20Casey%20Urmston';

// Content for the three Meta-ads landing pages.
// Change wording/prices here, then run:  node landing-src/build.mjs
// Wording for reviews, styles and FAQs is taken from /index.html.

// Same FAQ as on the main site. `aHtml` is used as-is (it contains a link);
// The laser link (data-joseph-link) is set by build.mjs from site-config.mjs.
const WORK_OVER_OLD_PMU = {
  q: 'Can you work over my old permanent makeup?',
  aHtml: "It depends how much is still showing. Faded PMU can often be worked over, and I'll check at your consultation. If it's still dark, or the wrong shape or colour, it usually needs lightening first. My husband Joseph does laser removal here at The Treatment Room, and through PMU Undo &amp; Redo his laser sessions are £60 (eyeliner £100) and your new brows, lips or eyeliner with me are £25 off. <a class=\"text-link\" href=\"#\" data-joseph-link=\"/laser-removal.html#redo\" target=\"_blank\" rel=\"noopener\">Find out more about laser removal →</a>",
};

const SUITABLE = {
  q: 'Is it suitable for everyone?',
  a: "Hayley is unable to treat anyone who is pregnant, breastfeeding, or going through cancer treatment. If you're unsure whether it's right for you, ask Hayley during your free phone consultation.",
};
const WHAT_IS_PMU = {
  q: 'What is permanent makeup (PMU)?',
  a: 'Permanent makeup is a form of micro-pigmentation. I use a digital machine (very similar to a tattoo machine) to implant pigments into skin and lip tissue. I use different needles (cartridges) for different treatments, desired results and skin types. The main differences with a tattoo and permanent makeup are the pigments used and where the pigments are implanted.',
};
const PAINFUL = {
  q: 'Is PMU painful?',
  a: 'I pre-numb your lips and brows before any tattooing starts and I keep numbing throughout the treatment too. Most of my clients have initial worries about the pain before their appointment however, they have all been very pleasantly surprised and some have had a good snooze during the treatment.',
};
const LASTS = {
  q: 'How long does PMU last?',
  a: 'After your initial 6–12 week touch up appointments, your brows and lips will last anywhere between 18 months–4 years (depending on the style we decided on) before you start to see them fading. Things like sun exposure, smoking, lifestyle and skin treatments can make your permanent makeup results fade more quickly and/or cool in the skin. Eyeliner is typically longer lasting due to the pigments used and so colour boosts for eyeliner are typically required around 4 years+ your initial treatment.',
};
const DURATION = {
  q: 'How long does an appointment take?',
  aHtml: "I book out 3 hours for a new lip or brow appointment however, an appointment usually takes around 2/2.5 hours. Eyeliner appointments usually take around 1.5 hours.<br><br>6-12 week touch ups usually take 1.5 hours.<br><br>Colour boost appointments usually take 2 hours.",
};
const PATCH = {
  q: 'Do I need a patch test?',
  a: "I don't do patch tests generally as it is extremely rare for someone to have an allergic reaction to permanent makeup pigments however, if you feel like you would like one we can discuss this further during your consultation.",
};
const PREP_GENERAL = 'Please avoid using retinols for 2 weeks prior to any permanent makeup appointment as this makes the skin more sensitive. For 24 hours before your appointments please avoid caffeine, taking ibuprofen (if possible) and alcohol as these can make you more likely to bleed which can hinder the treatment and results.';

const INCLUDED_TWO_SESSIONS = ['First session', 'Top-up session', 'Numbing for comfort', 'Aftercare pack to take home'];

const reviewPh = (t) => ({ ph: true, text: `REVIEW – ${t}` });
const galleryPh = (t, n = 6) => Array.from({ length: n }, (_, i) => `RESULT ${i + 1} – ${t}`);

export const pages = [
  {
    slug: 'lip-blush',
    title: 'Award-winning lip blush in Urmston',
    treatmentName: 'Lip Blush',
    awardProminent: true,
    headline: 'Award-winning lip blush in Urmston',
    subheading: 'Natural, long-lasting colour and definition, from a soft tint to a lipstick effect',
    heroPh: 'HERO IMAGE – lip blush healed result',
    // Real images: /brand_assets/<name>.webp (1200px) + <name>-600.webp (600px)
    heroImg: { name: 'lip-blush-healed-result-1', alt: 'Lip blush before, immediately after and healed sheer lip result by Hayley Casey' },
    priceTotal: '£375',
    stages: [
      ['Deposit to secure your date', '£75'],
      ['On your first session', '£250'],
      ['At your top-up session', '£50'],
    ],
    included: INCLUDED_TWO_SESSIONS,
    stylesIntro: 'Lip blush is a permanent makeup treatment that enhances the natural colour, shape and definition of your lips by only tattooing on to lip tissue (not onto face tissue).',
    styles: [
      ['Sheer lip tint effect', 'A soft wash of colour that enhances your natural lip colour, shape and definition.'],
      ['Lipstick effect', 'The same process, however I implant more pigment into your lips, which gives a more saturated lipstick effect.'],
    ],
    galleryTitle: 'Before, after & healed',
    gallery: [
      { name: 'lip-blush-healed-result-2', alt: 'Lip blush before, immediately after, and healed after first and second sessions by Hayley Casey' },
      { name: 'lip-blush-healed-result-3', alt: 'Lip blush on mature lips, before and healed after first and second sessions, by Hayley Casey' },
      { name: 'lip-blush-healed-result-4', alt: 'Lip blush before, healed after first session and immediately after second session by Hayley Casey' },
      { name: 'lip-blush-healed-result-5', alt: 'Lip blush before, immediately after and healed first session by Hayley Casey' },
      { name: 'lip-blush-before-after-1', alt: 'Lip blush before, during lip mapping and after sheer lip blush by Hayley Casey' },
      { name: 'lip-blush-before-after-2', alt: 'Lips before with makeup, before natural, and immediately after sheer lip blush by Hayley Casey' },
    ],
    reviews: [
      { text: "Hayley did an amazing job on my lip blush. She was extremely professional, talking me through each step as she went through the process. Pain free and they look amazing 👏", by: 'Angela H. — Lip Blush' },
      { text: "Absolutely love my lip blush! Hayley is amazing, she takes her time to explain everything she is doing during the process constantly checking you're still numb so you feel no pain and also gives you an aftercare pack with everything you need! Cannot recommend her enough! xxx", by: 'Anna C. — Lip Blush' },
      { text: "Absolutely made up with my lip blush, Hayley really listens to what you want. I was struggling to decide so asked Hayley to match colours up against my complexion. The colour and shape are perfect. I felt so comfortable during my appointment, no pain at all and you can tell Hayley loves what she does, the results speak for themselves. Would definitely recommend to anyone thinking to have lip blush. She's the best!!!", by: 'Helen — Lip Blush' },
    ],
    faqs: [
      WHAT_IS_PMU,
      PAINFUL,
      LASTS,
      DURATION,
      { q: 'What is the healing process like?', a: 'For lips, healing is very quick. Your lips will look slightly swelled immediately after your treatment which is normal. This will reduce after a couple of hours. Days 0–4 after your lips will look darker in colour and will feel dry. At around day 4–5 the dryness will subside and you will then be left with a softer lip colour which will continue to blossom over the 6 weeks of full healing.' },
      { q: 'How should I prepare for my appointment?', a: PREP_GENERAL + ' For lips, if you can keep your lips hydrated for a few days leading up to your appointment it makes the treatment more likely to get better results. This information will be sent to you at the time of booking too.' },
      PATCH,
      WORK_OVER_OLD_PMU,
      SUITABLE,
    ],
  },
  {
    slug: 'brows',
    // Brows-only layout. Numbers are the section numbers in template.html:
    // hero, before & after, about, reviews, what's included, price card, "Not sure yet?", form, FAQ.
    sectionOrder: [1, 8, 6, 7, 4, 3, 5, 9, 10],
    ctaText: 'Book your free phone consultation',
    whatsapp: 'https://wa.me/447396290950',
    pageCss: `
  .page-brows main>section:nth-of-type(2){background:transparent}
  .page-brows main>section:nth-of-type(5),.page-brows .price-sec,.page-brows .price-sec+section{background:var(--cream)}
  .page-brows main>section:nth-of-type(5){padding:var(--s5) 0 var(--s4)!important}
  .page-brows .price-sec{margin-top:0;padding-bottom:var(--s2)}
  .page-brows .btn{letter-spacing:.1em;padding-left:1.25rem;padding-right:1.25rem}
  .page-brows .included li:last-child:nth-child(odd){grid-column:1/-1}
  .page-brows .consult{max-width:560px;background:var(--dark);border-left:0;box-shadow:var(--shadow-2);padding:1.75rem 1.5rem;text-align:center}
  .page-brows .consult p{font-size:1.02rem;font-weight:400;color:var(--cream-light)}
  .page-brows .consult strong{font-size:1.75rem;line-height:1.2;color:#fff;margin-bottom:.5rem}
  .wa-line{text-align:center;font-size:.92rem;margin-top:var(--s3)}
  .wa-line a:focus-visible{outline:2px solid var(--rose);outline-offset:3px}
`,
    title: "Natural-looking brows that don't wash off",
    treatmentName: 'Brows',
    awardProminent: false,
    headline: "Natural-looking brows that don't wash off",
    subheading: 'Hyper-realism, powder and combination brows, tailored to your face',
    heroPh: 'HERO IMAGE – brows healed result',
    // Rotated 90° in make-images.mjs, then trimmed on the right to centre the face (1200x1044).
    heroImg: { name: 'brows-before-after-12', height: 1044, alt: 'Faint brows before and fuller hair-stroke brows after, eyes open, by Hayley Casey' },
    priceTotal: '£350',
    stages: [
      ['Deposit to secure your date', '£75'],
      ['On your first session', '£225'],
      ['At your top-up session', '£50'],
    ],
    included: INCLUDED_TWO_SESSIONS.filter((t) => t !== 'Numbing for comfort'),
    stylesIntro: 'Brow treatments can create, define and fill your brows depending on your brow goals, your starting point and your maintenance goals. All 3 styles can be very natural and/or more bold depending on your style and your goals.',
    styles: [
      ['Hyper-realism brows', 'Hair-stroke brows.'],
      ['Powder brows', 'A similar result to a brow tint.'],
      ['Combination brows', 'Some hair-strokes and some shading.'],
    ],
    galleryTitle: 'Before & after', // none of the brows photos is labelled as healed
    gallery: [
      { name: 'brows-before-after-7', alt: 'Brows before and after hyper-realism brows from several angles by Hayley Casey' },
      { name: 'brows-before-after-8', alt: 'Brows in three stages, from before to finished hair-stroke brows, by Hayley Casey' },
      { name: 'brows-before-after-9', alt: 'Brows before and after by Hayley Casey' },
      { name: 'brows-before-after-10', alt: 'Faint brows before and fuller brows after by Hayley Casey' },
      { name: 'brows-before-after-11', alt: 'Sparse brows before and defined brows after by Hayley Casey' },
      { name: 'brows-result-1', alt: 'Close-up of hair-stroke brows by Hayley Casey' },
    ],
    reviews: [
      { text: "Had my brows done this week. I am so pleased with them they look so real and easy to manage. Hayley was lovely she guided me throughout every step of the process and after care. I would 100% recommend Hayley Casey and the treatment room amazing service worth every penny ❤️", by: 'Louise M. — Brows' },
      { text: "Been drawing my eyebrows on for years and they were getting sparse. So I came across Hayley and reached out to her about my eyebrows. And what a saviour she is 😄. We had a consultation and set a date for my new brows and she didn't disappoint. We discussed the colour and shape. A shape that would suit my face. And she went to work. The end result was amazing. And now I never have to draw my eyebrows on ever again thanks to Hayley.", by: 'Sarah T. — Brows' },
      { text: "I have recently had my brows done by Hayley and am over the moon with the result. Such a lovely reassuring lady who makes you feel at ease from the get go. Hayley explains everything she is about to do in great detail and makes you feel very relaxed.", by: 'Jackie H. — Brows' },
    ],
    faqs: [
      WHAT_IS_PMU,
      PAINFUL,
      LASTS,
      DURATION,
      { q: 'What is the healing process like?', a: "Brows take longer to heal initially and the dryness doesn't happen until around day 7–8. With brows some redness immediately after the treatment is usual however, it subsides very quickly. Once the initial dryness has passed, your brows will soften in colour and will then continue to blossom over the full 6 weeks of healing." },
      { q: 'How should I prepare for my appointment?', a: PREP_GENERAL + ' For brows, if you can lightly exfoliate and moisturise your skin it makes the treatment more likely to get better results. This information will be sent to you at the time of booking too.' },
      PATCH,
      WORK_OVER_OLD_PMU,
      SUITABLE,
    ],
  },
  {
    slug: 'eyeliner',
    title: 'Wake up with perfect eyeliner',
    treatmentName: 'Eyeliner',
    awardProminent: false,
    headline: 'Wake up with perfect eyeliner',
    subheading: 'Soft definition along your lash line, with no smudging and no reapplying',
    heroPh: 'HERO IMAGE – eyeliner result',
    priceTotal: '£250',
    stages: [
      ['Deposit to secure your date', '£75'],
      ['On the day', '£175'],
    ],
    priceExtra: 'One session, no top-up needed.',
    included: ['Single session', 'Numbing for comfort', 'Aftercare pack to take home', 'A tailored approach'],
    stylesIntro: 'Hayley enhances your upper lash line making your lashes appear more full and your eyes wider. Small dots can be added to your lower lash line creating subtle density.',
    styles: [],
    galleryTitle: 'Before & after',
    gallery: galleryPh('eyeliner'),
    // Real Google reviews from clients of other treatments (no eyeliner reviews yet);
    // the treatment after the name makes that clear.
    reviews: [
      { text: "Recently had lip blush. I was a bit nervous but Hayley put me at ease from the start. She's a true professional who has a lovely manner about her. Her knowledge and advice was invaluable for me to pick the right colour for my complexion. I am delighted with the results. The area was clean and comfortable and the procedure wasn't painful. Hayley provided numbing cream and checked I was ok throughout. She also provided an aftercare pack, which is great. Hayley clearly enjoys what she does and is a perfectionist. If you're considering getting lip blush, I wouldn't hesitate to recommend Hayley.", by: 'Anne-Maria E. — Lip Blush' },
      { text: "I recently had my lip blush with Hayley and I am absolutely over the moon with them. I have never had permanent make up before and even from the first contact she made me feel very comfortable and at ease, explaining the process and reassuring me that she would not continue until I was completely happy with the colour and shape. Hayley's home studio is absolutely spotless and she was totally professional, reassuring and friendly. On the day of the appointment she went through all the colours with me and recommended a mix based on how I wanted the final result to look and my skin and lip tone. She took her time to make sure that I was completely happy with the shape before commencing the blush and the whole process was complete pain free. I would thoroughly recommend Hayley if you are looking for a professional and relaxing experience and a natural result. Thanks Hayley 🥰 I cannot wait for my top up xx", by: 'Connie G. — Lip Blush' },
      { text: "Just had my brows done by the lovely Hayley Casey, she talked me through everything before my appointment. She has a lovely studio, very hygienic and calming. I had very thin eyebrows before, absolutely love my eyebrows now and will be returning in 6 weeks for a top up. Hayley makes you feel very calm and at ease, no pain when having them done, and they look so natural compared to some I have seen. Would highly recommend Hayley if you're looking for a very natural brow or lip blush. Thank you Hayley.", by: 'Donna K. — Brows' },
    ],
    faqs: [
      WHAT_IS_PMU,
      { q: 'Is PMU painful?', a: 'I pre-numb the area before any tattooing starts and I keep numbing throughout the treatment too. Most of my clients have initial worries about the pain before their appointment however, they have all been very pleasantly surprised and some have had a good snooze during the treatment.' },
      // Eyeliner sentences taken from the main site FAQ "How long does PMU last?"
      { q: 'How long does PMU last?', a: 'Eyeliner is typically longer lasting due to the pigments used and so colour boosts for eyeliner are typically required around 4 years+ your initial treatment. Things like sun exposure, smoking, lifestyle and skin treatments can make your permanent makeup results fade more quickly and/or cool in the skin.' },
      // From the main site FAQ "How long does an appointment take?"
      { q: 'How long does an appointment take?', a: 'Eyeliner appointments usually take around 1.5 hours.' },
      { q: 'What is the healing process like?', a: 'Eyeliner healing is very quick. Your eyelid may look slightly swelled immediately after your treatment which is normal. This will reduce after a couple of hours. Days 0–4 after, your eyeliner will look darker in colour and may feel dry. At around day 4–5 the dryness will subside and you will then be left with a softer colour which will continue to blossom over the 6 weeks of full healing.' },
      { q: 'How should I prepare for my appointment?', a: PREP_GENERAL + ' This information will be sent to you at the time of booking too.' },
      PATCH,
      WORK_OVER_OLD_PMU,
      SUITABLE,
    ],
  },
];
