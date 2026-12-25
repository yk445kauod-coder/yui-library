import { h } from '../core.mjs';
import { TONE_KEYS, SIZES } from '../tokens.mjs';

const ALERT_CSS = `
.yui-alert { display: grid; grid-template-columns: auto 1fr; gap: 12px; padding: 14px 16px; border: 1px solid var(--_tone-border); border-radius: var(--yui-radius-md); background: var(--_tone-bg); color: var(--_tone-fg); }
.yui-alert__icon { display: grid; place-items: center; width: 20px; height: 20px; border-radius: 999px; background: var(--_tone-solid); color: var(--_tone-on-solid); font-size: 12px; font-weight: 800; }
.yui-alert__title { margin: 0 0 2px; font-size: 14px; font-weight: 700; }
.yui-alert__body { margin: 0; font-size: 13px; line-height: 1.5; color: color-mix(in oklab, var(--_tone-fg) 78%, transparent); }
.yui-alert--sm { padding: 10px 12px; gap: 8px; }
.yui-alert--lg { padding: 18px 20px; }
.yui-alert--solid { background: var(--_tone-solid); color: var(--_tone-on-solid); border-color: transparent; }
.yui-alert--solid .yui-alert__body { color: color-mix(in oklab, var(--_tone-on-solid) 82%, transparent); }
.yui-alert--solid .yui-alert__icon { background: color-mix(in oklab, var(--_tone-on-solid) 22%, transparent); color: var(--_tone-on-solid); }
.yui-alert--bordered { background: var(--yui-surface); }
`;

const BANNER_CSS = `
.yui-banner { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 12px 18px; background: var(--_tone-bg); color: var(--_tone-fg); border-block-end: 1px solid var(--_tone-border); }
.yui-banner__text { font-size: 14px; font-weight: 550; }
.yui-banner__actions { display: flex; gap: 8px; align-items: center; flex: 0 0 auto; }
.yui-banner--solid { background: var(--_tone-solid); color: var(--_tone-on-solid); border-block-end-color: transparent; }
.yui-banner--centered { justify-content: center; text-align: center; }
.yui-banner--compact { padding: 6px 12px; }
.yui-banner--compact .yui-banner__text { font-size: 13px; }
`;

const TOAST_CSS = `
.yui-toast { display: grid; grid-template-columns: auto 1fr auto; align-items: start; gap: 12px; width: 340px; padding: 14px; background: var(--yui-surface); border: 1px solid var(--yui-border); border-inline-start: 3px solid var(--_tone-solid); border-radius: var(--yui-radius-md); box-shadow: var(--yui-shadow-lg); }
.yui-toast__title { margin: 0; font-size: 14px; font-weight: 700; }
.yui-toast__body { margin: 2px 0 0; font-size: 13px; color: var(--yui-ink-muted); }
.yui-toast__close { border: 0; background: none; color: var(--yui-ink-subtle); font-size: 16px; line-height: 1; cursor: pointer; padding: 2px; border-radius: 4px; }
.yui-toast__close:hover { background: var(--yui-surface-sunken); color: var(--yui-ink); }
.yui-toast--solid { background: var(--_tone-solid); border-color: transparent; color: var(--_tone-on-solid); }
.yui-toast--solid .yui-toast__body, .yui-toast--solid .yui-toast__close { color: color-mix(in oklab, var(--_tone-on-solid) 80%, transparent); }
.yui-toast--sm { width: 280px; padding: 10px; }
.yui-toast--lg { width: 420px; padding: 18px; }
`;

const CALLOUT_CSS = `
.yui-callout { display: grid; gap: 8px; padding: 16px 18px; border-radius: var(--yui-radius-md); background: var(--yui-surface-sunken); border-inline-start: 3px solid var(--_tone-solid); }
.yui-callout__title { margin: 0; font-size: 15px; font-weight: 700; }
.yui-callout__body { margin: 0; font-size: 14px; line-height: 1.6; color: var(--yui-ink-muted); }
.yui-callout--quote { font-style: italic; }
.yui-callout--quote .yui-callout__body { font-size: 16px; color: var(--yui-ink); }
.yui-callout--plain { background: none; border-inline-start: 0; border: 1px solid var(--yui-border); }
`;

export const feedbackSpecs = [
  { name: 'Alert', group: 'Feedback', axes: { tone: TONE_KEYS, variant: ['soft', 'solid', 'bordered'], size: SIZES }, defaults: { tone: 'info', variant: 'soft', size: 'md' }, css: ALERT_CSS, render: (p) => h('div', { class: p.cls(), role: 'alert' }, h('span', { class: 'yui-alert__icon', 'aria-hidden': 'true' }, '!'), h('div', {}, h('p', { class: 'yui-alert__title' }, 'Payment pending'), h('p', { class: 'yui-alert__body' }, 'The card was authorised but the capture has not settled yet.'))) },
  { name: 'Banner', group: 'Feedback', axes: { tone: TONE_KEYS, variant: ['soft', 'solid'], layout: ['default', 'centered', 'compact'] }, defaults: { tone: 'brand', variant: 'soft', layout: 'default' }, css: BANNER_CSS, render: (p) => h('div', { class: p.cls(), role: 'region' }, h('span', { class: 'yui-banner__text' }, 'New: split bills between guests.'), h('div', { class: 'yui-banner__actions' }, h('button', { class: 'yui-button yui-button--soft yui-button--neutral yui-button--sm', type: 'button' }, 'Dismiss'), h('button', { class: 'yui-button yui-button--solid yui-button--brand yui-button--sm', type: 'button' }, 'Try it'))) },
  {
    name: 'Toast',
    group: 'Feedback',
    content: true,
    axes: { tone: TONE_KEYS, variant: ['soft', 'solid'], size: SIZES },
    defaults: { tone: 'success', variant: 'soft', size: 'md' },
    css: TOAST_CSS,
    render: (p) =>
      h(
        'div',
        { class: p.cls(), role: 'status', 'data-yui': 'toast' },
        h('span', { class: 'yui-alert__icon', 'aria-hidden': 'true' }, '\u2713'),
        h('div', {}, h('p', { class: 'yui-toast__title' }, 'Order #1042 sent'), h('p', { class: 'yui-toast__body' }, p.slot('The kitchen has the ticket.'))),
        h('button', { class: 'yui-toast__close', type: 'button', 'aria-label': 'Dismiss', 'data-yui-dismiss': '' }, '\u00d7'),
      ),
  },
  { name: 'Callout', group: 'Feedback', axes: { tone: TONE_KEYS, variant: ['default', 'quote', 'plain'] }, defaults: { tone: 'warning', variant: 'default' }, css: CALLOUT_CSS, render: (p) => h('div', { class: p.cls() }, h('p', { class: 'yui-callout__title' }, 'Careful with the till'), h('p', { class: 'yui-callout__body' }, 'Shift close needs a cash count before the drawer is locked.')) },
];
