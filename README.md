# Diószeghy Órásműhely: sample website

A sample website built for Diószeghy Péter Órás, a watchmaker and jewelry shop
in Óbuda, Budapest (Lajos u. 43, 1036 Budapest). One page, Hungarian and
English, built around an interactive 3D watch.

Live preview of the current version:
https://benjaminkincses.github.io/mintaoldalak/dioszeghy-orasmuhely/

## Layout

- `site/index.html` is the whole website, a single self-contained page.
- `site/assets/` holds the photos and the 3D model the page loads
  (`watch.glb`, `storefront.jpg`, `door.jpg`).
- `BRIEF.md` is the project brief: verified shop facts, hours, services.
- `BUILD-REPORT.md` is the build record.
- `COUNCIL-LOG.md` plus the `council-*.txt` files are the design review
  rounds the page went through, including the adversarial bug hunt and the
  fix round.
- `assets/` is the source material: storefront and door photos, and
  `reviews-google.md` with the shop's real Google reviews (the page quotes
  them word for word).
- `index-v1-backup.html` and `index-round0-backup.html` are earlier versions
  of the page, kept for reference.

## Running it

Serve the `site/` folder with any static file server and open `index.html`,
for example `python3 -m http.server` inside `site/`. The page loads Three.js
and GSAP from CDN, so it needs an internet connection for those.

## Facts on the page

Everything factual comes from the shop's verified Google listing: address,
phone +36 20 365 9433, opening hours Mon-Fri 10:00-12:30 and 13:30-17:00
(lunch break 12:30-13:30), and the six quoted reviews. Do not invent services,
prices, or inventory.

## Credits

The 3D watch model is the ChronographWatch sample asset from the Khronos
Group glTF sample assets, CC BY 4.0. The page credits it in the footer.
