// Main website settings: pages, menu, titles/descriptions, treatment page wording and schema.
// Rebuild after editing:  npm run build
import { faqs } from './faqs.mjs';

export const SITE = { url: 'https://hayleycasey.co.uk' };

// Name, address and phone: must match the Google Business Profile exactly.
export const NAP = {
  name: 'The Treatment Room by Hayley Casey',
  street: '205 Moorside Road',
  locality: 'Urmston',
  city: 'Manchester',
  postcode: 'M41 5SJ',
  full: 'The Treatment Room by Hayley Casey, 205 Moorside Road, Urmston, Manchester M41 5SJ',
  phone: '+447396290950',
  whatsappDisplay: '07396 290950',
  whatsappUrl: 'https://wa.me/447396290950?text=Hi%20Hayley%2C%20I%27ve%20been%20looking%20at%20your%20website%20and%20I%27d%20like%20to%20find%20out%20more%20%F0%9F%98%8A',
  googleUrl: 'https://www.google.com/maps?cid=11950501374063483966',
};

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Treatments', children: [
    { label: 'Lip Blush', href: '/lip-blush-manchester/' },
    { label: 'Eyebrows', href: '/eyebrows-manchester/' },
    { label: 'Eyeliner', href: '/permanent-eyeliner-manchester/' },
    { label: 'PMU Removal (Undo & Redo)', href: '/pmu-removal-undo-redo/' },
  ] },
  { label: 'Price List', href: '/prices/' },
  { label: 'Results', href: '/results/' },
  { label: 'The Treatment Room', href: '/the-treatment-room/' },
  { label: 'FAQs', href: '/faqs/' },
  { label: 'Contact', href: '/contact/' },
];

// Old one-page links (/#prices etc.) from Instagram, bookmarks and Google: send them to the new pages.
const OLD_HASH_LINKS = `<script>(function(){var m={"#prices":"/prices/","#gallery":"/results/","#results":"/results/","#room":"/the-treatment-room/","#faqs":"/faqs/","#contact":"/contact/","#consult":"/contact/","#undo-redo":"/pmu-removal-undo-redo/","#booking-policy":"/faqs/#booking-policy"};function go(){var t=m[location.hash];if(t)location.replace(t)}go();addEventListener("hashchange",go)})();</script>\n`;

// Pages built from site-src/pages/<file>.html
export const PAGES = [
  { path: '/', file: 'home', headExtra: '<meta name="google-site-verification" content="WR2VCa01UT5KR5AdNTGo_zXqfecHzQ8hDWD-CqKQsSk" />\n' + OLD_HASH_LINKS,
    title: 'The Treatment Room by Hayley Casey | Permanent Makeup Artist Urmston, Manchester',
    description: 'Award-winning permanent makeup artist in Urmston, Manchester. Specialising in Lip Blush, Hyper-Realism Brows and Eyeliner. Book your consultation today.' },
  { path: '/prices/', file: 'prices',
    title: 'Permanent Makeup Prices | The Treatment Room by Hayley Casey, Urmston',
    description: 'Prices for lip blush, Hyper-Realism, Powder and Combination Brows, eyeliner, PMU Undo & Redo and annual top-ups at The Treatment Room in Urmston, Manchester.' },
  { path: '/results/', file: 'results',
    title: 'Permanent Makeup Results: Before & After | Hayley Casey, Urmston',
    description: 'Real before, after and healed lip blush and brow results by award-winning permanent makeup artist Hayley Casey in Urmston, Manchester.' },
  { path: '/the-treatment-room/', file: 'the-treatment-room',
    title: 'The Treatment Room | Permanent Makeup Studio in Urmston, Manchester',
    description: 'Visit The Treatment Room by Hayley Casey in Urmston, Manchester. A private studio for award-winning permanent makeup. Book your consultation today.' },
  { path: '/faqs/', file: 'faqs',
    title: 'Permanent Makeup FAQs | Hayley Casey, Urmston, Manchester',
    description: 'Permanent makeup FAQs by award-winning artist Hayley Casey in Urmston, Manchester. Everything you need to know before your Lip Blush, Brows or Eyeliner appointment.' },
  { path: '/contact/', file: 'contact', findUsButton: '<a class="btn" href="https://wa.me/447396290950?text=Hi%20Hayley%2C%20I%27ve%20been%20looking%20at%20your%20website%20and%20I%27d%20like%20to%20find%20out%20more%20%F0%9F%98%8A" target="_blank" rel="noopener" data-wa-contact>Message on WhatsApp</a>',
    title: 'Contact & Book | Hayley Casey Permanent Makeup, Urmston, Manchester',
    description: 'Contact award-winning permanent makeup artist Hayley Casey in Urmston, Manchester. Specialising in Lip Blush, Hyper-Realism Brows and Eyeliner. Book your consultation today.' },
];

const AFTERCARE = '<p class="price-note">You will receive a full aftercare kit at every appointment. Annual Top-Ups are only applicable to clients that have had their initial treatment with Hayley.</p>';
const faq = (q) => faqs.find((f) => f.q === q);

// Treatment pages. Wording comes from the existing site; FAQs come from the matching
// ad page (landing-src/pages.mjs) unless `faqs` is given. HTML is allowed in the strings.
export const TREATMENTS = [
  {
    key: 'lips', path: '/lip-blush-manchester/', adSlug: 'lip-blush', photos: 'lips', reviews: 'Lip Blush',
    title: 'Lip Blush in Urmston, Manchester | Hayley Casey Permanent Makeup',
    description: 'Award-winning lip blush by Hayley Casey in Urmston, Manchester. A sheer lip tint or lipstick effect that enhances your natural lip colour, shape and definition.',
    eyebrow: 'Permanent Makeup · Urmston, Manchester',
    h1: 'Lip Blush in Urmston, Manchester',
    lead: 'Lip blush is a permanent makeup treatment that enhances the natural colour, shape and definition of your lips by only tattooing on to lip tissue (not onto face tissue).',
    award: 'Best Lip Blush Artist 0–3 Years, UK &amp; Ireland 2025',
    aboutEyebrow: 'Your Treatment', aboutTitle: 'Two styles of lip blush',
    copy: ['I do 2 different styles of lip blush; a sheer lip tint effect and a lip stick effect. Both are the same process however with a lip stick effect blush, I am implanting more pigment into your lips which gives a more saturated lip stick effect.'],
    resultsTitle: 'Lip blush results',
    pricesTitle: 'Lip blush prices',
    prices: [
      ['Lip Blush', 'Natural tint effect/Lipstick effect', '£325'],
      ['2nd Session (within 6–12 weeks)', '', '£50', true],
      ['Annual Top-Up', 'Lip Blush', '£175'],
    ],
    priceAfter: AFTERCARE,
    faqTitle: 'Lip blush FAQs',
  },
  {
    key: 'brows', path: '/eyebrows-manchester/', adSlug: 'brows', photos: 'brows', reviews: 'Brows',
    title: 'Permanent Eyebrows in Urmston, Manchester | Hayley Casey',
    description: 'Hyper-Realism, Powder and Combination Brows by award-winning permanent makeup artist Hayley Casey in Urmston, Manchester. Natural-looking or bolder brows, from £300.',
    eyebrow: 'Hyper-Realism · Powder · Combination Brows',
    h1: 'Permanent Eyebrows in Urmston, Manchester',
    lead: 'Hyper-realism brows, powder brows and combination brows are permanent makeup tattoo treatments that can create, define and fill your brows depending on your brow goals, your starting point and your maintenance goals.',
    award: 'Award Winning Permanent Makeup Artist',
    aboutEyebrow: 'Your Treatment', aboutTitle: 'Three brow styles',
    copy: ['All 3 styles can be very natural and/or more bold depending on your style and your goals.'],
    styles: [
      ['Hyper-Realism Brows', 'Hyper-realism brows are hair-stroke brows.', '£300'],
      ['Powder Brows', 'Powder brows give a similar result to a brow tint.', '£300'],
      ['Combination Brows', 'Combination brows are some hair-strokes and some shading.', '£300'],
    ],
    resultsTitle: 'Brow results',
    pricesTitle: 'Brow prices',
    prices: [
      ['Hyper-Realism Brows', 'Natural hair-strokes', '£300'],
      ['Powder Brows', 'Soft shading, similar to a brow tint', '£300'],
      ['Combination Brows', 'Hair-strokes and shading', '£300'],
      ['2nd Session (within 6–12 weeks)', '', '£50', true],
      ['Annual Top-Up', 'All brow styles', '£175'],
    ],
    priceAfter: AFTERCARE,
    faqTitle: 'Brow FAQs',
  },
  {
    key: 'eyeliner', path: '/permanent-eyeliner-manchester/', adSlug: 'eyeliner', photos: 'eyeliner', reviews: null,
    title: 'Permanent Eyeliner in Urmston, Manchester | Hayley Casey',
    description: 'Permanent eyeliner by award-winning artist Hayley Casey in Urmston, Manchester. A soft, defined line along the top lashes with fine dots between the lower lashes.',
    eyebrow: 'Permanent Makeup · Urmston, Manchester',
    h1: 'Permanent Eyeliner in Urmston, Manchester',
    lead: 'A soft, defined line along the top lashes, with fine dots between the lower lashes for subtle definition.',
    award: 'Award Winning Permanent Makeup Artist',
    aboutEyebrow: 'Your Treatment', aboutTitle: 'Permanent eyeliner',
    copy: [
      'Hayley enhances your upper lash line making your lashes appear more full and your eyes wider. Small dots can be added to your lower lash line creating subtle density.',
      'Eyeliner is done in one session, with no top-up needed.',
    ],
    resultsTitle: 'Eyeliner result',
    pricesTitle: 'Eyeliner prices',
    prices: [
      ['Eyeliner', 'Top lash line with fine lower lash dots', '£250'],
      ['2nd Session', '', 'Not needed', true],
    ],
    priceAfter: '<p class="price-note">You will receive a full aftercare kit at every appointment.</p>',
    faqTitle: 'Eyeliner FAQs',
  },
  {
    key: 'removal', path: '/pmu-removal-undo-redo/', photos: null, reviews: false,
    title: 'PMU Removal: Undo & Redo in Urmston, Manchester | Hayley Casey',
    description: 'Not happy with old permanent makeup? Laser removal with Joseph at The Treatment Room in Urmston, Manchester, then new brows, lips or eyeliner with Hayley.',
    eyebrow: 'Laser Removal · Urmston, Manchester',
    h1: 'PMU Removal: Undo &amp; Redo',
    lead: "Old permanent makeup you're not happy with? My husband Joseph does laser removal here at The Treatment Room. He lightens or removes your old brows, lips or eyeliner, then I create your new ones.",
    pricesTitle: 'Undo &amp; Redo prices',
    prices: [
      ['Laser removal', 'Brows &amp; lips, with Joseph, per session', '£60'],
      ['Laser removal', 'Eyeliner, with Joseph, per session', '£100'],
      ['New brows', 'Including 2nd session, normally £350', '£325'],
      ['New lips', 'Including 2nd session, normally £375', '£350'],
      ['New eyeliner', 'Normally £250', '£225'],
    ],
    priceAfter: `<p class="price-note" style="font-style:italic">Up to 5 laser sessions at this price, then Joseph's standard prices apply. If you don't go ahead with your new treatment, your laser sessions are recalculated at Joseph's standard prices. My £75 deposit secures your new treatment when you start. Laser sessions follow Joseph's booking policy; your new treatment follows mine. Can't be combined with course discounts or other offers.</p>
<p class="price-note"><span data-joseph-link="/prices.html" data-joseph-kind="main" data-joseph-label="See Joseph&#39;s laser removal prices →">Joseph's laser removal website is coming soon.</span></p>`,
    noDepositNote: true,
    faqs: [faq('Can you work over my old permanent makeup?'), faq('Booking &amp; cancellation policy')].map((f) => ({ q: f.q.replace(/&amp;/g, '&'), aHtml: f.a })),
    faqTitle: 'Undo &amp; Redo FAQs',
  },
];

// LocalBusiness schema (homepage). No ratings or review markup.
const service = (name, description, price, url) => ({
  '@type': 'Offer', price, priceCurrency: 'GBP', url: SITE.url + url,
  itemOffered: { '@type': 'Service', name, description },
});
export const businessSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BeautyBusiness',
      '@id': SITE.url + '/#business',
      name: NAP.name,
      description: 'Award-winning permanent makeup artist in Urmston, Manchester. Specialising in lip blush, brows, eyeliner and more. Best Lip Blush Artist 0–3 Years UK & Ireland 2025.',
      url: SITE.url + '/',
      image: SITE.url + '/brand_assets/HP%20Pic1.webp',
      logo: SITE.url + '/brand_assets/Brand%20Logo.webp',
      telephone: NAP.phone,
      email: 'hello@hayleycasey.co.uk',
      priceRange: '£250–£325',
      address: { '@type': 'PostalAddress', streetAddress: NAP.street, addressLocality: NAP.locality, addressRegion: 'Greater Manchester', postalCode: NAP.postcode, addressCountry: 'GB' },
      geo: { '@type': 'GeoCoordinates', latitude: 53.4521677, longitude: -2.3711698 },
      hasMap: NAP.googleUrl,
      openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Wednesday', 'Friday'], opens: '09:30', closes: '15:00' }],
      sameAs: [
        'https://www.instagram.com/hayleycaseypmu',
        'https://www.facebook.com/p/The-Treatment-Room-by-Hayley-Casey-61572492055779/',
        NAP.googleUrl,
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Permanent Makeup Services',
        itemListElement: [
          service('Lip Blush', 'Semi-permanent lip colour treatment adding natural-looking tint and definition to the lips, Urmston, Manchester', '325', '/lip-blush-manchester/'),
          service('Hyper-Realism Brows', 'Natural hair-stroke permanent makeup eyebrows, Urmston, Manchester', '300', '/eyebrows-manchester/'),
          service('Powder Brows', 'Soft, powdered ombre permanent makeup eyebrows, Urmston, Manchester', '300', '/eyebrows-manchester/'),
          service('Combination Brows', 'Permanent makeup eyebrows combining hair-strokes and soft shading, Urmston, Manchester', '300', '/eyebrows-manchester/'),
          service('Eyeliner', 'Permanent makeup eyeliner along the top lashes with fine dots between the lower lashes, Urmston, Manchester', '250', '/permanent-eyeliner-manchester/'),
        ],
      },
      award: 'Best Lip Blush Artist 0–3 Years UK & Ireland 2025',
    },
    { '@type': 'WebSite', '@id': SITE.url + '/#website', url: SITE.url + '/', name: NAP.name, publisher: { '@id': SITE.url + '/#business' } },
  ],
};
