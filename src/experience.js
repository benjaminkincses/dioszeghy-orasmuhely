import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

// Model coordinates measured from the Chronograph Watch source, in dial space.
const partOffsets = {
  Glass_Face: [6.4, 3.2, 0.6], Bezel_Frame: [3.5, 1.1, 0.7],
  Button_Metal: [6.8, -1.2, 0.5], Button_Plastic: [6.8, -1.2, 0.5],
  Hands: [1.9, 4.4, 0.8], Watch_Face: [-3.6, 3.2, 0.5],
  Backplate_Khronos: [-8.1, 1.2, 0.4], Band_Plastic: [-2.8, -2.1, 0.3],
  Band_Carbon_Fiber: [-2.8, -2.1, 0.3], Clasp_DGG: [-6.1, -1.4, 0.2]
};
const presets = {
  whole: { direction: [.3, .24, 1], scale: 1.02 },
  dial: { direction: [.05, .06, 1], scale: .98, focus: 'Watch_Face' },
  strap: { direction: [-1, .34, .4], scale: 1.15, focus: 'Band_Carbon_Fiber' }
};

let modelRequest;
let progressListener;
function requestModel() {
  if (!modelRequest) {
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    modelRequest = (async () => {
      const gltf = await loader.loadAsync(new URL('assets/watch.glb', document.baseURI).href, event => {
        if (progressListener && event.total) progressListener(event.loaded / event.total);
      });
      const materials = await gltf.parser.getDependencies('material');
      return { gltf, materials };
    })().catch(error => { modelRequest = undefined; throw error; });
  }
  return modelRequest;
}

// Warms the model in the background so opening the viewer does not start
// with a long wait. Failures are ignored: opening the viewer retries.
export function preloadWatch() {
  return requestModel().catch(() => {});
}

function createPivot(model) {
  const pivot = new THREE.Group();
  model.position.set(-0.046, 0.099, -0.609);
  pivot.add(model);
  return pivot;
}

export async function openWatch(section, onFailure) {
  const get = name => section.querySelector(`[data-watch-${name}]`);
  const host = get('canvas');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, stencil: false, powerPreference: 'low-power' });
  const canvas = renderer.domElement;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-labelledby', 'study-title');
  const instructions = section.querySelector('.watch-interaction > span');
  instructions.id = 'watch-gesture';
  canvas.setAttribute('aria-describedby', instructions.id);
  const signalOwner = new AbortController();
  const signal = signalOwner.signal;
  let orbit, environment, resize, observer, frame, demoFrame, isPlaying = false;
  const localMaterials = [];
  function dispose() {
    progressListener = undefined;
    signalOwner.abort();
    cancelAnimationFrame(frame);
    cancelAnimationFrame(demoFrame);
    resize?.disconnect();
    observer?.disconnect();
    orbit?.dispose();
    environment?.dispose();
    localMaterials.forEach(material => material.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
    if (get('marker')) get('marker').hidden = true;
  }

  const loadingLabel = section.querySelector('[data-watch-loading]');
  const loadingBase = loadingLabel ? loadingLabel.textContent : '';
  if (loadingLabel) {
    progressListener = ratio => { loadingLabel.textContent = `${loadingBase} ${Math.round(ratio * 100)}%`; };
  }

  try {
    const { gltf, materials } = await requestModel();
    progressListener = undefined;
    if (loadingLabel) loadingLabel.textContent = loadingBase;
    const scene = new THREE.Scene();
    const generator = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    environment = generator.fromScene(room, .04);
    room.dispose();
    generator.dispose();
    scene.environment = environment.texture;
    scene.environmentIntensity = .55;
    const key = new THREE.DirectionalLight(0xfff6e8, 2.25);
    key.position.set(6, 11, 8);
    const fill = new THREE.DirectionalLight(0xdde8fa, .78);
    fill.position.set(-8, 5, 7);
    const rim = new THREE.DirectionalLight(0xffefd2, 1.1);
    rim.position.set(-4, 6, -8);
    scene.add(key, fill, rim, new THREE.AmbientLight(0xffffff, .42));

    const whole = createPivot(gltf.scene.clone(true));
    whole.rotation.set(-.1, -.25, 0);
    const layers = createPivot(gltf.scene.clone(true));
    layers.rotation.set(.04, -.1, 0);
    const movers = Object.entries(partOffsets).map(([name, offset]) => {
      const node = layers.getObjectByName(name);
      return { node, base: node.position.clone(), offset };
    });
    const glass = layers.getObjectByName('Glass_Face');
    const backing = layers.getObjectByName('Backplate_Khronos');
    const customMeshes = new Set();
    for (const part of [glass, backing]) {
      part.traverse(mesh => {
        if (!mesh.isMesh) return;
        customMeshes.add(mesh);
        const material = mesh.material.clone();
        material.side = THREE.DoubleSide;
        if (part === glass) {
          material.transmission = 0;
          material.transparent = true;
          material.depthWrite = false;
          material.metalness = 0;
          material.roughness = .06;
          material.color.set(0xb1b5b3);
          material.opacity = .35;
          mesh.renderOrder = 2;
        }
        mesh.material = material;
        localMaterials.push(material);
      });
    }
    scene.add(whole, layers);
    const camera = new THREE.PerspectiveCamera(38, 1, .1, 120);
    orbit = new OrbitControls(camera, canvas);
    orbit.enableDamping = orbit.enableZoom = orbit.enablePan = false;
    orbit.rotateSpeed = .6;
    orbit.minPolarAngle = .65;
    orbit.maxPolarAngle = Math.PI - .65;
    host.appendChild(canvas);

    const partPicker = get('part');
    const marker = get('marker');
    const markerPosition = new THREE.Vector3();
    // These centres are measured once in each part's local coordinate space.
    const anchors = movers.map(({ node }) => {
      const center = new THREE.Box3().setFromObject(node).getCenter(new THREE.Vector3());
      return { node, center: node.worldToLocal(center) };
    });
    function updateMarker() {
      if (!marker) return;
      const anchor = mode === 'layers' && anchors.find(part => part.node.name === partPicker.value);
      marker.hidden = !anchor;
      if (!anchor) return;
      anchor.node.localToWorld(markerPosition.copy(anchor.center)).project(camera);
      marker.style.left = `${(markerPosition.x + 1) * 50}%`;
      marker.style.top = `${(1 - markerPosition.y) * 50}%`;
    }
    function redraw() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        renderer.render(scene, camera);
        updateMarker();
      });
    }
    const range = get('range'), play = get('play'), view = get('view'), finish = get('finish');
    const modes = [...section.querySelectorAll('[data-watch-mode]')];
    const bounds = Object.fromEntries(Object.entries(presets).map(([name, preset]) => {
      const object = preset.focus ? whole.getObjectByName(preset.focus) : whole;
      const bounds = new THREE.Box3().setFromObject(object).getBoundingSphere(new THREE.Sphere());
      return [name, bounds];
    }));
    let mode = 'layers';
    const direction = new THREE.Vector3();
    function drawParts() {
      const amount = range.valueAsNumber / 100;
      const factor = amount * amount * (3 - 2 * amount);
      const portrait = THREE.MathUtils.clamp((1.75 - camera.aspect) / .75, 0, 1);
      const sx = 1 - .42 * portrait, sy = 1 + .22 * portrait;
      const distance = Math.max(18.5, (17.9 * sx + 3) / (.6498 * camera.aspect));
      direction.subVectors(camera.position, orbit.target).setLength(distance * (.735 + .265 * factor));
      camera.position.copy(orbit.target).add(direction);
      for (const { node, base, offset } of movers) {
        node.position.set(base.x + factor * offset[0] * sx, base.y + factor * offset[1] * sy, base.z + factor * offset[2]);
      }
      redraw();
    }
    function applyFinish(root, skip) {
      const choice = Number(finish.value);
      root.traverse(mesh => {
        if (skip && skip.has(mesh)) return;
        const mappings = mesh.userData.gltfExtensions?.KHR_materials_variants?.mappings;
        if (!mappings) return;
        const match = mappings.find(map => map.variants.includes(choice));
        const original = gltf.scene.getObjectByName(mesh.name);
        mesh.material = match ? materials[match.material] : original.material;
      });
    }
    function chooseFinish() {
      applyFinish(whole);
      applyFinish(layers, new Set([...customMeshes, ...highlightMeshes]));
      redraw();
    }
    const highlightRestore = [];
    const highlightMeshes = new Set();
    let highlightOutline;
    function clearHighlight() {
      while (highlightRestore.length) highlightRestore.pop()();
      highlightMeshes.clear();
      if (highlightOutline) {
        highlightOutline.removeFromParent();
        highlightOutline.geometry.dispose();
        highlightOutline.material.dispose();
        highlightOutline = undefined;
      }
    }
    function setHighlight(name) {
      clearHighlight();
      const node = name ? layers.getObjectByName(name) : null;
      if (node) {
        node.traverse(mesh => {
          if (!mesh.isMesh) return;
          highlightMeshes.add(mesh);
          if (customMeshes.has(mesh)) {
            // Custom materials (glass, case back) are tinted in place, and
            // now also get the same emissive lift as every other part, so
            // the finish variants can never leave a picked part unlit.
            const material = mesh.material;
            const color = material.color.getHex();
            const opacity = material.opacity;
            const emissive = material.emissive.getHex();
            const emissiveIntensity = material.emissiveIntensity;
            material.color.set(0xd9a441);
            material.opacity = Math.min(1, opacity + .3);
            material.emissive.set(0xffa726);
            material.emissiveIntensity = .9;
            highlightRestore.push(() => {
              material.color.setHex(color);
              material.opacity = opacity;
              material.emissive.setHex(emissive);
              material.emissiveIntensity = emissiveIntensity;
            });
          } else {
            const original = mesh.material;
            const material = original.clone();
            if ('emissive' in material) {
              material.emissive = new THREE.Color(0xffa726);
              material.emissiveIntensity = 1.5;
            } else if ('color' in material) {
              material.color = new THREE.Color(0xffa726);
            }
            mesh.material = material;
            localMaterials.push(material);
            highlightRestore.push(() => { mesh.material = original; });
          }
        });
        // A gold outline box rides on the part itself, so the choice stays
        // unmissable on the small hands and over the busy dial texture.
        const box = new THREE.Box3().setFromObject(node);
        if (!box.isEmpty()) {
          const size = box.getSize(new THREE.Vector3());
          const center = node.worldToLocal(box.getCenter(new THREE.Vector3()));
          const edges = new THREE.EdgesGeometry(new THREE.BoxGeometry(size.x * 1.06, size.y * 1.06, size.z * 1.06));
          highlightOutline = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0xffa726 }));
          highlightOutline.position.copy(center);
          node.add(highlightOutline);
        }
      }
      redraw();
    }
    function setCamera() {
      if (mode === 'whole') {
        const preset = presets[view.value];
        const sphere = bounds[view.value];
        const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
        const limitingAngle = Math.min(halfFov, Math.atan(Math.tan(halfFov) * camera.aspect));
        orbit.target.copy(sphere.center);
        camera.position.fromArray(preset.direction).setLength(sphere.radius * preset.scale / Math.sin(limitingAngle)).add(orbit.target);
      } else {
        camera.position.set(.4, 1, 18.2);
        orbit.target.set(0, .3, -.6);
        drawParts();
      }
      orbit.update();
      redraw();
    }
    function setPlaying(next) {
      isPlaying = next;
      play.setAttribute('aria-pressed', String(next));
      get('play-text').hidden = next;
      get('pause-text').hidden = !next;
      if (!next) cancelAnimationFrame(demoFrame);
    }
    function chooseMode(next) {
      setPlaying(false);
      mode = next;
      whole.visible = mode === 'whole';
      layers.visible = !whole.visible;
      get('whole').hidden = !whole.visible;
      get('layers').hidden = whole.visible;
      if (get('picker')) get('picker').hidden = whole.visible;
      modes.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.watchMode === mode)));
      setCamera();
    }
    function sizeToStage() {
      if (!host.clientWidth || !host.clientHeight) return;
      renderer.setSize(host.clientWidth, host.clientHeight, false);
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      if (mode === 'layers') drawParts();
      redraw();
    }
    const listen = (element, type, listener) => element.addEventListener(type, listener, { signal });
    listen(range, 'input', () => { setPlaying(false); drawParts(); });
    listen(finish, 'change', chooseFinish);
    listen(view, 'change', setCamera);
    if (partPicker) { partPicker.value = ''; listen(partPicker, 'change', () => setHighlight(partPicker.value)); }
    modes.forEach(button => listen(button, 'click', () => chooseMode(button.dataset.watchMode)));
    const resetButton = get('reset');
    if (resetButton) {
      listen(resetButton, 'click', () => {
        setPlaying(false);
        view.value = 'whole';
        if (mode === 'layers') {
          // Restore the exploded slider to its default as well as the
          // camera, and redraw the parts at the restored value at once.
          range.value = 100;
          drawParts();
        }
        setCamera();
      });
    }
    listen(play, 'click', () => {
      if (isPlaying) { setPlaying(false); return; }
      const start = range.valueAsNumber;
      const end = start > 50 ? 0 : 100;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { range.value = end; drawParts(); return; }
      const started = performance.now();
      setPlaying(true);
      function step(now) {
        const phase = Math.min(1, (now - started) / 1700);
        range.value = Math.round(start + (end - start) * phase);
        drawParts();
        if (phase < 1) demoFrame = requestAnimationFrame(step);
        else setPlaying(false);
      }
      demoFrame = requestAnimationFrame(step);
    });
    const arrows = { ArrowLeft: [-.14, 0], ArrowRight: [.14, 0], ArrowUp: [0, -.14], ArrowDown: [0, .14] };
    listen(canvas, 'keydown', event => {
      const delta = arrows[event.key];
      if (!delta) return;
      event.preventDefault();
      setPlaying(false);
      const orbitPosition = new THREE.Spherical().setFromVector3(direction.subVectors(camera.position, orbit.target));
      orbitPosition.theta += delta[0];
      orbitPosition.phi = THREE.MathUtils.clamp(orbitPosition.phi + delta[1], orbit.minPolarAngle, orbit.maxPolarAngle);
      camera.position.copy(orbit.target).add(direction.setFromSpherical(orbitPosition));
      orbit.update();
    });
    orbit.addEventListener('change', redraw);
    orbit.addEventListener('start', () => setPlaying(false));
    listen(canvas, 'webglcontextlost', onFailure);
    listen(document, 'visibilitychange', () => { if (document.hidden) setPlaying(false); });
    resize = new ResizeObserver(sizeToStage);
    resize.observe(host);
    observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) setPlaying(false); });
    observer.observe(host);
    range.value = 100;
    sizeToStage();
    chooseFinish();
    chooseMode('layers');
    renderer.render(scene, camera);
    return { dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
