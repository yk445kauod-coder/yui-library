import test from 'node:test';
import assert from 'node:assert';

function installDom() {
  const attributes = {};
  const store = new Map();

  globalThis.localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
  };
  globalThis.document = {
    documentElement: {
      setAttribute: (name, value) => {
        attributes[name] = value;
      },
      getAttribute: (name) => attributes[name] ?? null,
    },
  };

  return { attributes, store };
}

test('setTheme writes the attribute and remembers the choice', async () => {
  const { attributes, store } = installDom();
  const { default: YUI } = await import('../packages/vanilla/yui.js');

  YUI.setTheme('dark');

  assert.strictEqual(attributes['data-theme'], 'dark');
  assert.strictEqual(store.get('yui-theme'), 'dark');
});

test('init restores the stored theme', async () => {
  const { attributes, store } = installDom();
  store.set('yui-theme', 'dark');
  const { default: YUI } = await import('../packages/vanilla/yui.js');

  YUI.init();

  assert.strictEqual(attributes['data-theme'], 'dark');
});

test('init falls back to light when nothing is stored', async () => {
  const { attributes } = installDom();
  const { default: YUI } = await import('../packages/vanilla/yui.js');

  YUI.init();

  assert.strictEqual(attributes['data-theme'], 'light');
});
