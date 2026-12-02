// The watch viewer opens on request, but the renderer and model warm up in
// the background once the page has loaded, so opening it is not a long wait.
const section = document.querySelector('.watch-study');
if (section) {
  const start = section.querySelector('[data-watch-start]');
  const close = section.querySelector('[data-watch-close]');
  const poster = section.querySelector('[data-watch-poster]');
  const host = section.querySelector('[data-watch-canvas]');
  const controls = section.querySelector('[data-watch-controls]');
  const loading = section.querySelector('[data-watch-loading]');
  const error = section.querySelector('[data-watch-error]');
  const moduleUrl = new URL('assets/js/experience.js?v=7', document.baseURI);
  let viewer;
  let modulePromise;
  const loadModule = () => {
    if (!modulePromise) modulePromise = import(moduleUrl.href);
    return modulePromise;
  };

  let warmed = false;
  function warm() {
    if (warmed) return;
    warmed = true;
    loadModule().then(module => module.preloadWatch()).catch(() => {});
  }
  function warmWhenIdle() {
    if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 2500 });
    else setTimeout(warm, 800);
  }
  if (document.readyState === 'complete') warmWhenIdle();
  else addEventListener('load', warmWhenIdle);
  const approach = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      warm();
      approach.disconnect();
    }
  }, { rootMargin: '500px' });
  approach.observe(section);

  function reset() {
    viewer?.dispose();
    viewer = undefined;
    host.hidden = controls.hidden = loading.hidden = true;
    start.hidden = start.disabled = poster.hidden = false;
  }

  close.addEventListener('click', () => {
    reset();
    start.focus({ preventScroll: true });
  });
  start.hidden = false;
  start.addEventListener('click', async () => {
    start.disabled = true;
    loading.hidden = false;
    error.hidden = true;
    try {
      const { openWatch } = await loadModule();
      host.hidden = false;
      viewer = await openWatch(section, () => {
        reset();
        error.hidden = false;
        start.focus({ preventScroll: true });
      });
      controls.hidden = false;
      poster.hidden = loading.hidden = start.hidden = true;
      host.querySelector('canvas').focus({ preventScroll: true });
    } catch {
      reset();
      error.hidden = false;
      start.focus({ preventScroll: true });
    }
  });
}
