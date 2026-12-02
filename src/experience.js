/* Diószeghy Órásműhely — 3D experience (Three.js r170, bundled locally).
   Hero: a chronograph photographed on warm paper, material variants, three views.
   Anatomy: interactive exploded view with numbered labels and guided playback.
   Both stages are transparent: the paper and its hairlines are CSS. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const smallScreen = () => matchMedia('(max-width: 760px)').matches;
const heroStage = document.getElementById('heroStage');
const expStage = document.getElementById('expStage');
if (heroStage) heroStage.dataset.module = '1';

const clamp = THREE.MathUtils.clamp;
const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = t => 1 - Math.pow(1 - t, 3);

/* ------------------------------ shared model ------------------------------ */
let watchPromise = null;
let variantLib = null;
let variantNames = [];

function setBar(barId, pctId, p) {
  const pc = clamp(p, 0, 1);
  const bar = document.getElementById(barId);
  const pct = document.getElementById(pctId);
  if (bar) bar.style.width = (pc * 100).toFixed(0) + '%';
  if (pct) pct.textContent = (pc * 100).toFixed(0) + '%';
}

function setVariantMeta(gltf) {
  const names = [];
  const rootExt = gltf.userData && gltf.userData.gltfExtensions && gltf.userData.gltfExtensions.KHR_materials_variants;
  if (rootExt && rootExt.variants) rootExt.variants.forEach(v => names.push(v.name));
  variantNames = names;
  gltf.scene.traverse(o => {
    if (!o.isMesh) return;
    const ext = o.userData && o.userData.gltfExtensions && o.userData.gltfExtensions.KHR_materials_variants;
    if (!ext || !ext.mappings) return;
    const map = {};
    ext.mappings.forEach(m => (m.variants || []).forEach(v => { map[v] = m.material; }));
    o.userData.variantMap = map;
  });
}

async function buildVariantLibrary(gltf) {
  const indices = new Set();
  gltf.scene.traverse(o => {
    const map = o.userData && o.userData.variantMap;
    if (map) Object.keys(map).forEach(k => indices.add(map[k]));
  });
  const lib = {};
  await Promise.all([...indices].map(async i => {
    try { lib[i] = await gltf.parser.getDependency('material', i); } catch (e) { /* keep default */ }
  }));
  return lib;
}

function applyVariant(root, index) {
  if (!variantLib) return;
  root.traverse(o => {
    if (!o.isMesh) return;
    const map = o.userData && o.userData.variantMap;
    if (!map) return;
    const materialIndex = map[index];
    if (materialIndex != null && variantLib[materialIndex]) o.material = variantLib[materialIndex];
  });
}

function startWatchLoad() {
  if (watchPromise) return watchPromise;
  if (heroStage) heroStage.dataset.loading = '1';
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  watchPromise = new Promise((resolve, reject) => {
    loader.load('assets/watch.glb', gltf => {
      setBar('heroBar', 'heroPct', 1);
      setBar('expBar', 'expPct', 1);
      setVariantMeta(gltf);
      buildVariantLibrary(gltf).then(lib => { variantLib = lib; resolve(gltf); }, reject);
    }, ev => {
      if (ev && ev.total) {
        const p = ev.loaded / ev.total;
        setBar('heroBar', 'heroPct', p);
        setBar('expBar', 'expPct', p);
      }
    }, reject);
  });
  return watchPromise;
}

/* -------------------------------- helpers -------------------------------- */
function show(id, on) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('on', !!on);
  el.classList.toggle('off', !on);
}
function showHeroFallback() {
  show('heroFallback', true);
  show('heroLoad', false);
  show('heroPoster', false);
}
function showExpFallback() {
  show('expLoad', false);
  const note = document.getElementById('expError');
  if (note) note.style.display = 'grid';
  const r = document.getElementById('expRange');
  if (r) r.disabled = true;
  ['labAssembled', 'labExploded', 'expPlay'].forEach(id => {
    const b = document.getElementById(id);
    if (b) b.disabled = true;
  });
}
function makePivot(watchScene) {
  const pivot = new THREE.Group();
  const inner = new THREE.Group();
  inner.add(watchScene);
  inner.position.set(-0.046, 0.099, -0.609);
  pivot.add(inner);
  watchScene.traverse(o => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = false;
      if (nameKey(o.name).startsWith('glassface')) o.castShadow = false;
    }
  });
  return pivot;
}
/* three sanitises glTF node names ("Glass Face" -> "Glass_Face"), so match loosely. */
const nameKey = value => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
function findByName(root, name) {
  const target = nameKey(name);
  let hit = null;
  root.traverse(o => {
    if (hit) return;
    if (nameKey(o.name) === target || nameKey(o.userData && o.userData.name) === target) hit = o;
  });
  return hit;
}
function makeEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  return envTex;
}
function baseRenderer(host, dprCap) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
    stencil: false
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, dprCap));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.tabIndex = 0;
  renderer.domElement.style.touchAction = 'pan-y';
  return renderer;
}
function sizeTo(renderer, camera, host) {
  const w = host.clientWidth || 1, h = host.clientHeight || 1;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
function addKeyboardOrbit(camera, controls, canvas, onNudge) {
  canvas.addEventListener('keydown', e => {
    const step = 0.14;
    const off = camera.position.clone().sub(controls.target);
    const sph = new THREE.Spherical().setFromVector3(off);
    if (e.key === 'ArrowLeft') sph.theta -= step;
    else if (e.key === 'ArrowRight') sph.theta += step;
    else if (e.key === 'ArrowUp') sph.phi -= step;
    else if (e.key === 'ArrowDown') sph.phi += step;
    else return;
    e.preventDefault();
    sph.phi = clamp(sph.phi, controls.minPolarAngle, controls.maxPolarAngle);
    camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(sph));
    controls.update();
    if (onNudge) onNudge();
  });
}
/* --------------------------------- hero ---------------------------------- */
let heroStarted = false;
let currentVariant = (typeof window.__dioVariant === 'number') ? window.__dioVariant : 1;
const hero = { applyVariant: null, goToView: null };

async function initHero() {
  if (heroStarted) return;
  heroStarted = true;
  let gltf;
  try { gltf = await startWatchLoad(); } catch (e) { console.warn('watch.glb failed to load (hero)', e); showHeroFallback(); return; }
  try {
    const mobile = smallScreen();
    const renderer = baseRenderer(heroStage, mobile ? 1.4 : 1.7);
    renderer.toneMappingExposure = 1.04;
    renderer.domElement.setAttribute('aria-label', document.documentElement.lang === 'en'
      ? 'Interactive 3D gold chronograph wristwatch. Drag to rotate, use arrow keys, or choose a view.'
      : 'Interaktív 3D arany kronográf karóra. Forgassa húzással, a nyílbillentyűkkel, vagy válasszon nézetet.');

    const scene = new THREE.Scene();
    scene.environment = makeEnv(renderer);
    if ('environmentIntensity' in scene) scene.environmentIntensity = 0.55;

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 120);
    const camStart = new THREE.Vector3(2.62, 3.74, 18.1);
    const camEnd = new THREE.Vector3(1.92, 3.28, 11.72);
    camera.position.copy(camStart);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0.55, 2.22, -1.8);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.rotateSpeed = 0.55;
    controls.minPolarAngle = 0.85;
    controls.maxPolarAngle = 1.52;
    controls.minAzimuthAngle = -1.2;
    controls.maxAzimuthAngle = 1.2;

    // the sheet is CSS paper: only the shadow the watch casts is rendered
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(48, 48),
      new THREE.ShadowMaterial({ opacity: 0.17 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(0, -0.005, -1.2);
    ground.receiveShadow = true;
    scene.add(ground);

    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const key = new THREE.DirectionalLight(0xfff6e8, 2.25);
    key.position.set(8, 15, 7);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -8;
    key.shadow.camera.right = 8;
    key.shadow.camera.top = 9;
    key.shadow.camera.bottom = -6;
    key.shadow.camera.near = 2;
    key.shadow.camera.far = 40;
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.03;
    key.shadow.radius = 11;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xe4ebfa, 0.7);
    fill.position.set(-8, 5, 7);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xfff0d2, 1.05);
    rim.position.set(-5, 7, -9);
    scene.add(rim);
    scene.add(new THREE.AmbientLight(0xffffff, 0.42));

    const pivot = makePivot(gltf.scene);
    const holder = new THREE.Group();
    holder.add(pivot);
    scene.add(holder);
    applyVariant(pivot, currentVariant);
    const bbox = new THREE.Box3().setFromObject(pivot);
    const baseY = -bbox.min.y - 0.02;
    holder.position.y = baseY;
    pivot.rotation.set(-0.10, -0.25, 0);
    const baseRotX = -0.10, baseRotY = -0.25;

    const mixer = new THREE.AnimationMixer(gltf.scene);
    if (gltf.animations && gltf.animations.length) mixer.clipAction(gltf.animations[0]).play();

    sizeTo(renderer, camera, heroStage);
    addEventListener('resize', () => sizeTo(renderer, camera, heroStage), { passive: true });

    let intro = null;
    let userHoldUntil = 0;
    let interacting = false;
    const cancelIntro = () => { if (intro) { intro.cancelled = true; intro = null; } };

    function tweenCamera(toPos, toTarget, duration, done) {
      cancelIntro();
      const fromPos = camera.position.clone();
      const fromTarget = controls.target.clone();
      const fromFov = camera.fov;
      const state = { t: 0, cancelled: false };
      intro = state;
      const t0 = performance.now();
      (function step(now) {
        if (state.cancelled) return;
        const p = clamp((now - t0) / duration, 0, 1);
        const e = easeInOut(p);
        camera.position.lerpVectors(fromPos, toPos, e);
        controls.target.lerpVectors(fromTarget, toTarget, e);
        camera.fov = fromFov + (38 - fromFov) * e;
        camera.updateProjectionMatrix();
        controls.update();
        if (p < 1) requestAnimationFrame(step);
        else { if (intro === state) intro = null; if (done) done(); }
      })(t0);
    }

    if (!reduceMotion) {
      const state = { t: 0, cancelled: false };
      intro = state;
      const t0 = performance.now();
      (function dolly(now) {
        if (state.cancelled) return;
        const p = clamp((now - t0) / 2300, 0, 1);
        camera.position.lerpVectors(camStart, camEnd, easeOut(p));
        controls.update();
        if (p < 1) requestAnimationFrame(dolly);
        else if (intro === state) intro = null;
      })(t0);
    } else {
      camera.position.copy(camEnd);
    }

    renderer.domElement.classList.add('on');
    show('heroFallback', false);
    show('heroPoster', false);
    show('heroLoad', false);

    const views = {
      whole: { p: camEnd, t: new THREE.Vector3(0.55, 2.22, -1.8) },
      dial: { p: new THREE.Vector3(0.93, 5.05, 7.78), t: new THREE.Vector3(0.1, 2.9, -0.5) },
      strap: { p: new THREE.Vector3(-7.33, 5.72, 7.41), t: new THREE.Vector3(-0.6, 1.4, -2.2) }
    };
    hero.goToView = name => {
      const v = views[name] || views.whole;
      userHoldUntil = performance.now() + 8000;
      if (reduceMotion) {
        cancelIntro();
        camera.position.copy(v.p);
        controls.target.copy(v.t);
        controls.update();
      } else tweenCamera(v.p, v.t, 1500);
    };
    hero.applyVariant = index => { currentVariant = index; applyVariant(pivot, index); };
    document.addEventListener('dio-variant', e => hero.applyVariant(e.detail));
    document.addEventListener('dio-view', e => hero.goToView(e.detail));

    controls.addEventListener('start', () => { interacting = true; cancelIntro(); });
    controls.addEventListener('end', () => { interacting = false; userHoldUntil = performance.now() + 5000; });
    addKeyboardOrbit(camera, controls, renderer.domElement, () => { userHoldUntil = performance.now() + 5000; cancelIntro(); });

    let px = 0, py = 0;
    heroStage.addEventListener('pointermove', e => {
      const r = heroStage.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - .5) * 2;
      py = ((e.clientY - r.top) / r.height - .5) * 2;
    }, { passive: true });
    heroStage.addEventListener('pointerleave', () => { px = 0; py = 0; });

    renderer.domElement.addEventListener('webglcontextlost', showHeroFallback);

    const clock = new THREE.Clock();
    if (reduceMotion) {
      controls.enableDamping = false;
      controls.update();
      renderer.render(scene, camera);
      controls.addEventListener('change', () => renderer.render(scene, camera));
      addEventListener('resize', () => renderer.render(scene, camera));
    } else {
      let rafId = null;
      let amp = 1;
      new IntersectionObserver(en => {
        if (en[0].isIntersecting) { if (rafId == null) { clock.getDelta(); rafId = requestAnimationFrame(tick); } }
        else if (rafId != null) { cancelAnimationFrame(rafId); rafId = null; }
      }, { threshold: 0.02 }).observe(heroStage);
      function tick() {
        rafId = requestAnimationFrame(tick);
        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.elapsedTime;
        const targetAmp = (!interacting && performance.now() > userHoldUntil) ? 1 : 0;
        amp += (targetAmp - amp) * (1 - Math.exp(-dt * 1.6));
        pivot.rotation.y = baseRotY + Math.sin(t * 0.19) * 0.17 * amp;
        pivot.rotation.x = baseRotX + Math.sin(t * 0.14) * 0.022 * amp;
        key.position.x = 7 + px * 0.9;
        key.position.y = 12 - py * 0.6;
        mixer.update(dt);
        controls.update();
        renderer.render(scene, camera);
      }
      rafId = requestAnimationFrame(tick);
    }
  } catch (e) {
    console.warn('Hero 3D failed:', e);
    showHeroFallback();
  }
}

/* ------------------------------ exploded view ----------------------------- */
let expStarted = false;
const exp = { applyVariant: null, play: null };

async function initExploded() {
  if (expStarted) return;
  expStarted = true;
  let gltf;
  try { gltf = await startWatchLoad(); } catch (e) { console.warn('watch.glb failed to load (anatomy)', e); showExpFallback(); return; }
  try {
    const renderer = baseRenderer(expStage, 1.5);
    renderer.toneMappingExposure = 1.02;
    renderer.domElement.setAttribute('aria-label', document.documentElement.lang === 'en'
      ? 'Interactive exploded watch. Drag to rotate, use arrow keys, or move the slider to separate the layers.'
      : 'Interaktív robbantott óra. Forgassa húzással, a nyílbillentyűkkel, vagy a csúszkával válassza szét a rétegeket.');
    const scene = new THREE.Scene();
    scene.environment = makeEnv(renderer);
    if ('environmentIntensity' in scene) scene.environmentIntensity = 0.55;

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 120);
    camera.position.set(0.4, 1.0, 18.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0.0, 0.3, -0.6);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.rotateSpeed = 0.5;
    controls.minPolarAngle = 1.05;
    controls.maxPolarAngle = 1.85;
    controls.minAzimuthAngle = -1.25;
    controls.maxAzimuthAngle = 1.25;

    const key = new THREE.DirectionalLight(0xfff6e8, 2.15);
    key.position.set(6, 11, 8);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xe4ebfa, 0.75);
    fill.position.set(-8, 4, 7);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xfff0d2, 1.1);
    rim.position.set(-4, 6, -8);
    scene.add(rim);
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));

    const clone = gltf.scene.clone(true);
    clone.traverse(o => { if (o.isMesh) o.castShadow = false; });
    const pivot = makePivot(clone);
    pivot.rotation.set(0.04, -0.1, 0);
    applyVariant(pivot, currentVariant);
    scene.add(pivot);
    pivot.updateMatrixWorld(true);

    /* A parts diagram, not a pile: every group leaves the case along its own
       direction in the dial plane, so the layers read from any angle. */
    const v = (x, y, z) => ({ x: x, y: y, z: z });
    const PARTS = [
      { key: 'glass', side: 'right', nodes: [['Glass Face', v(6.4, 3.2, 0.6)]] },
      { key: 'bezel', side: 'right', nodes: [['Bezel Frame', v(3.5, 1.1, 0.7)]] },
      { key: 'buttons', side: 'right', nodes: [['Button Metal', v(6.8, -1.2, 0.5)], ['Button Plastic', v(6.8, -1.2, 0.5)]] },
      { key: 'hands', side: 'right', nodes: [['Hands', v(1.9, 4.4, 0.8)]] },
      { key: 'dial', side: 'left', nodes: [['Watch Face', v(-3.6, 3.2, 0.5)]] },
      { key: 'back', side: 'left', nodes: [['Backplate Khronos', v(-8.1, 1.2, 0.4)]] },
      { key: 'band', side: 'left', nodes: [['Band Plastic', v(-2.8, -2.1, 0.3)], ['Band Carbon Fiber', v(-2.8, -2.1, 0.3)], ['Clasp DGG', v(-6.1, -1.4, 0.2)]] }
    ];
    const movers = [];
    PARTS.forEach(part => {
      part.items = [];
      part.nodes.forEach(pair => {
        const node = findByName(clone, pair[0]);
        if (!node) return;
        const item = { node, base: node.position.clone(), off: pair[1], q0: node.quaternion.clone(), q1: node.quaternion.clone() };
        if (part.spin) item.q1.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(part.spin[0], part.spin[1], part.spin[2])));
        part.items.push(item);
        movers.push(item);
      });
      const anchorNode = findByName(clone, part.nodes[0][0]);
      if (anchorNode) {
        const c = new THREE.Box3().setFromObject(anchorNode).getCenter(new THREE.Vector3());
        part.anchorLocal = pivot.worldToLocal(c.clone());
        part.anchorOff = part.nodes[0][1];
      }
    });
    /* the glass is transmissive; against bare paper it turns into a white
       disc, so in the diagram it becomes a pale sheet you can see through */
    const glassNode = findByName(clone, 'Glass Face');
    const glassMats = [];
    if (glassNode) {
      glassNode.traverse(o => {
        if (!o.isMesh) return;
        const m = o.material.clone();
        m.transparent = true;
        m.opacity = 0.5;
        m.depthWrite = false;
        m.side = THREE.DoubleSide;
        if ('transmission' in m) m.transmission = 0;
        if ('metalness' in m) m.metalness = 0;
        if ('roughness' in m) m.roughness = 0.05;
        if (m.color) m.color.set(0xc4bcae);
        o.material = m;
        o.renderOrder = 2;
        glassMats.push(m);
      });
    }

    /* the case back is modelled lying on its own axis and single-sided;
       in the diagram it turns to face the reader */
    const backNode = findByName(clone, 'Backplate Khronos');
    if (backNode) {
      backNode.traverse(o => {
        if (!o.isMesh) return;
        const m = o.material.clone();
        m.side = THREE.DoubleSide;
        o.material = m;
      });
    }

    const missing = PARTS.filter(p => !p.items.length).map(p => p.key);
    if (missing.length) console.warn('Exploded view: parts not found:', missing.join(', '));

    const mixer = new THREE.AnimationMixer(clone);
    if (gltf.animations && gltf.animations.length) mixer.clipAction(gltf.animations[0]).play();

    sizeTo(renderer, camera, expStage);
    addEventListener('resize', () => { sizeTo(renderer, camera, expStage); settleFrames = 0; }, { passive: true });
    show('expLoad', false);
    show('expPoster', false);

    const range = document.getElementById('expRange');
    const labA = document.getElementById('labAssembled');
    const labE = document.getElementById('labExploded');
    const playBtn = document.getElementById('expPlay');
    let targetT = 0, shownT = 0, demo = null;

    function syncLabs() {
      const v = parseFloat(range.value);
      if (labA) labA.classList.toggle('on', v <= 50);
      if (labE) labE.classList.toggle('on', v > 50);
      if (playBtn) playBtn.setAttribute('aria-pressed', demo ? 'true' : 'false');
    }
    function cancelDemo() {
      if (!demo) return;
      demo = null;
      if (playBtn) {
        playBtn.classList.remove('playing');
        playBtn.setAttribute('aria-pressed', 'false');
      }
    }
    range.addEventListener('input', () => {
      cancelDemo();
      targetT = parseFloat(range.value) / 100;
      syncLabs();
    });
    targetT = parseFloat(range.value) / 100;
    shownT = targetT;
    syncLabs();

    function goTo(v) {
      cancelDemo();
      range.value = v;
      targetT = v / 100;
      syncLabs();
      if (reduceMotion) { shownT = targetT; renderExp(); }
    }
    if (labA) labA.addEventListener('click', () => goTo(0));
    if (labE) labE.addEventListener('click', () => goTo(100));
    addKeyboardOrbit(camera, controls, renderer.domElement, () => { settleFrames = 0; cancelDemo(); });

    function startDemo() {
      if (reduceMotion) { goTo(shownT > 0.5 ? 0 : 100); return; }
      if (demo) { cancelDemo(); return; }
      demo = { start: performance.now() };
      if (playBtn) {
        playBtn.classList.add('playing');
        playBtn.setAttribute('aria-pressed', 'true');
      }
      settleFrames = 0;
    }
    exp.play = startDemo;
    if (playBtn) playBtn.addEventListener('click', startDemo);

    exp.applyVariant = index => { currentVariant = index; applyVariant(pivot, index); settleFrames = 0; if (reduceMotion) renderExp(); };
    document.addEventListener('dio-variant', e => exp.applyVariant(e.detail));

    const labelEls = {};
    document.querySelectorAll('#expLabels .exp-label').forEach(elm => { labelEls[elm.getAttribute('data-part')] = elm; });
    const linesSvg = document.getElementById('expLines');
    const lineEls = {};
    if (linesSvg) {
      PARTS.forEach(part => {
        const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        ln.setAttribute('opacity', '0');
        linesSvg.appendChild(ln);
        lineEls[part.key] = ln;
      });
    }

    const v3 = new THREE.Vector3();
    let labelLang = null;
    const tagWCache = {}, tagHCache = {}, labelState = {};
    let labelNarrow = null;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        labelLang = null;
        labelNarrow = null;
        settleFrames = 0;
        if (reduceMotion) renderExp();
      });
    }
    function updateLabels(easeT) {
      const w = expStage.clientWidth, h = expStage.clientHeight;
      const fade = clamp((easeT - 0.05) / 0.25, 0, 1);
      const narrow = w < 720;
      if (expStage.classList.contains('exp-narrow') !== narrow) expStage.classList.toggle('exp-narrow', narrow);
      if (labelLang !== document.documentElement.lang || labelNarrow !== narrow) {
        Object.keys(tagWCache).forEach(k => delete tagWCache[k]);
        Object.keys(tagHCache).forEach(k => delete tagHCache[k]);
        labelLang = document.documentElement.lang;
        labelNarrow = narrow;
      }
      const items = [];
      PARTS.forEach(part => {
        const elm = labelEls[part.key];
        if (!elm || !part.anchorLocal) return;
        v3.copy(part.anchorLocal);
        v3.x += easeT * part.anchorOff.x * fx.sx;
        v3.y += easeT * part.anchorOff.y * fx.sy;
        v3.z += easeT * part.anchorOff.z;
        v3.applyMatrix4(pivot.matrixWorld);
        v3.project(camera);
        if (v3.z > 1 || v3.z < -1) { items.push({ part, elm, hidden: true }); return; }
        const x = (v3.x * .5 + .5) * w, y = (-v3.y * .5 + .5) * h;
        const tag = elm.querySelector('.tag');
        let tw = tagWCache[part.key], th = tagHCache[part.key];
        if (!tw || !th) {
          tw = tag ? tag.offsetWidth : 90;
          th = tag ? tag.offsetHeight : 26;
          tagWCache[part.key] = tw;
          tagHCache[part.key] = th;
        }
        const tx = part.side === 'right' ? w - 10 - tw : 10;
        const ty = y - th / 2;
        items.push({ part, elm, tag, x, y, tx, ty, tw, th, hidden: false });
      });
      const vis = items.filter(i => !i.hidden);
      if (narrow) {
        vis.sort((a, b) => a.y - b.y);
        vis.forEach((it, idx) => { it.tx = 10; it.ty = 8 + idx * (it.th + 6); });
      } else {
        ['left', 'right'].forEach(side => {
          const col = vis.filter(i => i.part.side === side);
          col.sort((a, b) => a.ty - b.ty);
          for (let i = 1; i < col.length; i++) {
            if (col[i].ty < col[i - 1].ty + col[i].th + 6) col[i].ty = col[i - 1].ty + col[i].th + 6;
          }
          for (let i = col.length - 1; i >= 0; i--) {
            if (col[i].ty > h - 8 - col[i].th) col[i].ty = h - 8 - col[i].th;
            if (i < col.length - 1 && col[i].ty + col[i].th + 6 > col[i + 1].ty) col[i].ty = col[i + 1].ty - col[i].th - 6;
            if (col[i].ty < 8) col[i].ty = 8;
          }
        });
      }
      items.forEach(it => {
        const elm = it.elm, prev = labelState[it.part.key];
        const ln = lineEls[it.part.key];
        if (it.hidden) {
          if (elm.style.opacity !== '0') elm.style.opacity = '0';
          if (ln && ln.getAttribute('opacity') !== '0') ln.setAttribute('opacity', '0');
          labelState[it.part.key] = { o: '0' };
          return;
        }
        const baseTx = it.part.side === 'right' ? it.x + 14 : it.x - 14 - it.tw;
        const dx = it.tx - baseTx, dy = it.ty - (it.y - 13);
        const tStr = 'translate(' + it.x.toFixed(1) + 'px,' + it.y.toFixed(1) + 'px)';
        if (!prev || prev.t !== tStr) elm.style.transform = tStr;
        const gStr = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
        if (it.tag && (!prev || prev.g !== gStr)) it.tag.style.transform = gStr;
        const oStr = fade.toFixed(2);
        if (!prev || prev.o !== oStr) elm.style.opacity = oStr;
        const st = { t: tStr, g: gStr, o: oStr };
        if (ln) {
          const lx = (it.tx + it.tw / 2 < w / 2) ? it.tx + it.tw : it.tx;
          const ly = it.ty + it.th / 2;
          const lStr = it.x.toFixed(1) + ',' + it.y.toFixed(1) + ',' + lx.toFixed(1) + ',' + ly.toFixed(1);
          if (!prev || prev.l !== lStr) {
            ln.setAttribute('x1', it.x.toFixed(1));
            ln.setAttribute('y1', it.y.toFixed(1));
            ln.setAttribute('x2', lx.toFixed(1));
            ln.setAttribute('y2', ly.toFixed(1));
          }
          const loStr = (fade * .8).toFixed(2);
          if (!prev || prev.lo !== loStr) ln.setAttribute('opacity', loStr);
          st.l = lStr;
          st.lo = loStr;
        }
        labelState[it.part.key] = st;
      });
    }

    /* the fan is ~18 units wide and ~10 tall. A tall, narrow canvas would clip
       it, so on portrait stages the fan is squeezed horizontally and opened up
       vertically — the same diagram, re-stacked for the shape of the screen. */
    function framing() {
      const w = renderer.domElement.clientWidth || 1;
      const h = renderer.domElement.clientHeight || 1;
      const aspect = Math.max(0.5, w / h);
      const portrait = clamp((1.75 - aspect) / 0.75, 0, 1);
      const sx = 1 - 0.42 * portrait;
      const sy = 1 + 0.22 * portrait;
      const dist = Math.max(18.5, (17.9 * sx + 3) / (0.6498 * aspect));
      return { sx, sy, dist };
    }

    let fx = { sx: 1, sy: 1, dist: 18.5 };
    function renderExp() {
      const easeT = shownT * shownT * (3 - 2 * shownT);
      glassMats.forEach(m => { m.opacity = 0.05 + 0.45 * easeT; });
      fx = framing();
      const { sx, sy, dist } = fx;
      // Keep the visitor's orbit angle, but keep camera distance tracking the
      // exploded amount so the 100% view still fits. Zoom is disabled, so the
      // dolly is the only thing that sets distance; the assembled view sits at
      // 73.5 % of whatever distance the current canvas shape needs.
      const off = camera.position.clone().sub(controls.target);
      off.setLength(dist * (0.735 + 0.265 * easeT));
      camera.position.copy(controls.target).add(off);
      movers.forEach(item => {
        item.node.position.set(
          item.base.x + easeT * item.off.x * fx.sx,
          item.base.y + easeT * item.off.y * fx.sy,
          item.base.z + easeT * item.off.z
        );
        item.node.quaternion.copy(item.q0).slerp(item.q1, easeT);
      });
      renderer.render(scene, camera);
      updateLabels(easeT);
    }
    let expInteracting = false, settleFrames = 0;
    document.addEventListener('dio-lang', () => { settleFrames = 0; if (reduceMotion) renderExp(); });
    renderer.domElement.addEventListener('webglcontextlost', showExpFallback);
    const clock = new THREE.Clock();
    if (reduceMotion) {
      controls.enableDamping = false;
      controls.update();
      renderExp();
      range.addEventListener('input', () => { shownT = targetT; renderExp(); });
      controls.addEventListener('change', renderExp);
      addEventListener('resize', renderExp);
    } else {
      let rafId = null;
      let autoPlayed = false;
      controls.addEventListener('start', () => { expInteracting = true; cancelDemo(); });
      controls.addEventListener('end', () => { expInteracting = false; settleFrames = 0; });
      new IntersectionObserver(en => {
        if (en[0].isIntersecting) {
          if (rafId == null) { clock.getDelta(); rafId = requestAnimationFrame(tick); }
          if (!autoPlayed && !reduceMotion) { autoPlayed = true; setTimeout(() => { if (!demo) startDemo(); }, 700); }
        } else if (rafId != null) { cancelAnimationFrame(rafId); rafId = null; }
      }, { threshold: 0.08 }).observe(expStage);
      function tick() {
        rafId = requestAnimationFrame(tick);
        const dt = Math.min(clock.getDelta(), .05);
        if (demo) {
          const elapsed = (performance.now() - demo.start) / 1000;
          let v;
          if (elapsed < 2.4) v = easeInOut(clamp(elapsed / 2.4, 0, 1));
          else if (elapsed < 3.1) v = 1;
          else if (elapsed < 5.2) v = 1 - easeInOut(clamp((elapsed - 3.1) / 2.1, 0, 1));
          else { cancelDemo(); v = 0; }
          targetT = v;
          range.value = String(Math.round(v * 100));
          syncLabs();
        }
        const easing = Math.abs(targetT - shownT) > .0005;
        if (easing || expInteracting || settleFrames < 90 || demo) {
          shownT += (targetT - shownT) * (1 - Math.exp(-dt * 9));
          if (Math.abs(targetT - shownT) < .0005) shownT = targetT;
          mixer.update(dt);
          controls.update();
          renderExp();
          if (easing || expInteracting || demo) settleFrames = 0; else settleFrames++;
        }
      }
      rafId = requestAnimationFrame(tick);
    }
  } catch (e) {
    console.warn('Exploded 3D failed:', e);
    showExpFallback();
  }
}

/* lazy init */
if (heroStage) {
  new IntersectionObserver((en, obs) => {
    if (en[0].isIntersecting) { initHero(); obs.disconnect(); }
  }, { rootMargin: '700px' }).observe(heroStage);
}
if (expStage) {
  new IntersectionObserver((en, obs) => {
    if (en[0].isIntersecting) { initExploded(); obs.disconnect(); }
  }, { rootMargin: '900px' }).observe(expStage);
}

/* expose variant names for the UI labels */
window.addEventListener('DOMContentLoaded', () => {
  document.dispatchEvent(new CustomEvent('dio-variants-ready', { detail: variantNames }));
});