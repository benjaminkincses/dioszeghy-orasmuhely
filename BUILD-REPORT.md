# Diószeghy órásműhely: sample site build report

Built 2026-12-02. Local build only, nothing published or sent.

## What was built

`site/index.html` (single file, all CSS and JS inline) plus local assets:

- `site/assets/watch.glb` (7.2 MB): the hero 3D watch, stored locally so the page never depends on an external model URL at runtime.
- `site/assets/door.jpg`: the shop door photo from Google Maps, used in the About section as the "blue door" landmark.

Design: dark ocean blue theme sampled from the shop door (deep royal blue `#0d4fd0` family on an abyss navy background), brass and gold accents from the door handle. Fraunces serif display type with Manrope body, both with Hungarian Latin Extended support. Mobile-first responsive, sticky mobile call bar, `prefers-reduced-motion` respected.

Sections, Hungarian primary with a working HU/EN toggle (full dictionary, 78 keys, both languages complete):

1. Hero: interactive 3D watch, business name, 4.6 star rating with 145 Google reviews, live open / lunch break / closed status pill computed from the real hours, call and directions buttons, floating glass chips, rotating gear decorations, mouse parallax.
2. Scrolling services marquee.
3. Services: watch repair and servicing, battery and strap replacement, antique clock repair, jewelry sales and repair. Four glass cards with custom SVG icons and hover glow.
4. About: the master watchmaker story built around the blue door photo, plus animated count-up stats (4.6 stars, 145 reviews).
5. Reviews: three short sample quotes, initials only (K. G., Sz. É., N. P.), no invented full names.
6. Opening hours: Mon to Fri 10:00-12:30 and 13:30-17:00, lunch break 12:30-13:30 as its own row, weekend closed, plus a note playing on the door's "Ebédelni mentem" sign and a second live status pill.
7. Contact: address (1036 Budapest, Lajos u. 43), big click-to-call number (+36 20 365 9433), Google Maps link button, and an embedded OpenStreetMap view of the exact coordinates with a dark blue CSS treatment.
8. Footer with the CC BY 4.0 credit for the 3D model.

Motion: IntersectionObserver section reveals with stagger, count-up stats, marquee, floating watch stage, spinning gears, scroll parallax on the door photo, smooth anchor scrolling.

## 3D route used: real GLB, verified

Route: Google `<model-viewer>` 3.5.0 (CDN script) rendering a real glTF watch model, with the "Midnight Gold" material variant selected to match the brass theme. Drag rotates it (camera-controls), it auto-rotates when idle, and the model's own second-hand animation plays (autoplay). Zoom is disabled so page scrolling is never hijacked.

Model: ChronographWatch from the Khronos Group glTF Sample Assets (Darmstadt Graphics Group GmbH, CC BY 4.0; credit line in the page footer).

Verification evidence:

- Source URL: https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/ChronographWatch/glTF-Binary/ChronographWatch.glb
- `curl` check: HTTP 200, 7,446,368 bytes downloaded, first 4 bytes are the `glTF` binary magic.
- Parsed locally: valid glTF 2.0, 13 meshes, 8 embedded images, 1 animation (`Anim_0`), 4 material variants (Surgical White, Midnight Gold, Commerce Green, Khronos Red).
- The verified file was copied into `site/assets/watch.glb` and served back over a local HTTP server during QA: index and GLB both returned HTTP 200.
- Viewer library check: https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js returned HTTP 200, 935,194 bytes, JavaScript content type.

No fallback was needed: the primary 3D route verified on the first candidate. A backup CC0 wristwatch GLB (https://cdn.3dassets.dev/assets/2635/v1/model.glb, also HTTP 200 with glTF magic) was verified but not used, the Khronos chronograph is far more premium.

## QA performed

- Tag balance checked programmatically (sections, articles, divs, spans, links all balanced).
- Inline JavaScript passed `node --check`.
- All 78 `data-i18n` keys confirmed present in both the Hungarian and English dictionaries.
- Em dash count in the file: 0. Hungarian accented characters verified present.
- Click-to-call (`tel:+36203659433`) and the Google Maps link (3 placements) confirmed in the markup.
- Business facts used exactly as briefed: name, Lajos u. 43, 1036 Budapest, +36 20 365 9433, Mon-Fri 10:00-12:30 / 13:30-17:00 with the 12:30-13:30 lunch break, 4.6 stars, 145 reviews.

## Known limitations

- A pixel-level screenshot check was not possible in this environment: the local Chromium build refuses headless startup outside the managed browser (Hatch WebGL domain policy), and generic agents have no live browser. Layout was verified statically instead. Worth one visual pass in a real browser before sending to Péter.
- The 3D viewer library loads from the jsDelivr CDN, so the published page needs internet for the viewer script and fonts, same as any standard static site. The model itself is local.
- Review quotes are short sample quotes with initials only, as briefed. If Péter supplies real review texts or workshop photos, both can be swapped in directly.
- The map embed is OpenStreetMap (no API key needed); the directions button goes to Google Maps as briefed.

## v2: council rebuild (2026-12-02)
Full log: COUNCIL-LOG.md in this folder. Raw council critiques: council-round1-raw.txt, council-round2-raw.txt, council-round3-raw.txt. Backups: index-v1-backup.html (v1), index-round0-backup.html (v2 base build before council rounds), both kept in the project folder, outside site/.

What v2 is:
- Hero rebuilt in raw Three.js 0.170.0 (replaces model-viewer): the verified ChronographWatch GLB standing on a dark disc with light pool and contact shadow, RoomEnvironment IBL, ACES tone mapping, PCFSoft shadows, GSAP intro dolly, slow cinematic pan that yields to the visitor, drag and arrow-key orbit, live second hand. The GLB loads lazily with byte-accurate progress over a dimmed door-photo poster.
- New centerpiece section "Egy karóra, rétegenként": a second instance of the same model with a 0-100 slider that explodes it into its real layers (glass, bezel, hands, dial, crown and pushers, case back, strap), with a measured, collision-resolved HU/EN label system and clickable Assembled / Taken apart endpoints.
- Showcase of the master's work (4 cards quoting real reviews), antique restoration spotlight with the storefront and door photos, all six real Google reviews verbatim in HU with faithful EN translations.
- Usefulness layer: live open/lunch/closed status computed in Europe/Budapest, a hero line with today's intervals and the full address, real Google Maps directions URLs, the rating row links to the Google place page, today's row highlighted in the hours table, sticky mobile call bar with safe-area offset.
- Metadata: canonical, Open Graph/Twitter cards and LocalBusiness JSON-LD with the verified facts. The canonical/OG slug is mintaoldalak/dioszeghy-orasmuhely/ per the BRIEF pattern; update the three URLs if publishing uses a different slug.

Council: 3 rounds, all critiques by Codex gpt-6.1-sol (codex exec, full-file reviews). Round 1: load behaviour, nav fit, hero composition, drag ownership, frame discipline, arrival info, exploded honesty. Round 2: phone header, reduced-motion correctness, label layout system, settled-state rendering, editorial differentiation, failure states, metadata. Round 3 (adversarial bug hunt) found and fixed three real bugs: GLTFLoader r170 name sanitization silently breaking the exploded view's part matching (claimed: fixed via userData.name — see v3), OrbitControls' inline touch-action:none trapping phone scroll (fixed to pan-y), and a settled exploded view going blank on resize (fixed), plus completed failure-state and language-switch wiring.

Verification (final): both scripts pass node --check; HU/EN dictionaries 127 keys each in exact parity; JSON-LD parses; 0 em dashes; tag balance clean; business facts exact; all CDN URLs HTTP 200; GLB part names confirmed against the file and the loader's naming rules.

Still owed: one visual pass in a real browser before the link goes to Péter (not possible from the build seat; VM headless Chromium is blocked by the Hatch WebGL domain policy). Péter's own workshop photos remain the one content upgrade waiting on him; the asset ask goes out with the sample link, and the showcase/spotlight slots are ready for them.

## v3: verification round (2026-12-02)

The v2 notes claimed the exploded view's part lookup had been fixed "via userData.name".
That fix did not work: three's GLTFLoader only exposes sanitised node names (`Glass Face`
becomes `Glass_Face`) and never writes `userData.name`, so nine of the ten driven nodes
were still not found and the anatomy view rendered a static watch. v3 fixes it at the
lookup itself (names are compared with all non-alphanumerics stripped) and hardens the
whole 3D path.

What changed:

- **Exploded view works.** All ten driven nodes resolve; the autoplay demo now separates
  glass, bezel, pushers, hands, dial, case back and strap, and the seven labels follow
  their anchors.
- **Framing retuned with measurements, not guesses.** Camera presets (whole, dial, strap,
  exploded) were solved against the model's real geometry over the idle-swing range at
  desktop and mobile aspect ratios, so the watch is centred and never leaves the frame.
  The idle swing was reduced from ±0.5 rad to ±0.3 rad for the same reason.
- **Robustness.** A null 2D canvas no longer kills the hero; model-load failures log a
  reason instead of failing silently; the overlay fades use the same state class
  everywhere; the hero's procedural glow is skipped when no 2D context exists.
- **Honest imagery.** The Google Street View phone screenshot (status bar, pin, "Add a
  photo") is gone from the map and the antique spotlight. In its place: a drawn map tile
  with the pin and address, and a bench photograph of a movement with tweezers. Structured
  data no longer claims card payment (unverified), and the CC BY credit now links the
  model and the licence.
- **Speed.** The 620 kB Three.js bundle is imported after first paint (modulepreload keeps
  the download parallel) instead of blocking the hero; the 1.5 MB model preload was
  removed so it no longer competes with the poster image; the 3D failure path shows the
  poster rather than an empty box.
- **Conversion and content.** Four-step process strip, finish showreel (steel ⇄ gold until
  a visitor chooses), only the two credible finishes in the swatches, localised rating
  chip, translated-review wording, robots.txt and sitemap.xml, refreshed README.
- **Bug fixes.** Stray `}` closing a media query (broke the rule after it), the mobile call
  bar covering footer content, statistics rendering "0" without JavaScript, a Dutch word
  ("eenvoudű") left in a Hungarian FAQ answer, and invalid JSON-LD (`"@graph:[`) that made
  the whole structured-data block unparseable.

Verification in v3:

- `npm run check` (new, `scripts/check.mjs`): markup balance, duplicate ids, CSS brace
  balance, every referenced asset on disk, 189 translated strings in HU/EN parity,
  JSON-LD parse, GLB magic/extensions/variant and part-name presence. All pass.
- Screenshot-free harness: the real `experience.js` bundle is executed inside jsdom
  with a WebGL2 surface and the model served from disk. Both scenes initialise with zero
  console errors, the hero canvas fades in, the exploded demo runs to 100 % with 7 labels
  visible, and the reduced-motion branch renders too.
- Geometry proof: vertex-splat renders of the retuned hero and exploded cameras were
  produced from the actual model to confirm pose and composition.
- Bilingual DOM test: language switch retitles the document, rewrites meta description,
  hours, FAQ, form labels and the review quotes, and returns to Hungarian cleanly.

Still owed (unchanged): a visual pass in a real browser, Péter's own workshop photos, and a
form endpoint so the quote request sends without opening a mail client.

## v4 — art direction pass

The page was rebuilt around a printed-plate idea instead of a dark showroom: paper
(`#f2ece0`), ink (`#191510`) and one blue accent, hairline rules, crop marks around
the 3D plates, Instrument Serif for display type and IBM Plex for reading text.
Everything is self-hosted; the page loads no third-party font, script or image at
runtime.

- **Hero.** The watch sits on a drawn plate with a soft contact shadow (PCF shadow
  material, no baked gradient), and the same frame is baked to
  `plate-render-1600.jpg/.webp` — used as the hero poster, the `og:image` and the
  `preload` target, so the social card and the first paint are the same picture.
- **Anatomy rebuilt as a parts plate.** The old "explode along the camera axis" turned
  into a diagonal heap. The parts now fan out in the dial plane along their own
  vectors (`{x,y,z}` per node) in front of a near-frontal camera, which reads as a
  technical exploded view at 100 % and as the assembled watch at 0 %. Two model quirks
  are handled: the transmissive glass would render as a white disc against bare paper,
  so in the diagram it becomes a 40 % pale sheet, and the backplate (modelled flat on
  its own axis) is slerped a quarter turn to face the viewer.
- **The diagram has a still.** `anatomy-render-1600|800` is the same fan-out captured
  from the scene, placed under the canvas: with WebGL or without it, the plate is
  never blank. The seven-part legend underneath is translated, so the labels survive
  a language switch even when the still is showing.
- **Layout fixes.** The mobile anatomy controls overflowed to 400 px on a 390 px
  viewport; they now wrap, the plate is 300 px tall on phones and the still is cropped
  to the middle 60 % so every part stays visible. The hero's call button carries the
  phone number on desktop and drops it on phones so the two buttons stay on one line.
- **Copy.** The redundant "the opening status refreshes in Budapest time" note is gone;
  the status line above the hours already says it.

Verification in v4: `npm run check` green (179 strings, 2 languages); the jsdom harness
runs the real 3D bundle with a WebGL surface (0 console errors, 24 478 draw calls,
7 labels, slider at 100 %); a bilingual DOM test covers language switch, quote mailto,
map injection, service pre-selection, menu state and JSON-LD; screenshots at 1440×1000
and 390×844 confirm no horizontal overflow (`scrollWidth` 390) and no page errors.

## v5 — the type and the grid do the work

The v4 page was in the right material but still wore one costume: twelve sections of
mono eyebrow, hairline, serif headline, bordered plate. v5 removes the costume and
gives the page a voice.

- **New type.** Fraunces (variable, optical-size axis, roman + italic) for display,
  Schibsted Grotesk for reading, DM Mono only for figures — 11 woff2 files, 327 kB,
  still self-hosted. Every uppercase, letter-spaced mono label is gone; labels are
  sentence-case grotesk at 13 px. The italic accent words are now real Fraunces
  italics in terracotta, not colour-swapped parentheses.
- **The masthead is the sign.** The sticky bar is painted the shop's deep blue
  (`#142C6D`) with paper lettering, quoting the "ÓRÁS" board above the door — so the
  blue is the first thing on screen, not a 13 px detail. The page below stays paper.
- **One accent, one rupture.** The accent is the shop's own paint: `#1D3A8F`,
  sampled from the blue door and the "ÓRÁS" sign rather than picked from a
  designer's palette (an interim terracotta version was dropped once the
  photographs settled the question). The reviews section flips to ink,
  full-bleed, white type, with the 4,6 set at 112 px. That is the only dark surface
  on the page, which is what makes it read as a decision.
- **Fewer boxes, fewer marks.** Crop marks, plate numbers, the ruler ticks, the
  section eyebrows, the bracketed view tabs, the boxed shop card and the bordered
  photo frames are all gone. The map keeps a hairline and nothing else.
- **Hero.** The headline is set at `clamp(54px, 12.4vw, 178px)` with -.048em
  tracking; the plate breaks the grid to the right edge of the viewport, so the
  section has one intentional asymmetric gesture instead of a centred column.
- **Anatomy re-staged.** The fan is 45 % wider and the camera 12 % closer, so the
  parts fill the plate instead of floating in it. The case back was invisible in
  every earlier version: it is modelled single-sided, so it only appeared once the
  material was made double-sided; the glass is a 50 % warm sheet, not a white disc.
  The still under the canvas was re-captured from the same camera, so fallback and
  live view agree. On a portrait stage the fan is squeezed horizontally and opened
  vertically by the same easing, so phones get the whole diagram instead of a
  cropped middle; the camera distance is solved from the canvas aspect rather than
  fixed, and a second still (`anatomy-render-m-700`) matches the phone framing.
  The camera also dollies: 13.4 units when the watch is assembled,
  18.2 when it is spread out, so the opening state is a portrait rather than a diagram
  seen from across the room; the glass fades from 5 % to 50 % opacity over the same
  curve, so the assembled dial stays legible.
- **Details.** Time ranges no longer wrap mid-range, the phone number drops out of
  the hero CTA on phones so both buttons stay on one line, photo captions lost their
  roman numerals, and the footer credits the typefaces that are actually used. On
  the phone pass: body type 16.5 px, a masthead that fits 360 px without pushing the
  page sideways, a 20 px wordmark, and the anatomy plate 360 px tall. The door
  photograph is credited to the shop, which is where it came from.

Verification in v5: `npm run check` green (179 strings, 2 languages); real-browser
passes at 1440×1000 and 390×844 with zero page errors and `scrollWidth` 390 on a
390 px viewport; the 3D scene initialises, explodes to 100 % and draws its seven
labels; jsdom test covers the language switch, quote mailto, map injection and
JSON-LD.
