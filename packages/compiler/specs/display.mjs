import { h } from '../core.mjs';
import { TONE_KEYS, SIZES } from '../tokens.mjs';

const BADGE_CSS = `
.yui-badge { --_h: 22px; display: inline-flex; align-items: center; gap: 6px; height: var(--_h); padding: 0 9px; font-size: 12px; font-weight: 650; border: 1px solid transparent; border-radius: var(--yui-radius-pill); white-space: nowrap; }
.yui-badge--sm { --_h: 18px; font-size: 11px; padding: 0 7px; }
.yui-badge--lg { --_h: 26px; font-size: 13px; padding: 0 11px; }
.yui-badge--solid { background: var(--_tone-solid); color: var(--_tone-on-solid); }
.yui-badge--soft { background: var(--_tone-bg); color: var(--_tone-fg); }
.yui-badge--outline { border-color: var(--_tone-border); color: var(--_tone-fg); }
.yui-badge--dot::before { content: ''; width: 6px; height: 6px; border-radius: 999px; background: currentColor; }
`;

const TAG_CSS = `
.yui-tag { display: inline-flex; align-items: center; gap: 8px; padding: 4px 10px; font-size: 13px; font-weight: 550; color: var(--_tone-fg); background: var(--_tone-bg); border: 1px solid var(--_tone-border); border-radius: var(--yui-radius-sm); }
.yui-tag--sm { font-size: 12px; padding: 2px 8px; }
.yui-tag--lg { font-size: 15px; padding: 6px 12px; }
.yui-tag__remove { display: inline-grid; place-items: center; width: 16px; height: 16px; border: 0; border-radius: 999px; background: none; color: inherit; font-size: 13px; line-height: 1; cursor: pointer; opacity: 0.7; }
.yui-tag__remove:hover { opacity: 1; background: color-mix(in oklab, var(--_tone-fg) 12%, transparent); }
`;

const CHIP_CSS = `
.yui-chip { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; font: inherit; font-size: 14px; font-weight: 600; color: var(--yui-ink-muted); background: var(--yui-surface); border: 1px solid var(--yui-border); border-radius: var(--yui-radius-pill); cursor: pointer; transition: color var(--yui-duration), border-color var(--yui-duration), background var(--yui-duration); }
.yui-chip:hover { border-color: var(--_tone-border); color: var(--_tone-fg); }
.yui-chip--selected { background: var(--_tone-bg); border-color: var(--_tone-border); color: var(--_tone-fg); }
`;

const AVATAR_CSS = `
.yui-avatar { --_size: 40px; display: inline-grid; place-items: center; width: var(--_size); height: var(--_size); font-size: calc(var(--_size) * 0.38); font-weight: 700; color: var(--_tone-fg); background: var(--_tone-bg); border: 1px solid var(--_tone-border); border-radius: 999px; overflow: hidden; flex: 0 0 auto; }
.yui-avatar img { width: 100%; height: 100%; object-fit: cover; }
.yui-avatar--sm { --_size: 28px; }
.yui-avatar--lg { --_size: 56px; }
.yui-avatar--square { border-radius: var(--yui-radius-md); }
.yui-avatar--ring { box-shadow: 0 0 0 2px var(--yui-surface), 0 0 0 4px var(--_tone-solid); }
.yui-avatar-group { display: inline-flex; }
.yui-avatar-group > .yui-avatar + .yui-avatar { margin-inline-start: -10px; }
.yui-avatar-group > .yui-avatar { box-shadow: 0 0 0 2px var(--yui-surface); }
.yui-avatar-group__more { display: inline-grid; place-items: center; width: 40px; height: 40px; margin-inline-start: -10px; border-radius: 999px; background: var(--yui-surface-sunken); color: var(--yui-ink-muted); font-size: 13px; font-weight: 700; box-shadow: 0 0 0 2px var(--yui-surface); }
`;

const CARD_CSS = `
.yui-card { display: grid; gap: 12px; padding: 20px; background: var(--yui-surface); border: 1px solid var(--yui-border); border-radius: var(--yui-radius-lg); transition: border-color var(--yui-duration), box-shadow var(--yui-duration), transform var(--yui-duration); }
.yui-card__title { margin: 0; font-size: 17px; font-weight: 700; letter-spacing: -0.01em; }
.yui-card__body { margin: 0; font-size: 14px; line-height: 1.6; color: var(--yui-ink-muted); }
.yui-card__footer { display: flex; gap: 10px; align-items: center; }
.yui-card--outline { border-color: var(--_tone-border); }
.yui-card--soft { background: var(--_tone-bg); border-color: transparent; }
.yui-card--elevated { border-color: transparent; box-shadow: var(--yui-shadow-md); }
.yui-card--interactive:hover { border-color: var(--_tone-border); box-shadow: var(--yui-shadow-md); transform: translateY(-2px); }
.yui-card--accent { border-block-start: 3px solid var(--_tone-solid); }
`;

const PANEL_CSS = `
.yui-panel { display: grid; grid-template-rows: auto 1fr; background: var(--yui-surface); border: 1px solid var(--yui-border); border-radius: var(--yui-radius-lg); overflow: hidden; }
.yui-panel__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 18px; border-block-end: 1px solid var(--yui-border); background: var(--yui-surface-raised); }
.yui-panel__title { margin: 0; font-size: 15px; font-weight: 700; }
.yui-panel__body { padding: 18px; font-size: 14px; color: var(--yui-ink-muted); }
.yui-panel--flush .yui-panel__body { padding: 0; }
.yui-panel--tinted .yui-panel__head { background: var(--_tone-bg); color: var(--_tone-fg); border-block-end-color: var(--_tone-border); }
`;

const STAT_CSS = `
.yui-stat { display: grid; gap: 4px; padding: 18px; border-radius: var(--yui-radius-lg); background: var(--yui-surface); border: 1px solid var(--yui-border); }
.yui-stat__label { font-size: 13px; font-weight: 600; color: var(--yui-ink-muted); text-transform: uppercase; letter-spacing: 0.06em; }
.yui-stat__value { font-size: 30px; font-weight: 750; letter-spacing: -0.02em; line-height: 1.1; color: var(--yui-ink); }
.yui-stat__delta { font-size: 13px; font-weight: 650; }
.yui-stat--up .yui-stat__delta { color: var(--yui-success-solid); }
.yui-stat--down .yui-stat__delta { color: var(--yui-danger-solid); }
.yui-stat--flat .yui-stat__delta { color: var(--yui-ink-subtle); }
.yui-stat--accent { background: var(--_tone-bg); border-color: var(--_tone-border); }
.yui-stat--accent .yui-stat__value { color: var(--_tone-fg); }
`;

const KBD_CSS = `
.yui-kbd { display: inline-flex; align-items: center; justify-content: center; min-width: 22px; height: 22px; padding: 0 6px; font-family: var(--yui-font-mono); font-size: 12px; font-weight: 600; color: var(--yui-ink-muted); background: var(--yui-surface-raised); border: 1px solid var(--yui-border); border-block-end-width: 2px; border-radius: 6px; }
.yui-kbd--sm { min-width: 18px; height: 18px; font-size: 10px; }
.yui-kbd--lg { min-width: 28px; height: 28px; font-size: 14px; }
`;

const DIVIDER_CSS = `
.yui-divider { display: flex; align-items: center; gap: 12px; color: var(--yui-ink-subtle); font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; }
.yui-divider::before, .yui-divider::after { content: ''; flex: 1; height: 1px; background: var(--yui-border); }
.yui-divider--plain::before, .yui-divider--plain::after { display: none; }
.yui-divider--plain { border-block-start: 1px solid var(--yui-border); }
.yui-divider--vertical { flex-direction: column; align-self: stretch; width: 1px; }
.yui-divider--vertical::before, .yui-divider--vertical::after { content: ''; flex: 1; width: 1px; height: auto; background: var(--yui-border); }
`;

const SKELETON_CSS = `
.yui-skeleton { display: block; height: 14px; border-radius: var(--yui-radius-sm); background: linear-gradient(90deg, var(--yui-surface-sunken) 25%, color-mix(in oklab, var(--yui-surface-sunken) 55%, var(--yui-border)) 37%, var(--yui-surface-sunken) 63%); background-size: 400% 100%; animation: yui-shimmer 1.4s ease infinite; }
.yui-skeleton--text { height: 12px; }
.yui-skeleton--block { height: 96px; border-radius: var(--yui-radius-md); }
.yui-skeleton--circle { width: 40px; height: 40px; border-radius: 999px; }
.yui-skeleton--stack { display: grid; gap: 8px; }
@keyframes yui-shimmer { 0% { background-position: 100% 50%; } 100% { background-position: 0 50%; } }
`;

const SPINNER_CSS = `
.yui-spinner { --_size: 20px; display: inline-block; width: var(--_size); height: var(--_size); border-radius: 999px; border: 2px solid color-mix(in oklab, var(--_tone-solid) 25%, transparent); border-block-start-color: var(--_tone-solid); animation: yui-spin 720ms linear infinite; }
.yui-spinner--sm { --_size: 14px; }
.yui-spinner--lg { --_size: 32px; border-width: 3px; }
.yui-spinner--dots { border: 0; background: radial-gradient(circle, var(--_tone-solid) 34%, transparent 36%); background-size: 8px 8px; animation: yui-pulse 900ms ease-in-out infinite; }
@keyframes yui-spin { to { transform: rotate(360deg); } }
@keyframes yui-pulse { 50% { opacity: 0.35; } }
`;

const PROGRESS_CSS = `
.yui-progress { display: grid; gap: 6px; }
.yui-progress__track { height: 8px; border-radius: 999px; background: var(--yui-surface-sunken); overflow: hidden; }
.yui-progress__bar { height: 100%; border-radius: inherit; background: var(--_tone-solid); transition: width var(--yui-duration-slow); }
.yui-progress__meta { display: flex; justify-content: space-between; font-size: 12px; color: var(--yui-ink-muted); }
.yui-progress--sm .yui-progress__track { height: 4px; }
.yui-progress--lg .yui-progress__track { height: 12px; }
.yui-progress--striped .yui-progress__bar { background-image: linear-gradient(45deg, hsl(0 0% 100% / 0.25) 25%, transparent 25%, transparent 50%, hsl(0 0% 100% / 0.25) 50%, hsl(0 0% 100% / 0.25) 75%, transparent 75%); background-size: 12px 12px; }
`;

const RATING_CSS = `
.yui-rating { display: inline-flex; gap: 2px; color: var(--_tone-solid); font-size: 18px; }
.yui-rating__star--empty { color: var(--yui-border-strong); }
.yui-rating--sm { font-size: 14px; }
.yui-rating--lg { font-size: 24px; }
.yui-rating--pill { padding: 2px 10px; border-radius: 999px; background: var(--_tone-bg); }
`;

const TABLE_CSS = `
.yui-table { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 14px; }
.yui-table th { text-align: start; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--yui-ink-muted); padding: 10px 12px; border-block-end: 1px solid var(--yui-border); }
.yui-table td { padding: 12px; border-block-end: 1px solid var(--yui-border); color: var(--yui-ink); }
.yui-table tbody tr:last-child td { border-block-end: 0; }
.yui-table--striped tbody tr:nth-child(odd) td { background: var(--yui-surface-sunken); }
.yui-table--bordered { border: 1px solid var(--yui-border); border-radius: var(--yui-radius-md); overflow: hidden; }
.yui-table--compact th, .yui-table--compact td { padding: 6px 10px; }
.yui-table--hover tbody tr:hover td { background: var(--_tone-bg); }
`;

const LIST_CSS = `
.yui-list { display: grid; margin: 0; padding: 0; list-style: none; }
.yui-list__item { display: flex; align-items: center; gap: 12px; padding: 12px 4px; }
.yui-list--divided .yui-list__item + .yui-list__item { border-block-start: 1px solid var(--yui-border); }
.yui-list--carded { border: 1px solid var(--yui-border); border-radius: var(--yui-radius-lg); padding: 4px 16px; }
.yui-list--carded .yui-list__item + .yui-list__item { border-block-start: 1px solid var(--yui-border); }
.yui-list__title { font-size: 14px; font-weight: 600; }
.yui-list__meta { font-size: 13px; color: var(--yui-ink-muted); }
`;

const DL_CSS = `
.yui-description-list { display: grid; grid-template-columns: max-content 1fr; gap: 10px 24px; margin: 0; font-size: 14px; }
.yui-description-list dt { color: var(--yui-ink-muted); font-weight: 600; }
.yui-description-list dd { margin: 0; color: var(--yui-ink); }
.yui-description-list--stacked { grid-template-columns: 1fr; gap: 2px; }
.yui-description-list--stacked dt { margin-block-start: 10px; }
`;

const TIMELINE_CSS = `
.yui-timeline { display: grid; margin: 0; padding: 0; list-style: none; }
.yui-timeline__item { position: relative; padding: 0 0 20px 26px; border-inline-start: 2px solid var(--yui-border); }
.yui-timeline__item:last-child { border-inline-start-color: transparent; padding-block-end: 0; }
.yui-timeline__item::before { content: ''; position: absolute; inset-inline-start: -7px; inset-block-start: 2px; width: 12px; height: 12px; border-radius: 999px; background: var(--yui-surface); border: 2px solid var(--_tone-solid); }
.yui-timeline__title { font-size: 14px; font-weight: 650; }
.yui-timeline__meta { font-size: 12px; color: var(--yui-ink-muted); }
.yui-timeline--compact .yui-timeline__item { padding-block-end: 12px; }
`;

const EMPTY_CSS = `
.yui-empty-state { display: grid; justify-items: center; gap: 10px; padding: 40px 24px; text-align: center; border: 1px dashed var(--yui-border-strong); border-radius: var(--yui-radius-lg); background: var(--yui-surface-raised); }
.yui-empty-state__icon { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 999px; background: var(--_tone-bg); color: var(--_tone-fg); font-size: 22px; }
.yui-empty-state__title { margin: 0; font-size: 16px; font-weight: 700; }
.yui-empty-state__body { margin: 0; font-size: 14px; color: var(--yui-ink-muted); max-width: 42ch; }
.yui-empty-state--compact { padding: 20px; }
`;

export const displaySpecs = [
  { name: 'Badge', group: 'Display', content: true, axes: { variant: ['solid', 'soft', 'outline', 'dot'], tone: TONE_KEYS, size: SIZES }, defaults: { variant: 'soft', tone: 'success', size: 'md' }, css: BADGE_CSS, render: (p) => h('span', { class: p.cls(), ...p.props }, p.slot('Paid')) },
  { name: 'Tag', group: 'Display', content: true, axes: { tone: TONE_KEYS, size: SIZES, dismissible: ['false', 'true'] }, defaults: { tone: 'neutral', size: 'md', dismissible: 'false' }, css: TAG_CSS, render: (p) => h('span', { class: p.cls(), 'data-yui': p.dismissible === 'true' ? 'tag' : undefined, 'data-yui-item': p.dismissible === 'true' ? '' : undefined }, p.slot('Espresso'), p.dismissible === 'true' ? h('button', { class: 'yui-tag__remove', type: 'button', 'aria-label': 'Remove', 'data-yui-dismiss': '' }, '\u00d7') : null) },
  { name: 'Chip', group: 'Display', axes: { tone: TONE_KEYS, state: ['idle', 'selected'] }, defaults: { tone: 'brand', state: 'idle' }, css: CHIP_CSS, render: (p) => h('button', { class: p.cls() + (p.state === 'selected' ? ' yui-chip--selected' : ''), type: 'button' }, 'Dine-in') },
  { name: 'Avatar', group: 'Display', axes: { tone: TONE_KEYS, size: SIZES, shape: ['circle', 'square', 'ring'] }, defaults: { tone: 'brand', size: 'md', shape: 'circle' }, css: AVATAR_CSS, render: (p) => h('span', { class: p.cls(), title: 'Nour Adel' }, 'NA') },
  { name: 'AvatarGroup', group: 'Display', axes: { size: SIZES }, defaults: { size: 'md' }, css: AVATAR_CSS, render: (p) => h('div', { class: 'yui-avatar-group' }, h('span', { class: 'yui-avatar yui-avatar--' + p.size + ' yui-avatar--brand' }, 'NA'), h('span', { class: 'yui-avatar yui-avatar--' + p.size + ' yui-avatar--info' }, 'MK'), h('span', { class: 'yui-avatar yui-avatar--' + p.size + ' yui-avatar--accent' }, 'SH'), h('span', { class: 'yui-avatar-group__more' }, '+7')) },
  { name: 'Card', group: 'Display', axes: { variant: ['outline', 'soft', 'elevated', 'interactive', 'accent'], tone: TONE_KEYS }, defaults: { variant: 'outline', tone: 'neutral' }, css: CARD_CSS, render: (p) => h('article', { class: p.cls() }, h('h3', { class: 'yui-card__title' }, 'Flat white'), h('p', { class: 'yui-card__body' }, 'Double shot, steamed milk, 0.4 cl of microfoam.'), h('div', { class: 'yui-card__footer' }, h('strong', {}, 'EGP 85'), h('span', { class: 'yui-badge yui-badge--soft yui-badge--success yui-badge--sm' }, 'Popular'))) },
  { name: 'Panel', group: 'Display', axes: { tone: TONE_KEYS, layout: ['default', 'flush', 'tinted'] }, defaults: { tone: 'neutral', layout: 'default' }, css: PANEL_CSS, render: (p) => h('section', { class: p.cls() }, h('header', { class: 'yui-panel__head' }, h('h3', { class: 'yui-panel__title' }, 'Today'), h('span', { class: 'yui-badge yui-badge--soft yui-badge--info yui-badge--sm' }, 'Live')), h('div', { class: 'yui-panel__body' }, '18 orders, 4 waiting, 2 ready.')) },
  { name: 'Stat', group: 'Display', axes: { trend: ['up', 'down', 'flat'], tone: TONE_KEYS, variant: ['plain', 'accent'] }, defaults: { trend: 'up', tone: 'brand', variant: 'plain' }, css: STAT_CSS, render: (p) => h('div', { class: p.cls() }, h('span', { class: 'yui-stat__label' }, 'Revenue today'), h('span', { class: 'yui-stat__value' }, 'EGP 12,480'), h('span', { class: 'yui-stat__delta' }, p.trend === 'up' ? '\u2191 12.4%' : p.trend === 'down' ? '\u2193 3.1%' : 'No change')) },
  { name: 'Kbd', group: 'Display', axes: { size: SIZES }, defaults: { size: 'md' }, css: KBD_CSS, render: (p) => h('kbd', { class: p.cls() }, '\u2318K') },
  { name: 'Divider', group: 'Display', axes: { tone: TONE_KEYS, layout: ['labelled', 'plain', 'vertical'] }, defaults: { tone: 'neutral', layout: 'labelled' }, css: DIVIDER_CSS, render: (p) => h('div', { class: p.cls(), role: 'separator' }, p.layout === 'labelled' ? 'or continue with' : '') },
  { name: 'Skeleton', group: 'Display', axes: { shape: ['text', 'block', 'circle', 'stack'] }, defaults: { shape: 'text' }, css: SKELETON_CSS, render: (p) => (p.shape === 'stack' ? h('div', { class: p.cls() }, h('span', { class: 'yui-skeleton yui-skeleton--text', style: 'width: 60%' }), h('span', { class: 'yui-skeleton yui-skeleton--text', style: 'width: 90%' })) : h('span', { class: p.cls(), 'aria-hidden': 'true' })) },
  { name: 'Spinner', group: 'Display', axes: { tone: TONE_KEYS, size: SIZES, variant: ['ring', 'dots'] }, defaults: { tone: 'brand', size: 'md', variant: 'ring' }, css: SPINNER_CSS, render: (p) => h('span', { class: p.cls(), role: 'status', 'aria-label': 'Loading' }) },
  { name: 'Progress', group: 'Display', axes: { tone: TONE_KEYS, size: SIZES, variant: ['plain', 'striped'] }, defaults: { tone: 'brand', size: 'md', variant: 'plain' }, css: PROGRESS_CSS, render: (p) => h('div', { class: p.cls(), role: 'progressbar', 'aria-valuenow': '62', 'aria-valuemin': '0', 'aria-valuemax': '100' }, h('div', { class: 'yui-progress__track' }, h('div', { class: 'yui-progress__bar', style: 'width: 62%' })), h('div', { class: 'yui-progress__meta' }, h('span', {}, 'Uploading photos'), h('span', {}, '62%'))) },
  { name: 'Rating', group: 'Display', axes: { tone: TONE_KEYS, size: SIZES, variant: ['stars', 'pill'] }, defaults: { tone: 'warning', size: 'md', variant: 'stars' }, css: RATING_CSS, render: (p) => h('span', { class: p.cls(), 'aria-label': '4 out of 5' }, h('span', {}, '\u2605\u2605\u2605\u2605'), h('span', { class: 'yui-rating__star--empty' }, '\u2605')) },
  { name: 'Table', group: 'Display', axes: { tone: TONE_KEYS, variant: ['plain', 'striped', 'bordered', 'compact', 'hover'] }, defaults: { tone: 'neutral', variant: 'plain' }, css: TABLE_CSS, render: (p) => h('table', { class: p.cls() }, h('thead', {}, h('tr', {}, h('th', {}, 'Order'), h('th', {}, 'Items'), h('th', {}, 'Total'))), h('tbody', {}, h('tr', {}, h('td', {}, '#1042'), h('td', {}, '2'), h('td', {}, 'EGP 170')), h('tr', {}, h('td', {}, '#1043'), h('td', {}, '1'), h('td', {}, 'EGP 95')))) },
  { name: 'List', group: 'Display', axes: { layout: ['plain', 'divided', 'carded'] }, defaults: { layout: 'divided' }, css: LIST_CSS, render: (p) => h('ul', { class: p.cls() }, h('li', { class: 'yui-list__item' }, h('div', {}, h('div', { class: 'yui-list__title' }, 'Nour Adel'), h('div', { class: 'yui-list__meta' }, 'Barista, morning shift'))), h('li', { class: 'yui-list__item' }, h('div', {}, h('div', { class: 'yui-list__title' }, 'Mariam Kamal'), h('div', { class: 'yui-list__meta' }, 'Cashier, evening shift')))) },
  { name: 'DescriptionList', group: 'Display', axes: { layout: ['columns', 'stacked'] }, defaults: { layout: 'columns' }, css: DL_CSS, render: (p) => h('dl', { class: p.cls() }, h('dt', {}, 'Order'), h('dd', {}, '#1042'), h('dt', {}, 'Placed'), h('dd', {}, '20 Dec, 14:32'), h('dt', {}, 'Payment'), h('dd', {}, 'Card \u00b7\u00b7\u00b7\u00b7 4242')) },
  { name: 'Timeline', group: 'Display', axes: { tone: TONE_KEYS, density: ['comfortable', 'compact'] }, defaults: { tone: 'brand', density: 'comfortable' }, css: TIMELINE_CSS, render: (p) => h('ol', { class: p.cls() }, h('li', { class: 'yui-timeline__item' }, h('div', { class: 'yui-timeline__title' }, 'Order placed'), h('div', { class: 'yui-timeline__meta' }, '14:32')), h('li', { class: 'yui-timeline__item' }, h('div', { class: 'yui-timeline__title' }, 'Preparing'), h('div', { class: 'yui-timeline__meta' }, '14:35')), h('li', { class: 'yui-timeline__item' }, h('div', { class: 'yui-timeline__title' }, 'Ready'), h('div', { class: 'yui-timeline__meta' }, '14:41'))) },
  { name: 'EmptyState', group: 'Display', axes: { tone: TONE_KEYS, layout: ['default', 'compact'] }, defaults: { tone: 'brand', layout: 'default' }, css: EMPTY_CSS, render: (p) => h('div', { class: p.cls() }, h('span', { class: 'yui-empty-state__icon', 'aria-hidden': 'true' }, '\u25a1'), h('h3', { class: 'yui-empty-state__title' }, 'No orders yet'), h('p', { class: 'yui-empty-state__body' }, 'Orders appear here as soon as a customer checks out.')) },
];
