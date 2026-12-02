#!/usr/bin/env node
/* Static pre-flight checks for the Diószeghy site.
   Catches the things that break silently in a single-page build:
   unbalanced markup, broken asset paths, missing translations,
   invalid structured data, CSS brace damage and a malformed 3D model. */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(resolve(ROOT, p), 'utf8');

const failures = [];
const notes = [];
const fail = msg => failures.push(msg);
const note = msg => notes.push(msg);

/* ------------------------------------------------------------------ HTML */
const html = read('site/index.html');

const SITE = resolve(ROOT, 'site');
const INDEX = resolve(SITE, 'index.html');
const PAGE_URL = new URL('https://benjaminkincses.github.io/dioszeghy-orasmuhely/');
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const stack = [];
const elements = [];
const ids = new Set();
const markup = html.replace(/<!--[\s\S]*?-->|(<(script|style)\b[^>]*>)([\s\S]*?)(<\/\2\s*>)/gi,
  (whole, start, tag, body, close) => start ? start + ' '.repeat(body.length) + close : ' '.repeat(whole.length));
const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g;
const attrRe = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>`=]+)))?/g;
for (const match of markup.matchAll(tagRe)) {
  const [, closing, rawTag, rawAttrs, selfClose] = match;
  const tag = rawTag.toLowerCase();
  if (closing) {
    if (stack.at(-1)?.tag !== tag) {
      fail(`unexpected </${tag}> (open: ${stack.slice(-4).map(el => el.tag).join(' > ')})`);
      continue;
    }
    const el = stack.pop();
    el.body = html.slice(el.start, match.index);
    continue;
  }
  const attrs = new Map();
  for (const [, name, double, single, plain] of rawAttrs.matchAll(attrRe)) {
    const key = name.toLowerCase();
    if (attrs.has(key)) fail(`duplicate ${key} on <${tag}>`);
    attrs.set(key, double ?? single ?? plain ?? '');
  }
  const id = attrs.get('id');
  if (id) {
    if (ids.has(id)) fail(`duplicate id: ${id}`);
    ids.add(id);
  }
  const el = { tag, attrs, body: '', start: match.index + match[0].length };
  elements.push(el);
  if (!VOID.has(tag) && !selfClose) stack.push(el);
}
if (stack.length) fail(`unclosed tags: ${stack.map(el => el.tag).slice(-6).join(', ')}`);

/* ------------------------------------------------------------ assets */
const styleBlocks = [];
const rel = (el, name) => (el.attrs.get('rel') || '').toLowerCase().split(/\s+/).includes(name);
function checkReference(ref, source, checkFragment = false) {
  if (!ref) return;
  let url, file, fragment;
  try {
    const sourceUrl = new URL(relative(SITE, source).split(sep).join('/'), PAGE_URL);
    url = new URL(ref.replace(/&amp;/g, '&'), sourceUrl);
    if (url.origin !== PAGE_URL.origin) return;
    if (!url.pathname.startsWith(PAGE_URL.pathname)) {
      fail(`reference outside project site: ${ref} (${relative(SITE, source)})`);
      return;
    }
    const path = decodeURIComponent(url.pathname.slice(PAGE_URL.pathname.length));
    file = resolve(SITE, path.endsWith('/') || !path ? path + 'index.html' : path);
    fragment = decodeURIComponent(url.hash.slice(1));
  } catch {
    fail(`invalid URL: ${ref} (${relative(SITE, source)})`);
    return;
  }
  if (!existsSync(file)) fail(`missing asset: ${ref} (${relative(SITE, source)})`);
  if (checkFragment && file === INDEX && fragment && !ids.has(fragment)) fail(`missing fragment: #${fragment}`);
  return file;
}
function isWatchFile(ref) {
  return /(?:^|\/)(?:experience\.js|watch\.glb)(?:[?#]|$)/i.test(ref);
}
for (const el of elements) {
  const { tag, attrs } = el;
  for (const name of ['src', 'href', 'xlink:href', 'poster', 'srcset', 'imagesrcset']) {
    if (!attrs.has(name)) continue;
    const value = attrs.get(name);
    const urls = name.endsWith('srcset') ? value.split(',').map(part => part.trim().split(/\s+/)[0]) : [value];
    for (const url of urls) {
      const file = checkReference(url, INDEX, name.endsWith('href'));
      if (isWatchFile(url) && (['src', 'poster', 'srcset', 'imagesrcset'].includes(name) ||
          tag === 'link' && ['preload', 'modulepreload', 'prefetch'].some(key => rel(el, key)))) {
        fail(`3D must load on request: ${url}`);
      }
      if (file && tag === 'link' && name === 'href' && rel(el, 'stylesheet') && existsSync(file)) {
        styleBlocks.push({ source: file, css: readFileSync(file, 'utf8') });
      }
    }
  }
  if (tag === 'style') styleBlocks.push({ source: INDEX, css: el.body });
  if (attrs.has('style')) styleBlocks.push({ source: INDEX, css: attrs.get('style') });
}

/* --------------------------------------------------------------- CSS */
for (const { source, css } of styleBlocks) {
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const stripped = rules.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '');
  const open = (stripped.match(/{/g) || []).length;
  const close = (stripped.match(/}/g) || []).length;
  if (open !== close) fail(`CSS brace mismatch in ${relative(SITE, source)} (${open} open vs ${close} close)`);
  for (const [, double, single, plain] of rules.matchAll(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^)]*?))\s*\)/gi)) {
    const url = (double ?? single ?? plain).trim();
    checkReference(url, source);
    if (isWatchFile(url)) fail(`3D must load on request: ${url}`);
  }
}
const cssText = styleBlocks.map(block => block.css).join('\n');
const usedClasses = new Set(elements.flatMap(el => (el.attrs.get('class') || '').split(/\s+/)).filter(Boolean));
const cssClasses = new Set([...cssText.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)].map(m => m[1]));
const unstyled = [...usedClasses].filter(c => !cssClasses.has(c) && !c.startsWith('fa'));
if (unstyled.length) note(`classes without CSS rules: ${unstyled.join(', ')}`);

/* ------------------------------------------------------- translations */
if (elements.find(el => el.tag === 'html')?.attrs.get('lang') !== 'hu') fail('default page language must be Hungarian');
const pairs = { 'data-en-aria': 'aria-label', 'data-en-alt': 'alt', 'data-en-placeholder': 'placeholder' };
let translations = 0;
for (const { tag, attrs, body } of elements) {
  if (attrs.has('data-en')) {
    const text = body.replace(/<[^>]*>/g, '').trim();
    if (!text || !attrs.get('data-en').trim()) fail(`missing Hungarian or English text on <${tag}>`);
    if ((text + attrs.get('data-en')).includes('\u2014')) fail(`em dash in bilingual text on <${tag}>`);
    translations++;
  }
  for (const [en, hu] of Object.entries(pairs)) {
    if (attrs.has(en)) {
      if (!attrs.get(hu)?.trim() || !attrs.get(en).trim()) fail(`missing ${hu} or ${en} on <${tag}>`);
      translations++;
    } else if (attrs.get(hu)?.trim()) {
      // Brand names and language selectors keep their own names in either locale.
      const fixedName = hu === 'aria-label' && (attrs.has('data-lang') || attrs.get(hu) === 'Diószeghy Péter Órás');
      if (!fixedName) fail(`missing ${en} on <${tag}>`);
    }
  }
}
if (!translations) fail('no English translations found');
else note(`${translations} bilingual text and attribute pairs`);

/* ------------------------------------------------------ structured data */
const ldJson = elements.filter(el => el.tag === 'script' && el.attrs.get('type') === 'application/ld+json');
if (!ldJson.length) fail('no JSON-LD structured data found');
ldJson.forEach(({ body }, i) => {
  try {
    const data = JSON.parse(body);
    const types = (data['@graph'] || [data]).flatMap(node => node['@type'] || []);
    if (!types.length) fail(`JSON-LD #${i + 1} has no entity types`);
    note(`JSON-LD #${i + 1}: ${types.join(', ')}`);
  } catch (e) {
    fail(`JSON-LD #${i + 1} is invalid: ${e.message}`);
  }
});

/* --------------------------------------------------------- 3D model */
try {
  const glb = readFileSync(resolve(ROOT, 'site/assets/watch.glb'));
  if (glb.readUInt32LE(0) !== 0x46546c67) fail('watch.glb is not a GLB file');
  const jsonLength = glb.readUInt32LE(12);
  const model = JSON.parse(glb.subarray(20, 20 + jsonLength).toString('utf8'));
  const required = model.extensionsRequired || [];
  if (!required.includes('EXT_meshopt_compression')) note('watch.glb is not meshopt-compressed');
  const variants = model.extensions?.KHR_materials_variants?.variants?.map(v => v.name) || [];
  if (variants.length < 2) fail('watch.glb exposes fewer than two material variants');
  const names = (model.nodes || []).map(n => n.name).filter(Boolean);
  // the exploded view drives these nodes by name
  const expected = ['Glass Face', 'Bezel Frame', 'Button Metal', 'Button Plastic', 'Hands', 'Watch Face', 'Backplate Khronos', 'Band Plastic', 'Band Carbon Fiber', 'Clasp DGG'];
  const missingNodes = expected.filter(n => !names.includes(n));
  if (missingNodes.length) fail(`exploded view nodes missing from watch.glb: ${missingNodes.join(', ')}`);
  note(`watch.glb: ${(glb.length / 1024 / 1024).toFixed(2)} MB, ${variants.length} variants (${variants.join(', ')})`);
} catch (e) {
  fail(`cannot read watch.glb: ${e.message}`);
}

/* ------------------------------------------------------------ report */
for (const n of notes) console.log(`  · ${n}`);
if (failures.length) {
  console.error(`\n✗ ${failures.length} problem(s):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log('\n✓ all checks passed');
