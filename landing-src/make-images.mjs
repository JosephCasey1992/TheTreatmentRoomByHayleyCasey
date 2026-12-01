// Builds the result images for the landing pages from the full-size collages in
// photos-to-add/ (lip blush) and photos-to-add 2/ (brows). Both folders are
// git-ignored and never deployed.
// Each collage is kept whole (no cropping), like the main site's Results page,
// and saved as WebP at 1200px and 600px wide (quality 80), 4:5 ratio.
//
// Usage: node landing-src/make-images.mjs
import sharp from 'sharp';

const OUT = 'brand_assets';

// [source folder, source file, output name, optional { cropTo45: true }]
const images = [
  // Lip blush — photos-to-add/
  ['photos-to-add', 'PHOTO-2026-11-12-13-28-19.jpg', 'lip-blush-healed-result-1'], // hero
  ['photos-to-add', 'PHOTO-2026-11-12-13-28-59.jpg', 'lip-blush-healed-result-2'],
  ['photos-to-add', 'PHOTO-2026-11-12-13-29-20.jpg', 'lip-blush-healed-result-3'],
  ['photos-to-add', 'PHOTO-2026-11-12-13-29-41.jpg', 'lip-blush-healed-result-4'],
  ['photos-to-add', 'PHOTO-2026-11-12-13-31-01.jpg', 'lip-blush-healed-result-5'],
  ['photos-to-add', 'PHOTO-2026-11-12-13-28-33.jpg', 'lip-blush-before-after-1'],
  ['photos-to-add', 'PHOTO-2026-11-12-13-31-45.jpg', 'lip-blush-before-after-2'],

  // Brows — photos-to-add 2/
  // (Not used: "PHOTO-2026-11-13-09-20-06.jpg" — its "after" row is labelled
  //  "BEFORE Hyper-Realism Brows" and another row says "No Makup".)
  ['photos-to-add 2', 'PHOTO-2026-11-13-09-20-07 3.jpg', 'brows-before-after-7'],
  ['photos-to-add 2', 'PHOTO-2026-11-13-09-21-31 2.jpg', 'brows-before-after-8'],
  ['photos-to-add 2', 'PHOTO-2026-11-13-09-21-31 3.jpg', 'brows-before-after-9'],
  ['photos-to-add 2', 'PHOTO-2026-11-13-09-21-31 4.jpg', 'brows-before-after-10'],
  ['photos-to-add 2', 'PHOTO-2026-11-13-09-21-31 6.jpg', 'brows-before-after-11'],
  // Hero: client was photographed lying sideways — rotate 90° clockwise so the brows sit at the top.
  ['photos-to-add 2', 'PHOTO-2026-11-13-09-21-31 7.jpg', 'brows-before-after-12', { rotate: 90, keepWidth: 0.92 }], // hero (keepWidth: trims the right edge so the face is centred)
  ['photos-to-add 2', 'PHOTO-2026-11-13-09-21-21.jpg', 'brows-result-1'],
];

for (const [dir, src, name, opts = {}] of images) {
  for (const w of [1200, 600]) {
    const file = `${OUT}/${name}${w === 600 ? '-600' : ''}.webp`;
    let img = sharp(`${dir}/${src}`).rotate();
    if (opts.rotate) {
      // Apply EXIF orientation first, then the extra turn (sharp allows one rotate per pipeline).
      img = sharp(await sharp(`${dir}/${src}`).rotate().toBuffer()).rotate(opts.rotate);
    }
    if (opts.keepWidth) {
      // Keep only the left part of the image (trims the right edge) to centre the subject.
      const b = await img.toBuffer({ resolveWithObject: true });
      img = sharp(b.data).extract({ left: 0, top: 0, width: Math.round(b.info.width * opts.keepWidth), height: b.info.height });
    }
    if (opts.cropTo45) {
      // Trim top/bottom equally so a 3:4 photo matches the 4:5 collages.
      const { width, height } = await sharp(`${dir}/${src}`).rotate().toBuffer({ resolveWithObject: true }).then((r) => r.info);
      const h = Math.round(width * 5 / 4);
      img = img.extract({ left: 0, top: Math.round((height - h) / 2), width, height: h });
    }
    const info = await img.resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(file);
    console.log(`${file}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)}KB`);
  }
}
