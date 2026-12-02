import './showcase.js';
import { initHours } from './hours.js';
import { initContact } from './contact.js';
import { initMap } from './map.js';

const languagePicker = document.querySelector('.lang-switch');
const menuButton = document.querySelector('.menu-button');
const menu = document.getElementById('mobile-menu');
const textPairs = [...document.querySelectorAll('[data-en]')].map(element => ({
  element,
  hu: element.textContent,
  en: element.dataset.en,
}));

const attributePairs = [];
for (const [source, attribute] of [['data-en-aria', 'aria-label'], ['data-en-alt', 'alt'], ['data-en-placeholder', 'placeholder']]) {
  for (const element of document.querySelectorAll('[' + source + ']')) {
    attributePairs.push({element, attribute, hu: element.getAttribute(attribute), en: element.getAttribute(source)});
  }
}

function setLanguage(language) {
  const title = language === 'hu'
    ? 'Diószeghy Péter Órás | Órásműhely Óbudán'
    : 'Péter Diószeghy | Watchmaker in Óbuda, Budapest';
  document.title = title;
  document.documentElement.lang = language;
  for (const pair of textPairs) pair.element.textContent = pair[language];
  for (const pair of attributePairs) pair.element.setAttribute(pair.attribute, pair[language]);
  for (const button of languagePicker.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === language));
  }
  document.dispatchEvent(new CustomEvent('dio-language', {detail: language}));
}

languagePicker.addEventListener('click', event => {
  const button = event.target.closest('button[data-lang]');
  if (!button) return;
  setLanguage(button.dataset.lang);
  try { localStorage.setItem('dio-lang', button.dataset.lang); } catch { /* Storage is optional. */ }
});

function toggleMenu(open) {
  menu.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => toggleMenu(menu.hidden));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) {
    toggleMenu(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (menu.hidden || menuButton.contains(event.target)) return;
  const link = event.target.closest('a[href^="#"]');
  if (menu.contains(link)) {
    const target = document.querySelector(link.hash);
    toggleMenu(false);
    if (target) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({preventScroll: true});
    }
  } else if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('focusin', event => {
  if (!menu.hidden && !menu.contains(event.target) && !menuButton.contains(event.target)) toggleMenu(false);
});
const mobileHeader = matchMedia('(max-width: 930px)');
mobileHeader.addEventListener('change', () => toggleMenu(false));

// Native service disclosures remain usable without scripting, including old bookmarks.
function revealLinkedService() {
  const service = document.getElementById(location.hash.slice(1));
  if (service?.matches('details.service-item')) service.open = true;
}
addEventListener('hashchange', revealLinkedService);
revealLinkedService();
// Map scroll guard: the cover takes wheel and pointer input, so scrolling
// the page past the embedded map never zooms it. A click hands control to
// the map until the pointer leaves the frame, then the cover re-arms.
const mapBox = document.querySelector('.visit-map');
const mapCover = mapBox?.querySelector('.visit-map-cover');
if (mapBox && mapCover) {
  mapCover.addEventListener('click', () => mapBox.classList.add('is-live'));
  mapBox.addEventListener('mouseleave', () => mapBox.classList.remove('is-live'));
  document.addEventListener('touchstart', event => {
    if (!mapBox.contains(event.target)) mapBox.classList.remove('is-live');
  }, {passive: true});
}

languagePicker.hidden = false;
menuButton.hidden = false;
let savedLanguage;
try { savedLanguage = localStorage.getItem('dio-lang'); } catch { /* Keep the Hungarian default. */ }
initContact();
initHours();
initMap();
if (savedLanguage === 'en') setLanguage('en');
