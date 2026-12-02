// Self-initialised Leaflet map for the visit section. The old OSM export
// iframe raced its own layout and often painted tiles into only the left
// part of the frame; a map initialised by our own script, once the section
// is near the viewport and the layout is final, always fills the frame.
const SHOP = [47.528322, 19.039046];
const CDN = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/';

let leafletPromise;

function loadLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (!leafletPromise) {
    leafletPromise = new Promise((resolve, reject) => {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = CDN + 'leaflet.css';
      document.head.appendChild(css);
      const script = document.createElement('script');
      script.src = CDN + 'leaflet.js';
      script.onload = () => resolve(window.L);
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }
  return leafletPromise;
}

export function initMap() {
  const box = document.querySelector('.visit-map');
  const canvas = document.getElementById('visit-map-canvas');
  if (!box || !canvas) return;
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    loadLeaflet().then(L => {
      // Pin the marker artwork to the CDN copy: Leaflet's path detection
      // is unreliable when its script is injected dynamically.
      L.Icon.Default.mergeOptions({
        iconUrl: CDN + 'images/marker-icon.png',
        iconRetinaUrl: CDN + 'images/marker-icon-2x.png',
        shadowUrl: CDN + 'images/marker-shadow.png',
      });
      const map = L.map(canvas, { scrollWheelZoom: false }).setView(SHOP, 17);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
      L.marker(SHOP).addTo(map);
      // Wheel zoom follows the cover: enabled only while the frame is
      // live (cover clicked), disabled again when the cover re-arms.
      const syncWheel = () => {
        if (box.classList.contains('is-live')) map.scrollWheelZoom.enable();
        else map.scrollWheelZoom.disable();
      };
      new MutationObserver(syncWheel).observe(box, { attributes: true, attributeFilter: ['class'] });
      map.on('focus', () => map.scrollWheelZoom.enable());
      map.on('blur', syncWheel);
      requestAnimationFrame(() => map.invalidateSize());
      let resizeTimer;
      addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => map.invalidateSize(), 150);
      });
    }).catch(() => { /* The cover and the address links still serve the visitor. */ });
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        start();
      }
    }, { rootMargin: '400px' });
    observer.observe(box);
  } else start();
}
