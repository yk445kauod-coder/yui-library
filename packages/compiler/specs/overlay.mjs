import { h } from '../core.mjs';
import { TONE_KEYS, SIZES } from '../tokens.mjs';

const MODAL_CSS = `
.yui-modal-demo { display: grid; gap: 10px; justify-items: start; }
.yui-modal-layer { position: fixed; inset: 0; z-index: 40; display: grid; place-items: center; padding: 24px; }
.yui-modal-layer[hidden] { display: none; }
.yui-modal-backdrop { position: fixed; inset: 0; background: rgb(15 23 42 / 0.45); backdrop-filter: blur(2px); }
.yui-modal-backdrop[hidden] { display: none; }
.yui-modal { position: relative; z-index: 41; display: grid; width: 520px; max-width: 100%; background: var(--yui-surface); border: 1px solid var(--yui-border); border-radius: var(--yui-radius-lg); box-shadow: var(--yui-shadow-lg); overflow: hidden; }
.yui-modal__head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding: 20px 20px 12px; }
.yui-modal__title { margin: 0; font-size: 18px; font-weight: 750; letter-spacing: -0.01em; }
.yui-modal__desc { margin: 4px 0 0; font-size: 14px; color: var(--yui-ink-muted); }
.yui-modal__body { padding: 0 20px 8px; font-size: 14px; line-height: 1.6; color: var(--yui-ink-muted); }
.yui-modal__foot { display: flex; justify-content: flex-end; gap: 10px; padding: 16px 20px; background: var(--yui-surface-raised); border-block-start: 1px solid var(--yui-border); }
.yui-modal__close { border: 0; background: none; color: var(--yui-ink-subtle); font-size: 18px; line-height: 1; cursor: pointer; border-radius: 6px; padding: 2px 6px; }
.yui-modal__close:hover { background: var(--yui-surface-sunken); color: var(--yui-ink); }
.yui-modal__close:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--yui-focus); }
.yui-modal--sm { width: 380px; }
.yui-modal--lg { width: 720px; }
.yui-modal--accent { border-block-start: 3px solid var(--_tone-solid); }
`;

const DRAWER_CSS = `
.yui-drawer-demo { display: grid; gap: 10px; justify-items: start; }
.yui-drawer-layer { position: fixed; inset: 0; z-index: 40; display: flex; justify-content: flex-end; }
.yui-drawer-layer[hidden] { display: none; }
.yui-drawer-layer--left { justify-content: flex-start; }
.yui-drawer-backdrop { position: fixed; inset: 0; background: rgb(15 23 42 / 0.45); }
.yui-drawer-backdrop[hidden] { display: none; }
.yui-drawer { position: relative; z-index: 41; display: grid; grid-template-rows: auto 1fr auto; width: 380px; max-width: 100%; height: 100%; background: var(--yui-surface); border-inline-start: 1px solid var(--yui-border); box-shadow: var(--yui-shadow-lg); }
.yui-drawer__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 18px; border-block-end: 1px solid var(--yui-border); }
.yui-drawer__title { margin: 0; font-size: 16px; font-weight: 700; }
.yui-drawer__body { padding: 18px; font-size: 14px; color: var(--yui-ink-muted); overflow: auto; }
.yui-drawer__foot { display: flex; gap: 10px; padding: 14px 18px; border-block-start: 1px solid var(--yui-border); background: var(--yui-surface-raised); }
.yui-drawer--sm { width: 300px; }
.yui-drawer--lg { width: 520px; }
.yui-drawer--left { border-inline-start: 0; border-inline-end: 1px solid var(--yui-border); }
`;

const TOOLTIP_CSS = `
.yui-tooltip { position: relative; display: inline-flex; }
.yui-tooltip__anchor { font-size: 14px; font-weight: 600; color: var(--yui-ink); border-block-end: 1px dashed var(--yui-border-strong); cursor: help; }
.yui-tooltip__anchor:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--yui-focus); border-radius: 3px; }
.yui-tooltip__bubble { position: absolute; inset-block-end: calc(100% + 8px); inset-inline-start: 50%; transform: translateX(-50%) translateY(4px); display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; font-size: 12px; font-weight: 550; color: var(--_tone-on-solid); background: var(--_tone-solid); border-radius: var(--yui-radius-sm); box-shadow: var(--yui-shadow-md); white-space: nowrap; opacity: 0; visibility: hidden; transition: opacity var(--yui-duration), transform var(--yui-duration), visibility var(--yui-duration); }
.yui-tooltip__bubble::after { content: ''; position: absolute; inset-block-end: -4px; inset-inline-start: 50%; width: 8px; height: 8px; background: inherit; transform: translateX(-50%) rotate(45deg); }
.yui-tooltip:hover .yui-tooltip__bubble, .yui-tooltip:focus-within .yui-tooltip__bubble { opacity: 1; visibility: visible; transform: translateX(-50%) translateY(0); }
.yui-tooltip--soft .yui-tooltip__bubble { background: var(--_tone-bg); color: var(--_tone-fg); border: 1px solid var(--_tone-border); }
.yui-tooltip--rich .yui-tooltip__bubble { display: grid; gap: 2px; padding: 10px 12px; white-space: normal; max-width: 260px; text-align: start; }
`;

const POPOVER_CSS = `
.yui-popover { position: relative; display: inline-block; }
.yui-popover__trigger { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; font: inherit; font-size: 14px; font-weight: 600; color: var(--yui-ink); background: var(--yui-surface); border: 1px solid var(--yui-border); border-radius: var(--yui-radius-sm); cursor: pointer; }
.yui-popover__trigger:hover { background: var(--yui-surface-sunken); }
.yui-popover__trigger:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--yui-focus); }
.yui-popover__panel { position: absolute; inset-block-start: calc(100% + 8px); inset-inline-start: 0; z-index: 30; display: grid; gap: 10px; width: 300px; padding: 16px; background: var(--yui-surface); border: 1px solid var(--yui-border); border-radius: var(--yui-radius-md); box-shadow: var(--yui-shadow-lg); }
.yui-popover__panel[hidden] { display: none; }
.yui-popover__title { margin: 0; font-size: 14px; font-weight: 700; }
.yui-popover__body { margin: 0; font-size: 13px; line-height: 1.6; color: var(--yui-ink-muted); }
.yui-popover__actions { display: flex; justify-content: flex-end; gap: 8px; }
.yui-popover--arrow .yui-popover__panel::before { content: ''; position: absolute; inset-block-start: -5px; inset-inline-start: 24px; width: 10px; height: 10px; background: inherit; border-inline-start: 1px solid var(--yui-border); border-block-start: 1px solid var(--yui-border); transform: rotate(45deg); }
.yui-popover--plain .yui-popover__panel { box-shadow: none; border-color: var(--_tone-border); background: var(--_tone-bg); }
`;

export const overlaySpecs = [
  {
    name: 'Modal',
    group: 'Overlay',
    content: true,
    axes: { tone: TONE_KEYS, size: SIZES, variant: ['plain', 'accent'] },
    defaults: { tone: 'brand', size: 'md', variant: 'plain' },
    css: MODAL_CSS,
    render: (p) =>
      h(
        'div',
        { class: 'yui-modal-demo', 'data-yui': 'dialog' },
        h('button', { class: 'yui-button yui-button--solid yui-button--brand yui-button--md', type: 'button', 'data-yui-open': '', 'aria-haspopup': 'dialog' }, 'Open modal'),
        h('div', { class: 'yui-modal-backdrop', 'data-yui-backdrop': '', hidden: true }),
        h(
          'div',
          { class: 'yui-modal-layer', hidden: true, 'data-yui-dialog': '' },
          h(
            'div',
            { class: p.cls(), role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': p.id('title'), 'aria-describedby': p.id('desc') },
            h(
              'div',
              { class: 'yui-modal__head' },
              h('div', {}, h('h2', { class: 'yui-modal__title', id: p.id('title') }, 'Cancel order?'), h('p', { class: 'yui-modal__desc', id: p.id('desc') }, 'The customer will be refunded in full.')),
              h('button', { class: 'yui-modal__close', type: 'button', 'aria-label': 'Close', 'data-yui-close': '' }, '×'),
            ),
            h('div', { class: 'yui-modal__body' }, p.slot('Order #1042 has 2 items in preparation. Cancelling now stops the kitchen ticket.')),
            h(
              'div',
              { class: 'yui-modal__foot' },
              h('button', { class: 'yui-button yui-button--ghost yui-button--neutral yui-button--md', type: 'button', 'data-yui-close': '' }, 'Keep it'),
              h('button', { class: 'yui-button yui-button--solid yui-button--danger yui-button--md', type: 'button' }, 'Cancel order'),
            ),
          ),
        ),
      ),
  },
  {
    name: 'Drawer',
    group: 'Overlay',
    content: true,
    axes: { tone: TONE_KEYS, size: SIZES, side: ['right', 'left'] },
    defaults: { tone: 'brand', size: 'md', side: 'right' },
    css: DRAWER_CSS,
    render: (p) =>
      h(
        'div',
        { class: 'yui-drawer-demo', 'data-yui': 'dialog' },
        h('button', { class: 'yui-button yui-button--outline yui-button--neutral yui-button--md', type: 'button', 'data-yui-open': '', 'aria-haspopup': 'dialog' }, 'Open drawer'),
        h('div', { class: 'yui-drawer-backdrop', 'data-yui-backdrop': '', hidden: true }),
        h(
          'div',
          { class: 'yui-drawer-layer' + (p.side === 'left' ? ' yui-drawer-layer--left' : ''), hidden: true, 'data-yui-dialog': '' },
          h(
            'div',
            { class: p.cls(), role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': p.id('title') },
            h(
              'div',
              { class: 'yui-drawer__head' },
              h('h2', { class: 'yui-drawer__title', id: p.id('title') }, 'Order details'),
              h('button', { class: 'yui-modal__close', type: 'button', 'aria-label': 'Close', 'data-yui-close': '' }, '×'),
            ),
            h('div', { class: 'yui-drawer__body' }, p.slot('Flat white × 2, croissant × 1. Paid by card, tip 15%.')),
            h(
              'div',
              { class: 'yui-drawer__foot' },
              h('button', { class: 'yui-button yui-button--soft yui-button--neutral yui-button--sm', type: 'button' }, 'Print'),
              h('button', { class: 'yui-button yui-button--solid yui-button--brand yui-button--sm', type: 'button' }, 'Refund'),
            ),
          ),
        ),
      ),
  },
  {
    name: 'Tooltip',
    group: 'Overlay',
    content: true,
    axes: { tone: TONE_KEYS, variant: ['solid', 'soft', 'rich'] },
    defaults: { tone: 'neutral', variant: 'solid' },
    css: TOOLTIP_CSS,
    render: (p) =>
      h(
        'span',
        { class: p.cls() },
        h(
          'span',
          { class: 'yui-tooltip__bubble', role: 'tooltip', id: p.id('tip') },
          p.slot(p.variant === 'rich' ? 'Refunds settle in 3 to 5 working days.' : 'Refund this order'),
        ),
        h('button', { class: 'yui-tooltip__anchor', type: 'button', 'aria-describedby': p.id('tip') }, 'Refund'),
      ),
  },
  {
    name: 'Popover',
    group: 'Overlay',
    content: true,
    axes: { tone: TONE_KEYS, variant: ['default', 'arrow', 'plain'] },
    defaults: { tone: 'neutral', variant: 'default' },
    css: POPOVER_CSS,
    render: (p) =>
      h(
        'div',
        { class: p.cls(), 'data-yui': 'popover' },
        h('button', { class: 'yui-popover__trigger', type: 'button', 'data-yui-trigger': '', 'aria-haspopup': 'dialog' }, 'Split the bill'),
        h(
          'div',
          { class: 'yui-popover__panel', role: 'dialog', 'data-yui-menu': '', hidden: true, 'aria-label': 'Split the bill' },
          h('p', { class: 'yui-popover__title' }, 'Split evenly'),
          h('p', { class: 'yui-popover__body' }, p.slot('Divide evenly between 3 guests, or by item.')),
          h(
            'div',
            { class: 'yui-popover__actions' },
            h('button', { class: 'yui-button yui-button--ghost yui-button--neutral yui-button--sm', type: 'button', 'data-yui-close': '' }, 'By item'),
            h('button', { class: 'yui-button yui-button--solid yui-button--brand yui-button--sm', type: 'button', 'data-yui-close': '' }, 'Split evenly'),
          ),
        ),
      ),
  },
];
