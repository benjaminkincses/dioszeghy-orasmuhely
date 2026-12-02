#!/usr/bin/env node
/* Static pre-flight checks for the Diószeghy site.
   Catches the things that break silently in a single-page build:
   unbalanced markup, broken asset paths, missing translations,
   invalid structured data, CSS brace damage and a malformed 3D model. */
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(resolve(ROOT, p), 'utf8');

const failures = [];
const notes = [];
const fail = msg => failures.push(msg);
const note = msg => notes.push(msg);

/* ------------------------------------------------------------------ HTML */
const html = read('site/index.html');

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const stack = [];
const tagErrors = [];
const tagRe = /<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g;
for (const m of html.matchAll(tagRe)) {
  const [, closing, rawTag, , selfClose] = m;
  const tag = rawTag.toLowerCase();
  if (VOID.has(tag) || selfClose) continue;
  if (!closing) stack.push(tag);
  else if (stack[stack.length - 1] === tag) stack.pop();
  else {
    tagErrors.push(`unexpected </${tag}> (open: ${stack.slice(-4).join(' > ')})`);
    const idx = stack.lastIndexOf(tag);
    if (idx >= 0) stack.length = idx;
  }
}
if (tagErrors.length) tagErrors.slice(0, 5).forEach(fail);
if (stack.length) fail(`unclosed tags: ${stack.slice(-6).join(', ')}`);

const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
const dupIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
if (dupIds.length) fail(`duplicate ids: ${dupIds.join(', ')}`);

/* --------------------------------------------------------------- CSS */
const styleBlocks = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m => m[1]);
/* the page keeps its design system in an external sheet: read that too */
const cssFiles = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)]
  .map(m => m[1])
  .filter(href => /^assets\//.test(href));
for (const file of cssFiles) {
  if (!existsSync(resolve(ROOT, 'site', file.split(/[?#]/)[0]))) fail(`missing stylesheet: ${file}`);
  else styleBlocks.push(read('site/' + file.split(/[?#]/)[0]));
}
let cssMissing = 0;
for (const css of styleBlocks) {
  const stripped = css.replace(/"[^"]*"/g, '""').replace(/'[^']*'/g, "''").replace(/\/\*[\s\S]*?\*\//g, '');
  const open = (stripped.match(/{/g) || []).length;
  const close = (stripped.match(/}/g) || []).length;
  if (open !== close) { fail(`CSS brace mismatch (${open} open vs ${close} close)`); break; }
}
// rules that reference a class the page never uses (typos, dead styling)
const cssText = styleBlocks.join('\n');
const classAttrs = [...html.matchAll(/class="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/)).filter(Boolean);
const usedClasses = new Set(classAttrs);
const cssClasses = new Set([...cssText.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)].map(m => m[1]));
const stateClasses = new Set(['on', 'off', 'open', 'in', 'js', 'loaded', 'show', 'playing', 'scrolled', 'menu-open', 'exp-narrow', 'sr-only', 'today', 'w3', 'org', 'clippy']);
const unstyled = [...usedClasses].filter(c => !cssClasses.has(c) && !c.startsWith('fa'));
if (unstyled.length) note(`classes without CSS rules: ${unstyled.join(', ')}`);
void cssMissing;

/* ------------------------------------------------------------ assets */
const styleText = styleBlocks.join('\n');
const refs = new Set();
for (const m of html.matchAll(/(?:src|href|poster|imagesrcset|srcset)="([^"]+)"/g)) {
  for (const part of m[1].split(',')) {
    const url = part.trim().split(/\s+/)[0];
    if (!/^(assets\/|\.\/)/.test(url)) continue;
    refs.add(url);
  }
}
for (const m of styleText.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)) {
  const url = m[2].trim();
  if (/^(assets\/|\.\/)/.test(url)) refs.add(url);
}
for (const ref of refs) {
  const file = ref.split(/[?#]/)[0];   // ?v= cache-busting is not part of the path
  if (!existsSync(resolve(ROOT, 'site', file))) fail(`missing asset: ${ref}`);
}

/* ------------------------------------------------------- translations */
const ui = read('src/ui.js');
const dictStart = ui.indexOf('var I18N = ');
const dictEnd = ui.indexOf('var HTML_KEYS');
if (dictStart < 0 || dictEnd < 0) fail('cannot locate the I18N dictionary in src/ui.js');
else {
  const rawDict = ui.slice(dictStart + 'var I18N = '.length, dictEnd);
  const literal = rawDict.slice(0, rawDict.lastIndexOf('}') + 1);
  let dict;
  try {
    dict = new Function(`return (${literal});`)();
  } catch (e) {
    fail(`I18N dictionary is not valid JS: ${e.message}`);
  }
  if (dict) {
    const langs = Object.keys(dict);
    if (!langs.includes('hu') || !langs.includes('en')) fail(`expected hu+en dictionaries, found ${langs.join(', ')}`);
    const used = [...new Set(['data-i18n', 'data-i18n-html', 'data-i18n-aria', 'data-i18n-ph']
      .flatMap(attr => [...html.matchAll(new RegExp(attr + '="([^"]+)"', 'g'))].map(m => m[1])))];
    for (const lang of langs) {
      const missing = used.filter(k => !dict[lang][k]);
      if (missing.length) fail(`${lang}: missing ${missing.length} translations (${missing.slice(0, 6).join(', ')})`);
    }
    // keys rendered as HTML must really contain markup, plain keys must not
    const htmlKeys = [...html.matchAll(/data-i18n-html="([^"]+)"/g)].map(m => m[1]);
    for (const k of htmlKeys) {
      if (!/<[a-z]/.test(dict.hu[k] || '')) fail(`data-i18n-html used for plain text key: ${k}`);
    }
    const emDash = Object.entries(dict.hu).filter(([, v]) => /—/.test(v)).map(([k]) => k);
    if (emDash.length) fail(`em dash in Hungarian copy: ${emDash.join(', ')}`);
    const hu = Object.keys(dict.hu || {}), en = Object.keys(dict.en || {});
    const drift = [...hu.filter(k => !en.includes(k)), ...en.filter(k => !hu.includes(k))];
    if (drift.length) fail(`translation keys out of sync: ${drift.slice(0, 6).join(', ')}`);
    note(`${used.length} translated strings across ${langs.length} languages`);
  }
}

/* ------------------------------------------------------ structured data */
const ldJson = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (!ldJson.length) fail('no JSON-LD structured data found');
ldJson.forEach((block, i) => {
  try {
    const data = JSON.parse(block);
    const types = (data['@graph'] || [data]).map(n => n['@type']).flat();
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
