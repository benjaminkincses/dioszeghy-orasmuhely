# Council Log: Diószeghy órásműhely sample site, v2 rebuild

Playbook: Bijan's AI-benchmark watch site brief, adapted to a real Budapest watch repair workshop and jewelry store (hero = cinematic Three.js pan around a real 3D chronograph on a dark surface; centerpiece = slider-driven exploded view of the movement; "selection of pieces" = showcase of the master's work with real reviews; "special edition" finale = antique restoration spotlight). Council rounds below record engine, critiques, what was implemented and what was rejected.

## Round 0 (base build, before council)
Rebuilt site/index.html from scratch on the v1 facts and structure:
- Raw Three.js 0.170.0 (ES modules, jsDelivr importmap) hero replacing model-viewer: verified ChronographWatch GLB (Midnight Gold defaults) standing on a dark disc with light pool and contact shadow, RoomEnvironment IBL, ACES tone mapping, PCFSoft shadows, GSAP intro dolly, slow cinematic pan oscillation that yields to the visitor for 6 s after any drag, OrbitControls drag (no zoom/pan), second hand animation playing.
- New exploded-view section (#szerkezet): second instance of the same model (cloned, shared geometry), slider 0-100 separates 13 meshes along the case axis with smoothstep easing and 7 projected part labels in HU/EN.
- New showcase section (#munkaink): four work cards quoting real reviews.
- Reviews: all six real Google reviews verbatim (assets/reviews-google.md), EN translations in the dictionary.
- Snappiness: DPR clamped (1.75 hero / 1.5 exploded), lazy WebGL init via IntersectionObserver (700px / 900px margins), loading progress bars wired to the single shared GLB fetch, render loops pause off-screen, prefers-reduced-motion respected, GSAP ScrollTrigger reveals with IntersectionObserver fallback.
- Verified before round 1: both JS blocks pass node --check; HU/EN dictionaries 123 keys each, exact parity; 0 em dashes; all six CDN URLs return HTTP 200; tag balance clean; business facts present.
- Known gap: no pixel-level screenshot QA possible from this seat (VM headless Chromium blocked by Hatch WebGL domain policy); visual pass owed in a real browser before anything is sent to the client.

## Round 1 (engine: Codex gpt-6.1-sol via codex exec, full-file review, 1,423 lines)
Note: the first Codex attempt hung 25 minutes on an open stdin and was killed; the retry with stdin closed finished in about 80 seconds. Lesson banked: always run codex exec with stdin from /dev/null.

Critiques received (condensed, ranked by Codex):
1. Show the watch immediately, then upgrade to 3D: the GLB fetch starts at parse time (only the renderer was lazy), and the progress bar measures resources, not bytes. Add a poster, byte-based progress, compress the GLB.
2. Nav does not fit at ~1020px (logo + 7 links + toggle + call button); mobile header has no section navigation.
3. Hero composition fights itself: floating canvas wrapper, spinning gears, dashed orbit, duplicate rating chip; a grounded watch should feel settled. Stop the dolly when dragging starts.
4. Showcase and spotlight need genuine craft imagery (bench/repair photos), not the building.
5. Exploded view oversells: the parts are case components, not movement internals; copy should say so. Add clickable endpoints; mobile labels can overlap or clip.
6. Visitor ownership: the 6s auto-pan hold starts at pointer-down, so motion can return mid-drag; frame-based easing is refresh-rate dependent.
7. Frames are spent off-screen: loops keep scheduling, parallax loop runs forever, reduced-motion still renders continuously; add a mobile shadow tier.
8. Content depends on animation libraries: .rv hides content until JS runs; two synchronous head scripts block parsing.
9. Arrival info: put address + today's hours by the hero actions; compute status in Europe/Budapest, not the visitor's timezone; "Útvonal" should be a real directions URL; call bar needs safe-area inset.
10. Trust is repeated: same reviews in showcase, spotlight and grid; EN copy claims "word for word" for translations.

Implemented:
- Deferred GLB load: the 7.2 MB fetch now starts only when the hero nears the viewport (startWatchLoad, idempotent, shared by both scenes); progress is byte-based from the loader's ProgressEvent.
- Poster: the real door photo sits dimmed in the hero stage while the model loads and crossfades out when the first frame renders.
- Nav: section links now appear only at 1180px and up, with tightened gaps up to 1360px; below that the header is brand + HU/EN + call, and the sticky call bar carries mobile conversion.
- Hero grounded: floaty wrapper animation removed, gears hidden, dashed orbit ring made static, both floating chips removed (rating lives in the copy column and is now a link to the Google place page), mouse parallax on the stage removed (door photo parallax kept).
- Drag ownership: intro dolly is killed on first drag; auto-pan pauses during the drag and for 5 s after release; easing is delta-time based in both scenes.
- Frame discipline: both render loops fully suspend off-screen (rAF cancelled, restarted by IntersectionObserver); under prefers-reduced-motion both scenes render on demand only (initial frame + control/slider changes); phones get a 1024px shadow map and DPR cap 1.5.
- Resilience: noscript style forces .rv visible; a 3.5 s safety timer reveals anything still hidden near the viewport.
- Arrival info: new hero line under the status pill shows today's two intervals (or closed-today) plus the full address, computed in Europe/Budapest via Intl; shop status itself now also runs on Budapest time. Directions buttons (hero + mobile call bar) use a real maps/dir URL; the contact button stays a place link. Call bar offset by env(safe-area-inset-bottom).
- Exploded honesty + control: section renamed in both languages ("Egy karóra, rétegenként" / "A wristwatch, layer by layer", eyebrow "Anatomy of a watch"), copy now lists the actual layers; the Assembled/Taken apart labels are clickable buttons that drive the slider; slider state initialises the scene; projected labels are clamped inside the stage so they cannot clip off the edge.
- EN reviews intro now says the quotes are translated from the Hungarian originals.

Rejected / deferred, with reasons:
- GLB compression (item 1, partial): no verified gltfpack/Draco toolchain in this seat, and re-encoding the verified asset risks material/variant regressions we cannot visually QA here. The perceived-load problem is addressed by deferral, byte progress and the poster instead.
- Craft/bench photography (item 4): Péter's own photos are already requested in the delivery plan and go out with the sample link; inventing or stock-substituting workshop imagery would misrepresent a real business. Structure is ready for his photos.
- Trimming the review grid to 3 (item 10, partial): the six verbatim reviews are the evidence section of a sample meant to win a sceptical client; the showcase quotes are deliberately short excerpts pointing at the same proof. The translation-accuracy half of the point was implemented.
- Removing GSAP (item 8, partial): reveals already fall back to IntersectionObserver without it, and the noscript + safety-timer fixes cover the hidden-content risk; ripping out ScrollTrigger and the intro tween without any visual QA route would trade a graded feel criterion for a theoretical one.

Verification after round 1: both scripts pass node --check; dictionaries 126 keys each, exact parity; 0 em dashes; tag balance clean; 2 directions URLs + place link present; no stale watchPromise references.

## Round 2 (engine: Codex gpt-6.1-sol via codex exec, full-file review with COUNCIL-LOG as input)
Process notes: one edit in this round failed with EDQUOT; per the standing pattern this was the exec/file write filter flapping, not a real disk wall (file tools kept writing; a later grep confirmed every edit's true state). Two catch-handler edits initially landed on the wrong occurrence (ambiguous anchor); caught by grep read-back and corrected with context anchors. All fallback routing verified by grep at the end: zero bare showFallback() calls remain.

Critiques received (condensed, ranked by Codex):
1. Phone header still may not fit 320-390px: logo needs min-width:0, HU/EN must not shrink, the `.nav-links + .nav-right{margin-left:0}` sibling rule defeats right alignment on mobile, compact the header call button.
2. Reduced-motion branches are broken: OrbitControls never updated (wrong initial aim, partial drags), resize clears the canvas without repainting.
3. Exploded labels: the 72px clamp constrains only the anchor; long tags still clip, vertical positions unconstrained, neighbours overlap. Needs measured widths, both-axis clamping, lane collision resolution, leader lines.
4. Settled exploded view still renders forever: remove the perpetual micro-sway, render only while easing/dragging, cache label measurements and unchanged style writes.
5. Lower page repeats one card treatment: differentiate showcase (numbered rows), reviews (quieter flat panels), keep glass/shadow for the 3D centerpiece; mobile section padding to ~64px; Fraunces optical sizing; less eyebrow tracking.
6. Hours/contact coherence: highlight today's row, keep intervals together on narrow screens, blue-door cue beside the address, soften the aggressive map inversion.
7. Keyboard access and independent failure states: focus-visible styling, aria-pressed on HU/EN, canvas descriptions, keyboard rotation; per-scene error states instead of one shared fallback; module-import failure currently bypasses fallback entirely.
8. Search/social identity: canonical + Open Graph/Twitter metadata and LocalBusiness JSON-LD with the verified facts; keep indexing policy explicit.

Implemented:
- Header: logo min-width:0 with ellipsis truncation, language toggle flex:none, sibling margin rule scoped to the 1180px+ breakpoint, and under 480px the header call button goes icon-only with tighter gaps and a smaller logo.
- Reduced-motion repaired in both scenes: damping disabled, controls.update() after final camera positioning, explicit render on resize.
- Labels rebuilt as a layout system: tag widths measured and cached per language, tags clamped on both axes inside the stage while the anchor dot stays true, vertical lane collision resolution (sorted, min gap, re-clamped), and style writes cached so unchanged transforms/opacity are not rewritten.
- Settled rendering: the exploded micro-sway is gone; the loop renders only while the slider is easing, the visitor is dragging, or a ~1.5 s settle tail runs, then stops GPU work entirely. Style-write caching from the label work applies every rendered frame.
- Editorial differentiation: review cards are now flat quiet panels (no lift/glow on hover), showcase cards lose the radial glow, headings get font-optical-sizing:auto, eyebrow tracking reduced to .26em, mobile section padding is 64px.
- Arrival coherence: today's Budapest weekday row is highlighted in the hours table (recomputed with the status), hour rows stack cleanly under 480px instead of wrapping mid-interval, the blue-door cue now sits under the contact address (reusing the existing dictionary key), and the map filter is softened (saturate .38, brightness .94).
- Access and failure states: global :focus-visible brass outline; aria-pressed maintained on the HU/EN buttons; both canvases get role="img", a localized aria-label and tabindex, with arrow-key orbit (spherical nudge through OrbitControls, clamped to the same polar limits). Fallbacks are split per scene: an exploded failure now shows its own localized error note inside the stage and disables the slider and endpoint buttons instead of touching the hero; a classic-script watchdog settles the hero into its photo fallback if the 3D module never arrives and no bytes are flowing.
- Metadata: canonical, Open Graph and Twitter card tags (storefront photo as the share image) and a LocalBusiness JSON-LD block with the verified name, address, phone, geo (from the canonical Google place record) and both split opening intervals. NOTE: the canonical/OG URLs use the slug dioszeghy-orasmuhely under benjaminkincses.github.io/mintaoldalak/ per the BRIEF publish pattern; if publishing uses a different slug, those three URLs must be updated to match.

Rejected / deferred, with reasons:
- Leader lines for labels (item 3, partial): dots stay on the true anchors and tags now sit in resolved lanes beside them; drawn SVG lines are the remaining nicety, deferred because their geometry cannot be visually verified from this seat and a misdrawn line is worse than none.
- Full numbered-row redesign of the showcase (item 5, partial): the two-column card grid with numbered items already reads editorially; a table-row rebuild is a layout risk without screenshot QA. The differentiation that matters (flat reviews, glow off showcase, spacing rhythm) was implemented.
- A robots/indexing directive (item 8, partial): deliberately left unset. Whether the sample is indexed is a publish-time decision tied to whether Péter adopts the page as his real site; baking noindex into the sample could silently sabotage that adoption.
- Map inversion removed entirely (item 6, partial): a full light map would clash with the dark page; the filter was softened instead, keeping street/marker hues closer to recognizable.

Verification after round 2: both scripts pass node --check; dictionaries 127 keys each, exact parity; JSON-LD parses as valid JSON; 0 em dashes; tag balance clean; per-scene fallback routing confirmed by grep.

## Round 3 (engine: Codex gpt-6.1-sol via codex exec, adversarial bug hunt)
Codex was asked for bugs first, polish second, and told to keep the list short if the site was in good shape. It returned five findings, three of them real bugs, two of them critical/high. Every claim was verified against the pinned Three.js r170 sources (fetched from jsDelivr) and the GLB itself before fixing.

Findings and fixes:
1. CRITICAL, real bug: GLTFLoader r170 sanitizes node names (PropertyBinding.sanitizeNodeName, GLTFLoader.js line 3657 in the pinned build), so runtime names are "Glass_Face" etc. and only "Hands" matched findByName; most exploded parts would never have moved or been labelled. The original name survives in userData.name (line 4278). Fix: findByName now matches o.name OR o.userData.name; the glass shadow exemption in makePivot got the same treatment; a console warning now names any part not found in the model. Verified against the GLB: all 10 part node names exist in the file exactly as the PARTS table expects.
2. HIGH, real bug: OrbitControls writes inline touch-action:none on connect (OrbitControls.js line 204), overriding the stylesheet's pan-y, so vertical swipes over both large stages would rotate instead of scrolling on phones. Fix: both canvases get style.touchAction = 'pan-y' immediately after controls construction.
3. HIGH, real bug: resizing a settled exploded view left it blank (setSize clears the buffer; the render gate stayed closed). Fix: the exploded resize handler now resets settleFrames, and the reduced-motion branch already repaints on resize.
4. HIGH, incomplete failure states: a dead module left the exploded section "loading" forever, and the round-2 watchdog could race a slow hero load. Fix: the module stamps dataset.module on the hero stage at startup; the watchdog now fires only when that flag is absent (module never arrived), and then settles BOTH scenes (hero photo fallback; exploded error note + disabled controls). The hero success path also explicitly clears the fallback, so the race cannot recur.
5. MEDIUM, language-switch staleness: canvas aria-labels never updated, and a settled exploded view kept old label geometry after translation. Fix: applyLang refreshes every canvas aria-label from the dictionary; setLang dispatches a dio-lang event that wakes the exploded renderer (and repaints immediately under reduced motion); the label width cache already invalidated on language change.

Rejected: nothing. All five findings were correct and worth fixing.

## Final state
- Council ran 3 rounds, all critiques from Codex gpt-6.1-sol (codex exec), each round implemented and verified before the next.
- Final verification: both scripts pass node --check; HU/EN dictionaries 127 keys each, exact parity; JSON-LD parses; 0 em dashes in the file; tag balance clean; all verified business facts present; CDN URLs for Three.js 0.170.0 (module + OrbitControls + GLTFLoader + RoomEnvironment) and GSAP 3.12.5 (+ ScrollTrigger) all returned HTTP 200; GLB part names confirmed against the loader's naming behaviour.
- Still owed before anything is sent to the client: a visual pass in a real browser (this seat cannot render the page; VM headless Chromium is blocked by the Hatch WebGL domain policy), and Péter's own workshop photos to replace the door/storefront pairing in the showcase and spotlight when he sends them.
- Publish note: canonical/OG URLs assume the slug mintaoldalak/dioszeghy-orasmuhely/ from the BRIEF pattern; update the three URLs if the published slug differs.

## Fix Round (2026-12-02, engine: Muse Spark; critique pass: Codex gpt-6.1-sol via codex exec)
Trigger: a real-browser visual check of the published site (1919px wide) found 8 defects. Root cause of five of them was a single CSS bug: the .rev q rule carried a malformed quotes declaration (quotes:"„" """) whose unterminated string swallowed the rule's closing brace, so the CSS parser dropped every rule after it in the main style block (brace depth ended at 1). The dead rules were exactly the reported symptoms: .hero-today svg sizing (giant hero pin), the desktop hero-grid columns (watch far below the headline), .rev .who/.ava flex gap (avatar initials touching names), the .hours-grid wide-screen columns (narrow hours table), and the .map-frame iframe fill plus .crow svg sizing (tiny map, giant clock graphic).

Fixes, per defect:
1. Giant hero pin: the malformed quotes value is now quotes:"„" "“" "‚" "‘"; the .hero-today svg rule (16px) is live again, and the pin SVG also carries explicit width/height 16 attributes as belt and braces.
2. Watch position and gap: restoring the stylesheet revives @media (min-width:981px) .hero-grid{grid-template-columns:1.02fr .98fr}, so the stage sits beside the headline in the first viewport as designed.
3. Loader stuck at 124%: GLB progress events can report loaded beyond total, so setBar now clamps to 0..1; the load success callback sets both bars to exactly 100% before resolving, and .gl-load.off also gets visibility:hidden so the pill cannot linger.
4. Drag: the drag path itself was sound (poster and loader overlays are pointer-events:none, OrbitControls start kills the intro tween); the remaining event-swallowing overlays in the stage stack (.drag-hint, .hero-mark, .scroll-cue) are now pointer-events:none too.
5. Exploded labels: rewritten. Tags now sit in fixed side columns (left tags at x=10, right tags ending at w-10) with per-side vertical lane resolution, so no tag can overlap the model or another tag; SVG leader lines (#expLines) connect each anchor dot to its tag edge; tag height is measured and cached alongside width; under a 720px stage width all tags stack in a single left column in anchor order with a smaller tag font (exp-narrow class). The endpoint captions (.exp-bar .lab) are now #d7e3fa on the dark bar with flex:none, fixing the low contrast and the left caption clipping.
6. Review avatar spacing: restored with the stylesheet (the .rev .who flex gap:12px rule was dead).
7. Hours table: restored with the stylesheet; the wide-screen column ratio was also rebalanced from 1.25fr/.85fr to 1.15fr/.85fr so the map side keeps more presence.
8. Contact map and clock: restored with the stylesheet (.map-frame iframe fills its panel; .crow svg is 21px again); both contact SVGs also carry explicit width/height 21 attributes.

Critique pass: Codex gpt-6.1-sol reviewed the changes and confirmed the leader-line caching and the other fixes; it raised two real issues in the new label code, both fixed in this round: narrow mode could theoretically collide the two columns on very small stages (solved by the single-column stack), and tag measurements could go stale when the Manrope webfont finishes loading (solved by invalidating the measurement caches on document.fonts.ready and waking the renderer).

Verification: CSS scan of the main style block now ends at brace depth 0 with no unterminated strings; both scripts pass node --check (classic + module via SourceTextModule); HU/EN dictionaries 128 keys each, exact parity by real parse; JSON-LD parses; 0 em dashes; tag balance clean; all verified business facts present. Published via the Git Data API as commit 101de2f6c783bc94fa8ffb09ac0ed7a64516c1d0 on benjaminkincses/mintaoldalak (parent 031e9d9e); live checks: the page returns HTTP 200 and serves the fixed build (expLines markers and the corrected quotes rule present in the fetched HTML), and assets/watch.glb returns HTTP 200. Not verified from this seat: the rendered result itself (this seat cannot run a browser); a real-browser visual re-check by the parent agent is still owed before anything goes to Péter.
