// Builds favicon.png, apple-touch-icon.png and img/og.jpg from the old site's icon and theme art.
// Usage: node scripts/make-meta-images.mjs <path-to-old-icon.png>
import sharp from "sharp";
import path from "node:path";

const icon = process.argv[2];
if (!icon) throw new Error("Pass the path to the old site's cropped-icon.png");
const pub = path.resolve("public");

await sharp(icon).resize(64, 64).png().toFile(path.join(pub, "favicon.png"));
await sharp(icon)
  .resize(150, 150)
  .extend({ top: 15, bottom: 15, left: 15, right: 15, background: "#ffffff" })
  .flatten({ background: "#ffffff" })
  .png()
  .toFile(path.join(pub, "apple-touch-icon.png"));

// OG card: notebook paper + logo cloud + a framed photo, 1200x630.
const W = 1200, H = 630;
const paper = await sharp(path.join(pub, "img/paper.webp")).resize(412, 300).toBuffer();
const tiles = [];
for (let x = 0; x < W; x += 412) for (let y = 0; y < H; y += 300) tiles.push({ input: paper, left: x, top: y });
const logo = await sharp(path.join(pub, "img/logo-cloud.webp")).resize({ width: 560 }).toBuffer();
const photo = await sharp(path.join(pub, "media/galeria/21764839_529551524103881_757943317766720-lg.webp"))
  .resize(470, 400, { fit: "cover" })
  .extend({ top: 10, bottom: 10, left: 10, right: 10, background: "#fff7b1" })
  .toBuffer();
const sun = await sharp(path.join(pub, "img/sun.webp")).resize({ width: 300 }).toBuffer();
await sharp({ create: { width: W, height: H, channels: 3, background: "#fbfbf7" } })
  .composite([
    ...tiles,
    { input: sun, left: W - 260, top: -60 },
    { input: logo, left: 40, top: 150 },
    { input: photo, left: 650, top: 140 },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(pub, "img/og.jpg"));
console.log("ok");
