# ABC Play & Learn — new website

New site for Niepubliczne Przedszkole Anglojęzyczne ABC Play & Learn (ul. Genewska 27, Warszawa).
It replaces the old WordPress site at abc.org.pl/site and keeps its look: notebook paper, the sun with
the menu, clouds, the ladybug and butterfly, the yellow/olive/orange cards and the Dimbo lettering.

Static site built with [Astro](https://astro.build) and plain CSS. No database, no plugins.

## Pages

| Polish | English | What |
| --- | --- | --- |
| `/` | `/en/` | Home: photos, three key facts, welcome, gallery teaser, latest news, invitation to visit |
| `/o-nas/` | `/en/about/` | About us |
| `/metoda-nauczania/` | `/en/teaching/` | Teaching method, programmes, afternoon clubs |
| `/zywienie/` | `/en/meals/` | Meals and the sample weekly menu |
| `/oplaty/` | `/en/fees/` | Fees and what the monthly fee includes |
| `/rozklad-dnia/` | `/en/daily-schedule/` | Daily schedule for ages 3–4 and 5–6 (`#dzieci-3-4`, `#dzieci-5-6` open a tab) |
| `/galeria/` | `/en/gallery/` | All 62 photos from the old gallery, filter by album, lightbox |
| `/aktualnosci/` | `/en/news/` | All 35 posts from the old blog (2018–2020), grouped by year |
| `/aktualnosci/<slug>/` | `/en/news/<slug>/` | One post: text, photos, video or audio |
| `/kontakt/` | `/en/contact/` | Address, phone, e-mail, hours, map (loads on click) |

The menu follows the old site's order. After the big header scrolls away, a slim yellow bar with the
menu and a call button sticks to the top of the screen.

## Work on it

Needs Node 22.12 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static files in dist/
npm run preview   # serve dist/
```

Where to change things:

- Phone, e-mail, address, hours, prices, schedule, menu, page addresses and all page texts (PL and EN): `src/data/site.ts`
- Styles: `src/styles/global.css` (colours and sizes at the top)
- Posts: `src/content/posts/*.md` (JSON front matter + HTML body). A new `.md` file there is a new post.
- Gallery: `src/data/gallery.json`, images in `public/media/galeria/`

## Before going live

The preview is hidden from search engines. When the client approves:

1. Set `NOINDEX = false` in `src/data/site.ts` (removes the `noindex` tag and opens `robots.txt`), and
   `CONCEPT = false` (removes the "concept by WebfixCX, not the official site" banner). Only after the
   client has agreed in writing to the use of their logo, texts and photos.
2. Point abc.org.pl at the Vercel project.
3. Old links keep working: `vercel.json` redirects `/site/...` pages and posts to their new addresses.

## Content import

`scripts/import-old-site.mjs` turned a full dump of the old site (WordPress REST API + files) into
`public/` images (WebP, 640 px and up to 1600 px), `src/content/posts/` and `src/data/gallery.json`.
It was a one-off; it is kept so the import can be repeated. `scripts/make-meta-images.mjs` builds the
favicon and the social preview image.

## Pictures from the old theme

The paper, sun, clouds, ladybug, butterfly, bird, tree and pond come from the old site's "kindergarten"
theme. The two drawings on the home and contact pages (`public/img/drawing-kids.webp`,
`drawing-family.webp`) are the pictures from the old home page slider; they shipped with the slider
plugin bundled in the theme, so check their licence before launch.

## Fonts

- **Dimbo PL** (`public/fonts/DimboPL.woff2`): the old site's Dimbo font by GrandChaos9000, licensed
  CC BY-SA 3.0, with the Polish letters ą ć ę ł ń ś ź ż (and capitals) added for this site by
  `scripts/build_dimbo_pl.py`. The modified font is shared under the same CC BY-SA 3.0 licence.
- **Outfit** (body text, via `@fontsource/outfit`): SIL Open Font License 1.1.
