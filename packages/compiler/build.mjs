import { mkdir, writeFile, rm } from 'node:fs/promises';
import { build as esbuild } from 'esbuild';
import { SPECS, GROUPS, buildCatalog, tokenCss, toneRules, RESET_CSS } from './index.mjs';
import { specBase, renderSpec } from './core.mjs';

const OUT = 'dist';

function stylesheet(specs) {
  const parts = [tokenCss(), RESET_CSS];
  for (const spec of specs) {
    parts.push(spec.css.trim());
    if (spec.axes && spec.axes.tone) parts.push(toneRules('.' + specBase(spec)));
  }
  return parts.join('\n\n') + '\n';
}

// The gallery opens with a composition built from the same specs, so the first
// screen shows the parts working together instead of a wall of isolated boxes.
function showcase(specs) {
  const pick = (name, state = {}) => {
    const spec = specs.find((s) => s.name === name);
    return renderSpec(spec, state, 'html');
  };
  return `
<section class="showcase">
  <div class="showcase__frame">
    ${pick('Navbar', { variant: 'plain', tone: 'brand' })}
    <div class="showcase__body">
      ${pick('Hero', { variant: 'gradient', tone: 'brand' })}
      <div class="showcase__row">
        ${pick('Button', { variant: 'solid', tone: 'brand' })}
        ${pick('Button', { variant: 'soft', tone: 'info' })}
        ${pick('Button', { variant: 'outline', tone: 'neutral' })}
        ${pick('Button', { variant: 'ghost', tone: 'danger' })}
        ${pick('Badge', { variant: 'solid', tone: 'success' })}
        ${pick('Badge', { variant: 'soft', tone: 'warning' })}
        ${pick('AvatarGroup', { size: 'md' })}
      </div>
      <div class="showcase__grid">
        ${pick('Stat', { trend: 'up', tone: 'brand', variant: 'plain' })}
        ${pick('Stat', { trend: 'down', tone: 'accent', variant: 'accent' })}
        ${pick('Stat', { trend: 'flat', tone: 'neutral', variant: 'plain' })}
      </div>
      <div class="showcase__grid">
        ${pick('Card', { variant: 'elevated', tone: 'neutral' })}
        ${pick('Card', { variant: 'soft', tone: 'brand' })}
        ${pick('Card', { variant: 'interactive', tone: 'success' })}
      </div>
      <div class="showcase__grid">
        ${pick('Field', { layout: 'stacked', state: 'error' })}
        <div class="showcase__stack">
          ${pick('Input', { size: 'md', tone: 'brand', state: 'default' })}
          ${pick('Switch', { tone: 'success', size: 'md', state: 'on' })}
          ${pick('Progress', { tone: 'brand', size: 'md', variant: 'striped' })}
        </div>
      </div>
      ${pick('Table', { tone: 'neutral', variant: 'striped' })}
    </div>
  </div>
</section>`;
}

function gallery(entries, groups) {
  const byGroup = new Map();
  for (const entry of entries) {
    if (!byGroup.has(entry.group)) byGroup.set(entry.group, []);
    byGroup.get(entry.group).push(entry);
  }
  const sections = [...byGroup.entries()]
    .map(([group, list]) => {
      const cards = list
        .map((e) => {
          const label = Object.entries(e.state).map(([k, v]) => k + '=' + v).join(' ');
          return '<figure class="cell" id="' + encodeURIComponent(e.id) + '"><div class="demo">' + e.html + '</div><figcaption>' + e.component + (label ? ' <span>' + label + '</span>' : '') + '</figcaption></figure>';
        })
        .join('\n');
      return '<section id="' + group.toLowerCase() + '"><h2>' + group + '</h2><div class="grid">' + cards + '</div></section>';
    })
    .join('\n');
  const nav = groups.map((g) => '<a href="#' + g.toLowerCase() + '">' + g + '</a>').join('');
  return `<!doctype html>
<html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>YUI \u2014 ${entries.length} component variants</title><link rel="stylesheet" href="yui.css">
<style>
body { margin: 0; }
header.top { position: sticky; inset-block-start: 0; z-index: 10; display: flex; gap: 16px; align-items: center; justify-content: space-between; padding: 12px 20px; background: color-mix(in oklab, var(--yui-surface) 92%, transparent); backdrop-filter: blur(8px); border-block-end: 1px solid var(--yui-border); }
header.top h1 { margin: 0; font-size: 16px; font-weight: 750; }
header.top nav { display: flex; gap: 6px; flex-wrap: wrap; }
header.top nav a { font-size: 13px; color: var(--yui-ink-muted); text-decoration: none; padding: 4px 8px; border-radius: 6px; }
header.top nav a:hover { background: var(--yui-surface-sunken); color: var(--yui-ink); }
main { padding: 24px 20px 80px; max-width: 1400px; margin-inline: auto; }
section { margin-block-end: 48px; }
section h2 { font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--yui-ink-subtle); margin: 0 0 16px; }
.grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); }
.cell { margin: 0; padding: 16px; border: 1px solid var(--yui-border); border-radius: var(--yui-radius-md); background: var(--yui-surface); display: grid; gap: 12px; align-content: start; }
.cell .demo { display: grid; place-items: center; min-height: 72px; }
.cell figcaption { font-size: 11px; font-family: var(--yui-font-mono); color: var(--yui-ink-subtle); }
.cell figcaption span { color: var(--yui-ink-muted); }
.showcase { margin-block-end: 56px; }
.showcase__frame { border: 1px solid var(--yui-border); border-radius: 20px; overflow: hidden; box-shadow: var(--yui-shadow-lg); }
.showcase__body { display: grid; gap: 24px; padding: 24px; }
.showcase__row { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
.showcase__grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); align-items: start; }
.showcase__stack { display: grid; gap: 16px; align-content: start; }
</style></head>
<body><header class="top"><h1>YUI \u00b7 ${entries.length} variants</h1><nav>${nav}</nav><button class="yui-button yui-button--soft yui-button--neutral yui-button--sm" id="theme" type="button">Dark</button></header>
<main>${showcase(SPECS)}${sections}</main>
<script>
document.getElementById('theme').addEventListener('click', (e) => {
  const root = document.documentElement;
  const dark = root.getAttribute('data-theme') === 'dark';
  root.setAttribute('data-theme', dark ? 'light' : 'dark');
  e.target.textContent = dark ? 'Dark' : 'Light';
});
</script></body></html>`;
}

export async function buildAll() {
  const { entries, errors } = buildCatalog(SPECS);
  if (errors.length) {
    throw new Error('spec errors:\n' + errors.join('\n'));
  }
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });

  const css = stylesheet(SPECS);
  await writeFile(OUT + '/yui.css', css);
  await writeFile(OUT + '/catalog.json', JSON.stringify({ components: SPECS.length, entries: entries.length, groups: GROUPS, items: entries }, null, 2));
  const galleryHtml = gallery(entries, GROUPS);
  await writeFile(OUT + '/gallery.html', galleryHtml);
  // Pages serves the gallery as the site root.
  await writeFile(OUT + '/index.html', galleryHtml);

  const reactEntry = OUT + '/.react-entry.js';
  const vanillaEntry = OUT + '/.vanilla-entry.js';
  const names = SPECS.map((s) => s.name);
  await writeFile(
    reactEntry,
    `import React from 'react';
import { createRegistry } from '../packages/compiler/runtime.mjs';
import { SPECS } from '../packages/compiler/index.mjs';
const registry = createRegistry(SPECS, React);
export const components = registry;
export const componentNames = ${JSON.stringify(names)};
${names.map((n) => `export const ${n} = registry['${n}'];`).join('\n')}
`,
  );
  await writeFile(
    vanillaEntry,
    `import { SPECS } from '../packages/compiler/index.mjs';
import { renderSpec } from '../packages/compiler/core.mjs';
const byName = Object.fromEntries(SPECS.map((s) => [s.name, s]));
export const componentNames = ${JSON.stringify(names)};
export function render(name, props = {}) {
  const spec = byName[name];
  if (!spec) throw new Error('Unknown component: ' + name);
  return renderSpec(spec, props, 'html');
}
export function mount(target, name, props = {}) {
  if (!target) throw new Error('mount() needs a DOM element');
  target.innerHTML = render(name, props);
  return target;
}
export function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('yui-theme', theme); } catch (e) {}
}
export function init() {
  let saved = 'light';
  try { saved = localStorage.getItem('yui-theme') || 'light'; } catch (e) {}
  setTheme(saved);
  return saved;
}
export default { render, mount, setTheme, init, componentNames };
`,
  );

  await esbuild({
    entryPoints: [reactEntry],
    outfile: OUT + '/yui-react.js',
    bundle: true,
    format: 'esm',
    external: ['react'],
    jsx: 'automatic',
    logLevel: 'warning',
  });
  await esbuild({
    entryPoints: [vanillaEntry],
    outfile: OUT + '/yui.js',
    bundle: true,
    format: 'esm',
    logLevel: 'warning',
  });
  await rm(reactEntry, { force: true });
  await rm(vanillaEntry, { force: true });

  return { components: SPECS.length, entries: entries.length, css };
}
