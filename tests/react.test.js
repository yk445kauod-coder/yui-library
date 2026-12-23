import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import * as esbuild from 'esbuild';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));

function loadComponent(name) {
  const file = path.join(here, '..', 'packages', 'react', 'src', 'components', name + '.tsx');
  const { code } = esbuild.transformSync(fs.readFileSync(file, 'utf8'), {
    loader: 'tsx',
    format: 'cjs',
    jsx: 'automatic',
  });
  const module = { exports: {} };
  new Function('module', 'exports', 'require', code)(module, module.exports, require);
  return module.exports;
}

test('Button renders the variant class and its children', () => {
  const { Button } = loadComponent('Button');
  const html = renderToStaticMarkup(React.createElement(Button, null, 'Save'));
  assert.strictEqual(html, '<button class="yui-btn yui-btn-primary ">Save</button>');
});

test('Button accepts a variant, a custom class and native props', () => {
  const { Button } = loadComponent('Button');
  const html = renderToStaticMarkup(
    React.createElement(Button, { variant: 'outline', className: 'wide', type: 'submit', disabled: true }, 'Send')
  );
  assert.ok(html.includes('yui-btn-outline'));
  assert.ok(html.includes('wide'));
  assert.ok(html.includes('type="submit"'));
  assert.ok(html.includes('disabled'));
});

test('Card renders its header, body and footer', () => {
  const { Card } = loadComponent('Card');
  const html = renderToStaticMarkup(
    React.createElement(Card, null,
      React.createElement(Card.Header, null, 'Title'),
      React.createElement(Card.Body, null, 'Body'),
      React.createElement(Card.Footer, null, 'Footer'))
  );
  assert.ok(html.startsWith('<div class="yui-card ">'));
  assert.ok(html.includes('<div class="yui-card-header ">Title</div>'));
  assert.ok(html.includes('<div class="yui-card-body ">Body</div>'));
  assert.ok(html.includes('<div class="yui-card-footer ">Footer</div>'));
});

test('Container wraps children', () => {
  const { Container } = loadComponent('Container');
  const html = renderToStaticMarkup(React.createElement(Container, null, 'x'));
  assert.strictEqual(html, '<div class="yui-container ">x</div>');
});
