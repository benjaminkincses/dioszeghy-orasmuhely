# Diószeghy Péter Órás — sample website

A one-page website built for **Diószeghy Péter Órás**, a real watchmaker's and
jeweller's shop in Óbuda, Budapest (1036 Budapest, Lajos u. 43.). The page is in
Hungarian and English, built around an interactive 3D chronograph, and it is
written to do one job: turn a visitor into a phone call, a visit, or a quote
request.

Live: https://benjaminkincses.github.io/dioszeghy-orasmuhely/ — published from `main` by `.github/workflows/pages.yml` (`npm run verify` gates every deploy).

## What is on the page

| Section | Purpose |
| --- | --- |
| Hero | 3D watch with two finishes and three camera presets, Google rating, live open/closed status |
| Services | Four service cards, each pre-selecting the matching quote form option |
| Process | Four steps from drop-off to collection, so nothing is a surprise |
| Anatomy | Exploded 3D view with labels, slider and a guided play-through |
| Details | Macro band on the movement and the dial |
| Our work | Four kinds of work, each paired with a real Google review |
| About | The blue door, the master, and the headline numbers |
| Spotlight | Antique clock restoration, with a review and a call button |
| Reviews | Six verbatim Google reviews, 4.6 stars, 145 ratings |
| Quote | Service picker that composes an email to the shop (no backend, nothing stored) |
| Hours / FAQ / Contact | Opening hours with today highlighted, six FAQs, click-to-load map |

## Layout

- `site/index.html` — the whole page: markup and structured data.
- `site/assets/css/site.css` — the design system (paper/ink, hairlines, type scale).
- `site/assets/fonts/` — 11 self-hosted woff2 files: Fraunces (variable, opsz axis,
  roman + italic), Schibsted Grotesk (400/500/600) and DM Mono (figures), Latin and
  Latin-ext, 327 kB. No font CDN at runtime.
- `site/assets/js/ui.js` — built bundle of `src/ui.js` (language, hours, form,
  reveals, map).
- `site/assets/js/experience.js` — built bundle of `src/experience.js` (Three.js
  scene, bundled locally; the page needs no CDN).
- `site/assets/watch.glb` — Khronos *Chronograph Watch* sample, meshopt
  compressed, four material variants (1.5 MB).
- `site/assets/img/` — responsive JPG/WebP pairs for every photograph, plus the two
  rendered plates: `plate-render-1600|800` (hero, also the social card) and
  `anatomy-render-1600|800` (the exploded diagram used as the 3D fallback).
- `src/` — the unbundled sources. Edit these, then run the build.
- `scripts/check.mjs` — static pre-flight checks (`npm run check`).
- `BRIEF.md` — the verified facts about the shop.
- `assets/` — source material (shop photos, `reviews-google.md`).

## Type and colour

Display: **Fraunces** — a variable serif with an optical-size axis, so the 178 px
headline and the 24 px review questions are drawn differently rather than scaled.
Text: **Schibsted Grotesk**. Figures: **DM Mono**, used only for times and plate
numbers. Palette: paper `#F5F0E7`, ink `#14110D`, and one blue `#1D3A8F` taken from the
shop's own paint (the masthead is painted `#142C6D`, the sign board) — the door and the "ÓRÁS" sign are that blue, so the accent is
the shop, not a designer's default. There is a single tonal rupture on the page:
the reviews print white-on-ink, edge to edge.

## Imagery

The hero and the anatomy diagram are light-on-paper renders of the same GLB, captured
from the running scene (reduced motion, overlays hidden), then cut to 1600/800 px
JPG + WebP. Both stills sit *under* the live canvas: the 3D layer simply draws over
them, so a slow GPU, a data-saver browser or a blocked script still shows the watch
instead of an empty plate.

## Commands

```bash
npm install          # three + esbuild
npm run build        # src/*.js -> site/assets/js/*.js
npm run check        # markup, assets, translations, JSON-LD, GLB sanity
npm run verify       # build + check
npm run serve        # http://localhost:8080 serving site/
```

There is no framework and no tracker. The page is static files; any static host
works (GitHub Pages, Netlify, a folder on shared hosting).

## Editing rules that keep it honest

Everything factual on the page comes from the shop's public Google listing:
address, phone **+36 20 365 9433**, hours Mon–Fri 10:00–12:30 and 13:30–17:00
(lunch 12:30–13:30), the 4.6 star / 145 rating summary, and the six reviews,
which are quoted word for word. Do not invent prices, stock, guarantees or
payment methods. The 3D view, the macro photographs and the bench photograph
are illustrations, and the footer says so.

## Before this goes live for the owner

1. Replace the illustrative macro/bench photographs with photos of the actual
   workshop, the counter and the owner (the single biggest trust gain).
2. Point the quote form at a real endpoint (Formspree, Netlify Forms, or the
   host's PHP mailer) so it sends without opening the visitor's mail client.
3. Confirm the opening hours and the phone number once more with the shop.
4. Add a real Privacy Policy line if a form endpoint starts storing submissions.

## Credits

- 3D model: *Chronograph Watch*, © Darmstadt Graphics Group GmbH, licensed
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), from the
  [Khronos glTF sample assets](https://github.com/KhronosGroup/glTF-Sample-Assets).
- Type: Fraunces and Manrope via Google Fonts.
- Reviews: public Google reviews of the shop, quoted verbatim.

## For a reviewer

- **Live:** https://benjaminkincses.github.io/dioszeghy-orasmuhely/
- **Source of truth:** `site/` is what ships; it is built from `src/` by `npm run build` (esbuild). Fonts, images and the GLB are committed, so the published copy needs no network.
- **Gates:** `npm run check` — tag balance, brace balance, i18n parity, contrast on the accent pair, no em dashes, every referenced asset present, budget on the font payload. `npm run verify` = build + check, and it runs on every push.
- **Local:** `npm install && npm run build && npm run serve` → http://localhost:8080 (`scripts/serve.py` sends `no-store`, so the preview never lies).
- **Where to look:** the anatomy diagram at 100 % (drag the slider), the mobile view at 360 px, keyboard-only tabbing through the masthead and the quote form, and the `prefers-reduced-motion` path (the 3D is replaced by a still).
