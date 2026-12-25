import { h } from '../core.mjs';
import { TONE_KEYS, SIZES } from '../tokens.mjs';

const BUTTON_CSS = `
.yui-button {
  --_pad: 0 18px;
  --_h: 40px;
  --_font: 15px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: var(--_h);
  padding: var(--_pad);
  font: inherit;
  font-size: var(--_font);
  font-weight: 600;
  line-height: 1;
  border: 1px solid transparent;
  border-radius: var(--yui-radius-md);
  background: none;
  color: inherit;
  cursor: pointer;
  text-decoration: none;
  transition: background var(--yui-duration), border-color var(--yui-duration), color var(--yui-duration), box-shadow var(--yui-duration), transform var(--yui-duration-fast);
}
.yui-button:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--yui-surface), 0 0 0 5px var(--_tone-solid, var(--yui-focus)); }
.yui-button:active { transform: translateY(1px); }
.yui-button[disabled], .yui-button[aria-disabled='true'] { opacity: 0.5; cursor: not-allowed; transform: none; }
.yui-button--sm { --_h: 32px; --_pad: 0 12px; --_font: 13px; border-radius: var(--yui-radius-sm); }
.yui-button--lg { --_h: 48px; --_pad: 0 24px; --_font: 17px; }
.yui-button--solid { background: var(--_tone-solid); color: var(--_tone-on-solid); }
.yui-button--solid:hover:not([disabled]) { background: var(--_tone-solid-hover); }
.yui-button--soft { background: var(--_tone-bg); color: var(--_tone-fg); }
.yui-button--soft:hover:not([disabled]) { background: color-mix(in oklab, var(--_tone-bg) 70%, var(--_tone-border)); }
.yui-button--outline { border-color: var(--_tone-border); color: var(--_tone-fg); }
.yui-button--outline:hover:not([disabled]) { background: var(--_tone-bg); border-color: var(--_tone-solid); }
.yui-button--ghost { color: var(--_tone-fg); }
.yui-button--ghost:hover:not([disabled]) { background: var(--_tone-bg); }
.yui-button--link { height: auto; padding: 0; color: var(--_tone-fg); text-decoration: underline; text-underline-offset: 3px; }
.yui-button--link:hover:not([disabled]) { color: var(--_tone-solid-hover); }
`;

const ICON_BUTTON_CSS = `
.yui-icon-button {
  --_size: 40px;
  display: inline-grid;
  place-items: center;
  width: var(--_size);
  height: var(--_size);
  padding: 0;
  font: inherit;
  font-size: 18px;
  border: 1px solid transparent;
  border-radius: var(--yui-radius-md);
  background: none;
  color: inherit;
  cursor: pointer;
  transition: background var(--yui-duration), color var(--yui-duration), box-shadow var(--yui-duration);
}
.yui-icon-button:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--yui-surface), 0 0 0 5px var(--_tone-solid, var(--yui-focus)); }
.yui-icon-button[disabled] { opacity: 0.5; cursor: not-allowed; }
.yui-icon-button--sm { --_size: 32px; font-size: 15px; border-radius: var(--yui-radius-sm); }
.yui-icon-button--lg { --_size: 48px; font-size: 22px; }
.yui-icon-button--solid { background: var(--_tone-solid); color: var(--_tone-on-solid); }
.yui-icon-button--soft { background: var(--_tone-bg); color: var(--_tone-fg); }
.yui-icon-button--outline { border-color: var(--_tone-border); color: var(--_tone-fg); }
.yui-icon-button--ghost { color: var(--_tone-fg); }
.yui-icon-button--ghost:hover:not([disabled]) { background: var(--_tone-bg); }
.yui-icon-button--round { border-radius: var(--yui-radius-pill); }
`;

const BUTTON_GROUP_CSS = `
.yui-button-group { display: inline-flex; }
.yui-button-group > .yui-button, .yui-button-group > .yui-icon-button { border-radius: 0; }
.yui-button-group > *:first-child { border-start-start-radius: var(--yui-radius-md); border-end-start-radius: var(--yui-radius-md); }
.yui-button-group > *:last-child { border-start-end-radius: var(--yui-radius-md); border-end-end-radius: var(--yui-radius-md); }
.yui-button-group--attached > * + * { margin-inline-start: -1px; }
.yui-button-group--spaced { gap: 8px; }
.yui-button-group--spaced > .yui-button { border-radius: var(--yui-radius-md); }
.yui-button-group--vertical { flex-direction: column; }
.yui-button-group--vertical > * + * { margin-block-start: -1px; margin-inline-start: 0; }
`;

export const actionSpecs = [
  {
    name: 'Button',
    group: 'Actions',
    content: true,
    axes: { variant: ['solid', 'soft', 'outline', 'ghost', 'link'], tone: TONE_KEYS, size: SIZES },
    defaults: { variant: 'solid', tone: 'brand', size: 'md' },
    css: BUTTON_CSS,
    render: (p) => h('button', { class: p.cls(), type: 'button', ...p.props }, p.slot(p.label || 'Save changes')),
  },
  {
    name: 'IconButton',
    group: 'Actions',
    axes: { variant: ['solid', 'soft', 'outline', 'ghost', 'round'], tone: TONE_KEYS, size: SIZES },
    defaults: { variant: 'ghost', tone: 'neutral', size: 'md' },
    css: ICON_BUTTON_CSS,
    render: (p) => h('button', { class: p.cls(), type: 'button', 'aria-label': p.label || 'Open menu' }, p.glyph || '\u22ef'),
  },
  {
    name: 'ButtonGroup',
    group: 'Actions',
    axes: { layout: ['attached', 'spaced', 'vertical'] },
    defaults: { layout: 'attached' },
    css: BUTTON_GROUP_CSS,
    render: (p) =>
      h(
        'div',
        { class: p.cls(), role: 'group' },
        h('button', { class: 'yui-button yui-button--soft yui-button--neutral yui-button--md', type: 'button' }, 'Day'),
        h('button', { class: 'yui-button yui-button--soft yui-button--neutral yui-button--md', type: 'button' }, 'Week'),
        h('button', { class: 'yui-button yui-button--solid yui-button--brand yui-button--md', type: 'button' }, 'Month'),
      ),
  },
];
