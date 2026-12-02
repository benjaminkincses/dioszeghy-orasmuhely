// The watch renderer and model are fetched only after a visitor opens the viewer.
const section = document.querySelector('.watch-study');
if (section) {
  const start = section.querySelector('[data-watch-start]');
  const close = section.querySelector('[data-watch-close]');
  const poster = section.querySelector('[data-watch-poster]');
  const host = section.querySelector('[data-watch-canvas]');
  const controls = section.querySelector('[data-watch-controls]');
  const loading = section.querySelector('[data-watch-loading]');
  const error = section.querySelector('[data-watch-error]');
  let viewer;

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
      const moduleUrl = new URL('assets/js/experience.js?v=6', document.baseURI);
      const { openWatch } = await import(moduleUrl.href);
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
