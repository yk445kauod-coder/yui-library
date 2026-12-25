import test from 'node:test';
import assert from 'node:assert';
import { JSDOM } from 'jsdom';
import { SPECS, renderSpec } from '../packages/compiler/index.mjs';
import { init } from '../packages/compiler/behaviors.mjs';

// The behaviours touch document for outside-click and Escape, so each mount
// swaps in the DOM under test and wires that document.
function mount(name, props = {}) {
  const spec = SPECS.find((s) => s.name === name);
  assert.ok(spec, 'unknown component ' + name);
  const dom = new JSDOM('<!doctype html><body>' + renderSpec(spec, props, 'html') + '</body>');
  global.document = dom.window.document;
  global.CustomEvent = dom.window.CustomEvent;
  init(dom.window.document);
  return dom.window.document;
}

const click = (node) => node.dispatchEvent(new global.document.defaultView.MouseEvent('click', { bubbles: true }));
const key = (node, k) => node.dispatchEvent(new global.document.defaultView.KeyboardEvent('keydown', { key: k, bubbles: true }));

await test('tabs show one panel and switch on click', () => {
  const doc = mount('Tabs');
  const tabs = doc.querySelectorAll('[role="tab"]');
  const panels = doc.querySelectorAll('[role="tabpanel"]');
  assert.strictEqual(tabs.length, 3);
  assert.strictEqual(panels.length, 3);
  assert.strictEqual(tabs[0].getAttribute('aria-selected'), 'true');
  assert.strictEqual(panels[0].hidden, false);
  assert.strictEqual(panels[1].hidden, true);
  assert.strictEqual(tabs[0].getAttribute('aria-controls'), panels[0].id);

  click(tabs[1]);
  assert.strictEqual(tabs[1].getAttribute('aria-selected'), 'true');
  assert.strictEqual(tabs[0].getAttribute('aria-selected'), 'false');
  assert.strictEqual(panels[1].hidden, false);
  assert.strictEqual(panels[0].hidden, true);

  key(tabs[1], 'ArrowRight');
  assert.strictEqual(tabs[2].getAttribute('aria-selected'), 'true');
});

await test('accordion expands and collapses a panel', () => {
  const doc = mount('Accordion');
  const heads = doc.querySelectorAll('[data-yui-accordion-trigger]');
  const first = doc.getElementById(heads[0].getAttribute('aria-controls'));
  const second = doc.getElementById(heads[1].getAttribute('aria-controls'));
  assert.strictEqual(first.hidden, false);
  assert.strictEqual(second.hidden, true);

  click(heads[1]);
  assert.strictEqual(heads[1].getAttribute('aria-expanded'), 'true');
  assert.strictEqual(second.hidden, false);

  click(heads[1]);
  assert.strictEqual(heads[1].getAttribute('aria-expanded'), 'false');
  assert.strictEqual(second.hidden, true);
});

await test('menu opens on click and closes on Escape', () => {
  const doc = mount('Menu');
  const trigger = doc.querySelector('[data-yui-trigger]');
  const panel = doc.querySelector('[data-yui-menu]');
  assert.strictEqual(panel.hidden, true);
  assert.strictEqual(trigger.getAttribute('aria-expanded'), 'false');

  click(trigger);
  assert.strictEqual(panel.hidden, false);
  assert.strictEqual(trigger.getAttribute('aria-expanded'), 'true');

  key(panel, 'Escape');
  assert.strictEqual(panel.hidden, true);
  assert.strictEqual(trigger.getAttribute('aria-expanded'), 'false');
});

await test('modal opens, traps focus, closes on Escape and restores focus', () => {
  const doc = mount('Modal');
  const opener = doc.querySelector('[data-yui-open]');
  const dialog = doc.querySelector('[data-yui-dialog]');
  const backdrop = doc.querySelector('[data-yui-backdrop]');
  assert.strictEqual(dialog.hidden, true);
  assert.strictEqual(backdrop.hidden, true);

  opener.focus();
  click(opener);
  assert.strictEqual(dialog.hidden, false);
  assert.strictEqual(backdrop.hidden, false);
  assert.strictEqual(doc.querySelector('[role="dialog"]').getAttribute('aria-modal'), 'true');
  assert.ok(dialog.contains(doc.activeElement), 'focus should move into the dialog');

  key(dialog.querySelector('[role="dialog"]'), 'Escape');
  assert.strictEqual(dialog.hidden, true);
  assert.strictEqual(doc.activeElement, opener);
});

await test('toast dismiss removes the toast', () => {
  const doc = mount('Toast');
  const toast = doc.querySelector('[data-yui="toast"]');
  assert.ok(toast);
  click(toast.querySelector('[data-yui-dismiss]'));
  assert.strictEqual(doc.querySelector('[data-yui="toast"]'), null);
});

await test('command palette filters items as you type', () => {
  const doc = mount('CommandPalette');
  const input = doc.querySelector('[data-yui-filter]');
  const items = () => Array.from(doc.querySelectorAll('[data-yui-item]')).filter((i) => !i.hidden);
  assert.strictEqual(items().length, 3);

  input.value = 'refund';
  input.dispatchEvent(new global.document.defaultView.Event('input', { bubbles: true }));
  assert.deepStrictEqual(items().map((i) => i.querySelector('span').textContent), ['Refund #1039']);

  input.value = 'zzz';
  input.dispatchEvent(new global.document.defaultView.Event('input', { bubbles: true }));
  assert.strictEqual(items().length, 0);
  assert.strictEqual(doc.querySelector('[data-yui-empty]').hidden, false);
});

await test('segmented control keeps one option pressed', () => {
  const doc = mount('SegmentedControl');
  const buttons = doc.querySelectorAll('[aria-pressed]');
  click(buttons[1]);
  assert.strictEqual(buttons[1].getAttribute('aria-pressed'), 'true');
  assert.strictEqual(buttons[0].getAttribute('aria-pressed'), 'false');
});

await test('callers can replace the demo copy', () => {
  const button = renderSpec(SPECS.find((s) => s.name === 'Button'), { children: 'Ship it' }, 'html');
  assert.ok(button.includes('Ship it'));
  assert.ok(!button.includes('Save changes'));

  const badge = renderSpec(SPECS.find((s) => s.name === 'Badge'), { children: '3 left' }, 'html');
  assert.ok(badge.includes('3 left'));

  const toast = renderSpec(SPECS.find((s) => s.name === 'Toast'), { children: 'Saved to drafts.' }, 'html');
  assert.ok(toast.includes('Saved to drafts.'));
});

await test('callers can pass attributes and an id', () => {
  const html = renderSpec(SPECS.find((s) => s.name === 'Button'), { props: { id: 'save', 'aria-label': 'Save' } }, 'html');
  assert.ok(html.includes('id="save"'));
  assert.ok(html.includes('aria-label="Save"'));
});
