import { h } from '../core.mjs';
import { TONE_KEYS, SIZES } from '../tokens.mjs';

const STATES = ['default', 'focus', 'invalid', 'disabled'];

// Shared field chrome. Each control only sets its own box model on top.
const fieldCss = (sel, { height = true } = {}) => `
${sel} {
  --_h: 40px;
  --_font: 15px;
  --_border: var(--yui-border);
  display: block;
  width: 100%;
  ${height ? 'height: var(--_h);' : ''}
  padding: ${height ? '0 12px' : '10px 12px'};
  font: inherit;
  font-size: var(--_font);
  color: var(--yui-ink);
  background: var(--yui-surface);
  border: 1px solid var(--_border);
  border-radius: var(--yui-radius-md);
  transition: border-color var(--yui-duration), box-shadow var(--yui-duration), background var(--yui-duration);
}
${sel}::placeholder { color: var(--yui-ink-subtle); }
${sel}:hover:not([disabled]) { border-color: var(--yui-border-strong); }
${sel}:focus, ${sel}:focus-visible { outline: none; border-color: var(--_tone-solid); box-shadow: 0 0 0 3px color-mix(in oklab, var(--_tone-solid) 22%, transparent); }
${sel}[disabled] { background: var(--yui-surface-sunken); color: var(--yui-ink-subtle); cursor: not-allowed; }
${sel}--sm { --_h: 32px; --_font: 13px; }
${sel}--lg { --_h: 48px; --_font: 17px; }
${sel}--focus { border-color: var(--_tone-solid); box-shadow: 0 0 0 3px color-mix(in oklab, var(--_tone-solid) 22%, transparent); }
${sel}--invalid { --_border: var(--yui-danger-solid); }
${sel}--invalid:focus { box-shadow: 0 0 0 3px color-mix(in oklab, var(--yui-danger-solid) 24%, transparent); }
${sel}--disabled { background: var(--yui-surface-sunken); color: var(--yui-ink-subtle); }
`;

const CHOICE_CSS = `
.yui-checkbox, .yui-radio {
  display: inline-flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 15px;
  cursor: pointer;
  color: var(--yui-ink);
}
.yui-checkbox__box, .yui-radio__box {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  margin-block-start: 1px;
  border: 1.5px solid var(--yui-border-strong);
  background: var(--yui-surface);
  transition: background var(--yui-duration), border-color var(--yui-duration), box-shadow var(--yui-duration);
}
.yui-checkbox__box { border-radius: 6px; }
.yui-radio__box { border-radius: 999px; }
.yui-checkbox input, .yui-radio input { position: absolute; opacity: 0; width: 0; height: 0; }
.yui-checkbox input:focus-visible + .yui-checkbox__box,
.yui-radio input:focus-visible + .yui-radio__box { box-shadow: 0 0 0 3px color-mix(in oklab, var(--_tone-solid) 25%, transparent); }
.yui-checkbox--checked .yui-checkbox__box, .yui-radio--checked .yui-radio__box { background: var(--_tone-solid); border-color: var(--_tone-solid); color: var(--_tone-on-solid); }
.yui-checkbox--checked .yui-checkbox__box::after { content: ''; width: 10px; height: 6px; border: 2px solid currentColor; border-block-start: 0; border-inline-end: 0; transform: rotate(-45deg) translate(1px, -1px); }
.yui-radio--checked .yui-radio__box::after { content: ''; width: 8px; height: 8px; border-radius: 999px; background: var(--_tone-on-solid); }
.yui-checkbox--disabled, .yui-radio--disabled { opacity: 0.55; cursor: not-allowed; }
.yui-checkbox--sm, .yui-radio--sm { font-size: 13px; }
.yui-checkbox--sm .yui-checkbox__box, .yui-radio--sm .yui-radio__box { width: 16px; height: 16px; }
.yui-checkbox--lg, .yui-radio--lg { font-size: 17px; }
.yui-checkbox--lg .yui-checkbox__box, .yui-radio--lg .yui-radio__box { width: 24px; height: 24px; }
`;

const SWITCH_CSS = `
.yui-switch { display: inline-flex; align-items: center; gap: 10px; font-size: 15px; cursor: pointer; }
.yui-switch__track {
  position: relative;
  width: 42px;
  height: 24px;
  flex: 0 0 auto;
  border-radius: 999px;
  background: var(--yui-border-strong);
  transition: background var(--yui-duration);
}
.yui-switch__track::after {
  content: '';
  position: absolute;
  inset-block-start: 3px;
  inset-inline-start: 3px;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: #fff;
  box-shadow: var(--yui-shadow-sm);
  transition: transform var(--yui-duration);
}
.yui-switch--on .yui-switch__track { background: var(--_tone-solid); }
.yui-switch--on .yui-switch__track::after { transform: translateX(18px); }
.yui-switch--sm .yui-switch__track { width: 34px; height: 20px; }
.yui-switch--sm .yui-switch__track::after { width: 14px; height: 14px; }
.yui-switch--sm.yui-switch--on .yui-switch__track::after { transform: translateX(14px); }
.yui-switch--lg .yui-switch__track { width: 52px; height: 30px; }
.yui-switch--lg .yui-switch__track::after { width: 24px; height: 24px; }
.yui-switch--lg.yui-switch--on .yui-switch__track::after { transform: translateX(22px); }
.yui-switch--disabled { opacity: 0.5; cursor: not-allowed; }
`;

const SLIDER_CSS = `
.yui-slider { display: grid; gap: 8px; width: 100%; }
.yui-slider__track { position: relative; height: 6px; border-radius: 999px; background: var(--yui-surface-sunken); }
.yui-slider__fill { position: absolute; inset-block: 0; inset-inline-start: 0; border-radius: 999px; background: var(--_tone-solid); }
.yui-slider__thumb {
  position: absolute;
  inset-block-start: 50%;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: var(--yui-surface);
  border: 2px solid var(--_tone-solid);
  transform: translate(-50%, -50%);
  box-shadow: var(--yui-shadow-sm);
}
.yui-slider__label { display: flex; justify-content: space-between; font-size: 13px; color: var(--yui-ink-muted); }
.yui-slider--sm .yui-slider__thumb { width: 14px; height: 14px; }
.yui-slider--lg .yui-slider__thumb { width: 22px; height: 22px; }
.yui-slider--disabled { opacity: 0.5; }
`;

const SEGMENTED_CSS = `
.yui-segmented { display: inline-flex; padding: 4px; gap: 4px; background: var(--yui-surface-sunken); border-radius: var(--yui-radius-md); }
.yui-segmented__item {
  padding: 6px 14px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  color: var(--yui-ink-muted);
  background: none;
  border: 0;
  border-radius: calc(var(--yui-radius-md) - 4px);
  cursor: pointer;
  transition: background var(--yui-duration), color var(--yui-duration);
}
.yui-segmented__item[aria-pressed='true'] { background: var(--yui-surface); color: var(--_tone-fg); box-shadow: var(--yui-shadow-sm); }
.yui-segmented--sm .yui-segmented__item { padding: 4px 10px; font-size: 12px; }
.yui-segmented--lg .yui-segmented__item { padding: 9px 18px; font-size: 15px; }
`;

const FIELD_CSS = `
.yui-field { display: grid; gap: 6px; }
.yui-field__label { font-size: 14px; font-weight: 600; color: var(--yui-ink); }
.yui-field__hint { font-size: 13px; color: var(--yui-ink-muted); }
.yui-field__error { font-size: 13px; color: var(--yui-danger-solid); display: flex; gap: 6px; align-items: center; }
.yui-field--inline { grid-template-columns: 180px 1fr; align-items: center; gap: 16px; }
.yui-field--inline .yui-field__label { margin: 0; }
`;

const UPLOAD_CSS = `
.yui-file-upload {
  display: grid;
  place-items: center;
  gap: 6px;
  padding: 28px;
  text-align: center;
  border: 1.5px dashed var(--yui-border-strong);
  border-radius: var(--yui-radius-lg);
  background: var(--yui-surface-raised);
  color: var(--yui-ink-muted);
  cursor: pointer;
  transition: border-color var(--yui-duration), background var(--yui-duration);
}
.yui-file-upload:hover { border-color: var(--_tone-solid); background: var(--_tone-bg); color: var(--_tone-fg); }
.yui-file-upload__title { font-weight: 600; color: var(--yui-ink); }
.yui-file-upload__meta { font-size: 13px; }
.yui-file-upload--compact { padding: 14px; grid-auto-flow: column; justify-content: center; }
`;

const inputRender = (tag) => (p) =>
  h(tag, {
    class: p.cls(),
    placeholder: p.placeholder || 'you@example.com',
    value: p.value || '',
    disabled: p.state === 'disabled' ? true : undefined,
    'aria-invalid': p.state === 'invalid' ? 'true' : undefined,
  });

export const formSpecs = [
  {
    name: 'Input',
    group: 'Forms',
    axes: { size: SIZES, tone: TONE_KEYS, state: STATES },
    defaults: { size: 'md', tone: 'brand', state: 'default' },
    css: fieldCss('.yui-input'),
    render: inputRender('input'),
  },
  {
    name: 'Textarea',
    group: 'Forms',
    axes: { size: SIZES, tone: TONE_KEYS, state: STATES },
    defaults: { size: 'md', tone: 'brand', state: 'default' },
    css: fieldCss('.yui-textarea', { height: false }) + '\n.yui-textarea { min-height: 96px; resize: vertical; }',
    render: (p) => h('textarea', { class: p.cls(), rows: 3, placeholder: 'Write a note…' }, p.value || ''),
  },
  {
    name: 'Select',
    group: 'Forms',
    axes: { size: SIZES, tone: TONE_KEYS, state: STATES },
    defaults: { size: 'md', tone: 'brand', state: 'default' },
    css: fieldCss('.yui-select') + '\n.yui-select { appearance: none; background-image: linear-gradient(45deg, transparent 50%, currentColor 50%), linear-gradient(135deg, currentColor 50%, transparent 50%); background-position: calc(100% - 18px) 50%, calc(100% - 13px) 50%; background-size: 5px 5px, 5px 5px; background-repeat: no-repeat; padding-inline-end: 34px; }',
    render: (p) =>
      h(
        'select',
        { class: p.cls(), disabled: p.state === 'disabled' ? true : undefined },
        h('option', {}, 'Cairo'),
        h('option', {}, 'Alexandria'),
        h('option', {}, 'Giza'),
      ),
  },
  {
    name: 'Checkbox',
    group: 'Forms',
    axes: { tone: TONE_KEYS, size: SIZES, state: ['unchecked', 'checked', 'disabled'] },
    defaults: { tone: 'brand', size: 'md', state: 'checked' },
    css: CHOICE_CSS,
    render: (p) =>
      h(
        'label',
        { class: p.cls() + (p.state === 'checked' ? ' yui-checkbox--checked' : '') },
        h('input', { type: 'checkbox', checked: p.state === 'checked' ? true : undefined, disabled: p.state === 'disabled' ? true : undefined }),
        h('span', { class: 'yui-checkbox__box', 'aria-hidden': 'true' }),
        h('span', {}, 'Send me the weekly digest'),
      ),
  },
  {
    name: 'Radio',
    group: 'Forms',
    axes: { tone: TONE_KEYS, size: SIZES, state: ['unchecked', 'checked', 'disabled'] },
    defaults: { tone: 'brand', size: 'md', state: 'checked' },
    css: CHOICE_CSS,
    render: (p) =>
      h(
        'label',
        { class: p.cls() + (p.state === 'checked' ? ' yui-radio--checked' : '') },
        h('input', { type: 'radio', name: 'yui-demo', checked: p.state === 'checked' ? true : undefined, disabled: p.state === 'disabled' ? true : undefined }),
        h('span', { class: 'yui-radio__box', 'aria-hidden': 'true' }),
        h('span', {}, 'Pay by card'),
      ),
  },
  {
    name: 'Switch',
    group: 'Forms',
    axes: { tone: TONE_KEYS, size: SIZES, state: ['off', 'on', 'disabled'] },
    defaults: { tone: 'brand', size: 'md', state: 'on' },
    css: SWITCH_CSS,
    render: (p) =>
      h(
        'label',
        { class: p.cls() + (p.state === 'on' ? ' yui-switch--on' : '') + (p.state === 'disabled' ? ' yui-switch--disabled' : '') },
        h('input', { type: 'checkbox', class: 'yui-sr-only', role: 'switch', checked: p.state === 'on' ? true : undefined, disabled: p.state === 'disabled' ? true : undefined }),
        h('span', { class: 'yui-switch__track', 'aria-hidden': 'true' }),
        h('span', {}, 'Accept card payments'),
      ),
  },
  {
    name: 'Slider',
    group: 'Forms',
    axes: { tone: TONE_KEYS, size: SIZES, state: ['enabled', 'disabled'] },
    defaults: { tone: 'brand', size: 'md', state: 'enabled' },
    css: SLIDER_CSS,
    render: (p) =>
      h(
        'div',
        { class: p.cls() + (p.state === 'disabled' ? ' yui-slider--disabled' : '') },
        h('div', { class: 'yui-slider__label' }, h('span', {}, 'Tip'), h('span', {}, '15%')),
        h(
          'div',
          { class: 'yui-slider__track', role: 'slider', 'aria-valuenow': '15', 'aria-valuemin': '0', 'aria-valuemax': '30' },
          h('div', { class: 'yui-slider__fill', style: 'width: 50%' }),
          h('div', { class: 'yui-slider__thumb', style: 'left: 50%' }),
        ),
      ),
  },
  {
    name: 'Field',
    group: 'Forms',
    axes: { layout: ['stacked', 'inline'], state: ['default', 'error', 'success'] },
    defaults: { layout: 'stacked', state: 'default' },
    css: FIELD_CSS,
    render: (p) =>
      h(
        'div',
        { class: p.cls() },
        h('label', { class: 'yui-field__label', for: 'yui-field-demo' }, 'Email address'),
        h('input', { id: 'yui-field-demo', class: 'yui-input yui-input--md yui-input--brand' + (p.state === 'error' ? ' yui-input--invalid' : ''), placeholder: 'you@example.com' }),
        p.state === 'error'
          ? h('span', { class: 'yui-field__error', role: 'alert' }, 'Enter a valid email address')
          : p.state === 'success'
            ? h('span', { class: 'yui-field__hint' }, 'Looks good')
            : h('span', { class: 'yui-field__hint' }, 'We only use this for receipts'),
      ),
  },
  {
    name: 'SearchField',
    group: 'Forms',
    axes: { size: SIZES, state: ['idle', 'filled'] },
    defaults: { size: 'md', state: 'idle' },
    css: fieldCss('.yui-search-field') + '\n.yui-search-field { padding-inline-start: 38px; background-image: radial-gradient(circle at 12px 50%, transparent 5px, currentColor 5.5px, currentColor 6.5px, transparent 7px); background-repeat: no-repeat; background-size: 22px 22px; background-position: 8px 50%; color: var(--yui-ink); }',
    render: (p) => h('input', { class: p.cls(), type: 'search', placeholder: 'Search orders, items, people…', value: p.state === 'filled' ? 'espresso' : '' }),
  },
  {
    name: 'FileUpload',
    group: 'Forms',
    axes: { tone: TONE_KEYS, layout: ['default', 'compact'] },
    defaults: { tone: 'brand', layout: 'default' },
    css: UPLOAD_CSS,
    render: (p) =>
      h(
        'label',
        { class: p.cls() },
        h('span', { class: 'yui-file-upload__title' }, 'Drop a logo here'),
        h('span', { class: 'yui-file-upload__meta' }, 'PNG or SVG, up to 2 MB'),
        h('input', { type: 'file', class: 'yui-sr-only' }),
      ),
  },
  {
    name: 'SegmentedControl',
    base: 'segmented',
    group: 'Forms',
    content: true,
    axes: { tone: TONE_KEYS, size: SIZES },
    defaults: { tone: 'brand', size: 'md' },
    css: SEGMENTED_CSS,
    render: (p) =>
      h(
        'div',
        { class: p.cls(), role: 'group', 'data-yui': 'segmented' },
        h('button', { class: 'yui-segmented__item', type: 'button', 'aria-pressed': 'true' }, 'Daily'),
        h('button', { class: 'yui-segmented__item', type: 'button', 'aria-pressed': 'false' }, 'Weekly'),
        h('button', { class: 'yui-segmented__item', type: 'button', 'aria-pressed': 'false' }, 'Monthly'),
      ),
  },
];
