import test from 'node:test';
import assert from 'node:assert';
import { readFile } from 'node:fs/promises';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SPECS, buildCatalog, renderSpec, tokenCss } from '../packages/compiler/index.mjs';
import { specBase } from '../packages/compiler/core.mjs';
import { buildAll } from '../packages/compiler/build.mjs';

const VOID = new Set(['br', 'hr', 'img', 'input', 'meta', 'link']);

// Attribute order differs between the string serialiser and React, so compare
// tag by tag with the attributes sorted.
function normalize(html) {
  return html.replace(/<([a-zA-Z][\w-]*)([^<>]*?)(\/?)>/g, (match, tag, attrs, slash) => {
    const list = (attrs.match(/[^\s=]+(?:="[^"]*")?/g) || [])
      .map((a) => (a.includes('=') ? a : a + '=""'))
      .sort();
    const selfClose = slash === '/' || VOID.has(tag.toLowerCase());
    return '<' + tag + (list.length ? ' ' + list.join(' ') : '') + (selfClose ? ' />' : '>');
  });
}

const { entries, errors } = buildCatalog(SPECS);

await test('the catalog builds without spec errors', () => {
  assert.deepStrictEqual(errors, []);
});

await test('the library ships at least 1000 component variants', () => {
  assert.ok(SPECS.length >= 50, 'expected at least 50 components, got ' + SPECS.length);
  assert.ok(entries.length >= 1000, 'expected at least 1000 variants, got ' + entries.length);
});

await test('every variant renders markup with its component class', () => {
  for (const entry of entries) {
    const spec = SPECS.find((s) => s.name === entry.component);
    const base = specBase(spec);
    assert.ok(entry.html.length > 20, entry.id + ' rendered nothing');
    assert.ok(entry.html.includes(base), entry.id + ' is missing ' + base);
    assert.ok(!entry.html.includes('undefined'), entry.id + ' leaked undefined into markup');
  }
});

await test('React and HTML targets produce the same markup for every variant', () => {
  for (const entry of entries) {
    const spec = SPECS.find((s) => s.name === entry.component);
    const element = renderSpec(spec, entry.state, 'react', React);
    const reactHtml = renderToStaticMarkup(element);
    assert.strictEqual(normalize(reactHtml), normalize(entry.html), entry.id + ' differs between targets');
  }
});

await test('every generated button declares a type and every input is labelled', () => {
  for (const entry of entries) {
    for (const [, attrs] of entry.html.matchAll(/<button([^>]*)>/g)) {
      assert.ok(/type=/.test(attrs), entry.id + ' has a button without a type');
    }
    for (const [, attrs] of entry.html.matchAll(/<input([^>]*)>/g)) {
      const labelled = /aria-label=|id=|placeholder=|type="(checkbox|radio|file|search)"/.test(attrs);
      assert.ok(labelled, entry.id + ' has an unlabelled input: ' + attrs.trim());
    }
  }
});

await test('the stylesheet covers every component and tone modifier', () => {
  const css = tokenCss();
  assert.ok(css.includes('--yui-brand-solid'), 'tokens are missing');
  for (const spec of SPECS) {
    const base = '.' + specBase(spec);
    assert.ok(spec.css.includes(base), spec.name + ' stylesheet does not mention ' + base);
    if (spec.axes && spec.axes.tone) {
      for (const tone of spec.axes.tone) {
        assert.ok(css.includes('--yui-' + tone + '-solid'), 'token for tone ' + tone + ' is missing');
      }
    }
  }
});

await test('the build writes the catalogue, stylesheet and gallery', async () => {
  const result = await buildAll();
  assert.strictEqual(result.components, SPECS.length);
  assert.strictEqual(result.entries, entries.length);

  const catalog = JSON.parse(await readFile('dist/catalog.json', 'utf8'));
  assert.strictEqual(catalog.entries, entries.length);
  assert.strictEqual(catalog.items.length, entries.length);

  const css = await readFile('dist/yui.css', 'utf8');
  assert.ok(css.length > 10000, 'stylesheet is suspiciously small');
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'), 'reduced motion rule is missing');

  const gallery = await readFile('dist/gallery.html', 'utf8');
  assert.ok(gallery.includes('<title>YUI'), 'gallery has no title');
  for (const entry of entries) {
    assert.ok(gallery.includes('id="' + encodeURIComponent(entry.id) + '"'), entry.id + ' is missing from the gallery');
  }
});

await test('the built React bundle exports a component per spec', async () => {
  const mod = await import('../dist/yui-react.js');
  assert.deepStrictEqual(mod.componentNames, SPECS.map((s) => s.name));
  for (const spec of SPECS) {
    assert.strictEqual(typeof mod[spec.name], 'function', spec.name + ' is not exported');
  }
  const html = renderToStaticMarkup(React.createElement(mod.Button, { variant: 'outline', tone: 'danger', size: 'lg' }));
  const expected = entries.find((e) => e.id === 'Button#variant=outline,tone=danger,size=lg').html;
  assert.strictEqual(normalize(html), normalize(expected));
});

await test('the built vanilla bundle renders strings and rejects unknown names', async () => {
  const mod = await import('../dist/yui.js');
  const html = mod.render('Badge', { variant: 'solid', tone: 'danger', size: 'sm' });
  const expected = entries.find((e) => e.id === 'Badge#variant=solid,tone=danger,size=sm').html;
  assert.strictEqual(html, expected);
  assert.throws(() => mod.render('Nope'), /Unknown component/);
});
