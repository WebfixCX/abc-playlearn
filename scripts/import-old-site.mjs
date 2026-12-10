// One-off import of the old WordPress site (abc.org.pl/site) into this Astro project.
//
// Input: a dump made by import_old_site.py (json/, html/, files/) plus gallery.json.
// Output: optimised images in public/, posts in src/content/posts, gallery data in src/data.
//
// Usage: node scripts/import-old-site.mjs /path/to/abc-old-site
// The dump itself is not committed (125 MB of originals); the results are.

import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { execFileSync } from "node:child_process";

const DUMP = path.resolve(process.argv[2] ?? "../old-site/abc-old-site");
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

// Grab a frame 2 s in as the video's poster (needs ffmpeg on PATH; skipped without it).
async function videoPoster(file) {
  const png = file.replace(/\.mp4$/, "-frame.png");
  const out = file.replace(/\.mp4$/, "-poster.webp");
  try {
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-ss", "2", "-i", file, "-frames:v", "1", png]);
    await sharp(png).resize({ width: 640, height: 640, fit: "inside" }).webp({ quality: 76 }).toFile(out);
    await fs.rm(png);
    return "/media/av/" + path.basename(out);
  } catch {
    return undefined;
  }
}
const PUB = path.join(ROOT, "public");
const FILES = path.join(DUMP, "files");
const THEME = path.join(FILES, "site/wp-content/themes/kindergarten/images");

const SM = 640; // card / grid width
const LG = 1600; // lightbox long edge

const readJSON = async (p) => JSON.parse(await fs.readFile(p, "utf8"));
const mkdirp = (p) => fs.mkdir(p, { recursive: true });

const ENTITIES = { "&amp;": "&", "&#038;": "&", "&#8211;": "–", "&#8212;": "—", "&#8216;": "‘", "&#8217;": "’", "&#8220;": "“", "&#8221;": "”", "&#8230;": "…", "&nbsp;": " ", "&quot;": '"', "&#039;": "'", "&lt;": "<", "&gt;": ">" };
const decode = (s) => s.replace(/&[#\w]+;/g, (m) => ENTITIES[m] ?? m);
const stripTags = (s) => decode(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

const PL_MAP = { ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z" };
const slugify = (s) =>
  s.toLowerCase().replace(/[ąćęłńóśźż]/g, (c) => PL_MAP[c]).normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-");

const isPolish = (s) => /[ąćęłńśźżĄĆĘŁŃŚŹŻ]/.test(s) || /\b(oraz|przedszkol\w*|zajęcia|warsztaty|spotkanie|pokaz)\b/i.test(s);

function urlToLocal(url) {
  const clean = url.replace(/^https?:\/\/abc\.org\.pl\//, "").split("?")[0];
  return path.join(FILES, decodeURIComponent(clean));
}

/** Find the best local original for a WordPress image URL (thumbnails carry -150x150 etc.). */
function resolveOriginal(src, srcset = "") {
  const candidates = [src.replace(/-\d+x\d+(\.\w+)$/, "$1")];
  const set = srcset
    .split(",")
    .map((s) => s.trim().split(/\s+/))
    .filter((p) => p[0])
    .sort((a, b) => parseInt(b[1] || "0") - parseInt(a[1] || "0"));
  for (const [u] of set) candidates.push(u.replace(/-\d+x\d+(\.\w+)$/, "$1"), u);
  candidates.push(src);
  for (const c of candidates) {
    const p = urlToLocal(c);
    if (existsSync(p)) return p;
  }
  return null;
}

async function makeImage(input, outBase, { lgQuality = 80, smQuality = 74 } = {}) {
  await mkdirp(path.dirname(outBase));
  const img = sharp(input, { failOn: "none" }).rotate();
  const lg = await img
    .clone()
    .resize({ width: LG, height: LG, fit: "inside", withoutEnlargement: true })
    .webp({ quality: lgQuality })
    .toFile(outBase + "-lg.webp");
  const sm = await img
    .clone()
    .resize({ width: SM, withoutEnlargement: true })
    .webp({ quality: smQuality })
    .toFile(outBase + "-sm.webp");
  const pub = (p) => "/" + path.relative(PUB, p).split(path.sep).join("/");
  return { sm: pub(outBase + "-sm.webp"), lg: pub(outBase + "-lg.webp"), w: lg.width, h: lg.height, smw: sm.width };
}

async function pool(items, n, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (i < items.length) {
        const k = i++;
        out[k] = await fn(items[k], k);
      }
    }),
  );
  return out;
}

// ---------------------------------------------------------------- decorations
async function decor() {
  const out = path.join(PUB, "img");
  await mkdirp(out);
  const jobs = [
    ["bg-logo2x.png", "logo-cloud.webp", 92],
    ["sun2x.png", "sun.webp", 90],
    ["cloud2x.png", "cloud.webp", 90],
    ["butterfly2x.png", "butterfly.webp", 92],
    ["ladybug2x.png", "ladybug.webp", 92],
    ["slider2x.png", "bird-cloud.webp", 92],
    ["linedpaper2x.png", "paper.webp", 82],
  ];
  for (const [src, dst, q] of jobs) {
    await sharp(path.join(THEME, src)).webp({ quality: q, alphaQuality: 100 }).toFile(path.join(out, dst));
  }
  // the flower divider was drawn on white; turn the white into transparency so it sits on the paper
  {
    const { data, info } = await sharp(path.join(THEME, "flower2x.png")).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let i = 0; i < data.length; i += 4) {
      const a = Math.max(255 - data[i], 255 - data[i + 1], 255 - data[i + 2]);
      if (a === 0) { data[i + 3] = 0; continue; }
      for (let c = 0; c < 3; c++) data[i + c] = Math.round(255 - ((255 - data[i + c]) * 255) / a);
      data[i + 3] = a;
    }
    await sharp(data, { raw: info }).webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(out, "flower-divider.webp"));
  }
  // the old page background scene holds two separate pictures: a tree with a fence and a pond with a duck
  const scene = path.join(THEME, "wrapper2x.png");
  await sharp(scene).extract({ left: 1402, top: 946, width: 938, height: 1227 }).resize({ width: 640 }).webp({ quality: 88, alphaQuality: 100 }).toFile(path.join(out, "tree.webp"));
  await sharp(scene).extract({ left: 310, top: 2220, width: 1580, height: 369 }).resize({ width: 1100 }).webp({ quality: 88, alphaQuality: 100 }).toFile(path.join(out, "pond.webp"));
  // the two drawings that flipped in the old home page slider (cloud-shaped, bundled with the theme's slider plugin)
  const slider = path.join(FILES, "site/wp-content/plugins/cp-wowslider/design/images");
  await sharp(path.join(slider, "01.png")).webp({ quality: 88, alphaQuality: 100 }).toFile(path.join(out, "drawing-kids.webp"));
  await sharp(path.join(slider, "02.png")).webp({ quality: 88, alphaQuality: 100 }).toFile(path.join(out, "drawing-family.webp"));
  // logo alone (without the cloud) for the footer and the social preview
  await sharp(path.join(FILES, "site/wp-content/uploads/2018/07/logo.jpg")).toFile(path.join(out, "logo-small.png"));
  console.log("decor: done");
}

// ---------------------------------------------------------------- gallery
const fixCaption = (t) => t.replace(/Z magi.{1,3} na weso.{1,3}o/, "Z magią na wesoło").trim();

async function gallery() {
  const albums = await readJSON(path.join(DUMP, "gallery.json"));
  const names = { "Z życia przedszkola": { pl: "Z życia przedszkola", en: "Everyday life" }, Teatrzyki: { pl: "Teatrzyki", en: "Theatre" } };
  const result = [];
  for (const album of albums) {
    const items = await pool(album.items, 4, async (it) => {
      const base = path.join(PUB, "media/galeria", path.basename(it.local).replace(/\.\w+$/, "").slice(0, 40));
      const img = await makeImage(path.join(DUMP, it.local), base);
      return { ...img, title: fixCaption(it.title) };
    });
    result.push({ id: slugify(names[album.name]?.en ?? album.name), name: names[album.name] ?? { pl: album.name, en: album.name }, items });
  }
  await fs.writeFile(path.join(ROOT, "src/data/gallery.json"), JSON.stringify(result, null, 1) + "\n");
  console.log("gallery:", result.map((a) => `${a.id} ${a.items.length}`).join(", "));
}

// ---------------------------------------------------------------- posts
function cleanBody(html) {
  let h = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<div[^>]*class="wp-video"[\s\S]*?<\/video>\s*<\/div>/gi, "")
    .replace(/<video[\s\S]*?<\/video>/gi, "")
    .replace(/<audio[\s\S]*?<\/audio>/gi, "")
    .replace(/<img[^>]*>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<p[^>]*>/gi, "")
    .replace(/<\/div>/gi, "\n")
    .replace(/<div[^>]*>/gi, "")
    .replace(/<\/?span[^>]*>/gi, "")
    .replace(/<(\/?)b>/gi, "<$1strong>")
    .replace(/<(\/?)i>/gi, "<$1em>")
    .replace(/<(strong|em)[^>]*>/gi, "<$1>")
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, text) => {
      if (/\.doc$/i.test(href)) return `<a href="/media/menu.doc">${text}</a>`;
      if (/abc\.org\.pl/.test(href)) return text;
      return `<a href="${href}" rel="noopener">${text}</a>`;
    })
    .replace(/&nbsp;/g, " ")
    .replace(/&#(8211|8212|8216|8217|8220|8221|8230|038);/g, (m) => ENTITIES[m])
    .replace(/🙂🙂/g, "🙂");
  // drop the duplicated smiley that Facebook pasted as an <img> + text
  const paras = h
    .split(/\n\s*\n/)
    .map((p) =>
      p
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .join("<br>\n"),
    )
    .map((p) => p.replace(/^(<br>\s*)+|(<br>\s*)+$/g, "").trim())
    .filter((p) => p && !/^[.\s]*$/.test(stripTags(p)) );
  return paras.map((p) => `<p>${p}</p>`).join("\n\n");
}

async function posts() {
  const raw = await readJSON(path.join(DUMP, "json/posts.json"));
  const avDir = path.join(PUB, "media/av");
  await mkdirp(avDir);
  const redirects = [];
  const out = path.join(ROOT, "src/content/posts");
  await fs.rm(out, { recursive: true, force: true });
  await mkdirp(out);

  for (const p of raw) {
    const title = decode(p.title.rendered).trim();
    const slug = /^\d/.test(p.slug) ? slugify(title) : p.slug;
    if (slug !== p.slug) redirects.push([p.slug, slug]);
    const html = p.content.rendered;

    // images in reading order, deduplicated, skipping Facebook emoji
    const seen = new Set();
    const imgs = [];
    for (const m of html.matchAll(/<img[^>]*>/gi)) {
      const tag = m[0];
      const src = (tag.match(/src="([^"]+)"/) || [])[1] || "";
      if (!/abc\.org\.pl\/site\/wp-content\/uploads/.test(src)) continue;
      const srcset = (tag.match(/srcset="([^"]+)"/) || [])[1] || "";
      const local = resolveOriginal(src, srcset);
      if (!local || seen.has(local)) continue;
      seen.add(local);
      imgs.push(local);
    }
    const images = await pool(imgs, 4, (local, i) =>
      makeImage(local, path.join(PUB, "media/posts", slug, String(i + 1).padStart(2, "0"))),
    );

    const media = [];
    for (const m of html.matchAll(/src="([^"]+\.(mp4|mp3))(?:\?[^"]*)?"/gi)) {
      const local = urlToLocal(m[1]);
      if (!existsSync(local)) continue;
      const name = path.basename(local).toLowerCase();
      await fs.copyFile(local, path.join(avDir, name));
      const item = { type: m[2].toLowerCase() === "mp4" ? "video" : "audio", src: `/media/av/${name}` };
      if (item.type === "video") item.poster = await videoPoster(path.join(avDir, name));
      media.push(item);
    }

    const body = cleanBody(html);
    const text = stripTags(body);
    const lang = isPolish(text.length > 40 ? text : title + " " + text) ? "pl" : "en";
    const excerpt = text.length > 170 ? text.slice(0, 160).replace(/\s+\S*$/, "") + "…" : text;
    const fm = {
      title,
      date: p.date,
      lang,
      oldSlug: p.slug,
      excerpt,
      images,
      media,
    };
    await fs.writeFile(path.join(out, `${slug}.md`), `---\n${JSON.stringify(fm, null, 1)}\n---\n\n${body}\n`);
  }
  // renamed slugs need a matching redirect in vercel.json
  if (redirects.length) console.log("posts: renamed slugs (add to vercel.json):", JSON.stringify(redirects));
  console.log("posts:", raw.length);
}

async function misc() {
  const menu = path.join(FILES, "site/wp-content/uploads/2019/01/menu.doc");
  if (existsSync(menu)) await fs.copyFile(menu, path.join(PUB, "media/menu.doc"));
}

const step = process.argv[3];
if (!step || step === "decor") await decor();
if (!step || step === "gallery") await gallery();
if (!step || step === "posts") await posts();
if (!step || step === "misc") await misc();
