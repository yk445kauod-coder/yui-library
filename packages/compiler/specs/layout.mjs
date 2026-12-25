import { h } from '../core.mjs';
import { TONE_KEYS } from '../tokens.mjs';

const CONTAINER_CSS = `
.yui-container { width: 100%; margin-inline: auto; padding-inline: 20px; }
.yui-container--sm { max-width: 640px; }
.yui-container--md { max-width: 880px; }
.yui-container--lg { max-width: 1120px; }
.yui-container--full { max-width: none; }
`;

const STACK_CSS = `
.yui-stack { display: flex; flex-direction: column; gap: 16px; }
.yui-stack--xs { gap: 4px; }
.yui-stack--sm { gap: 8px; }
.yui-stack--lg { gap: 24px; }
.yui-stack--xl { gap: 40px; }
.yui-stack--center { align-items: center; text-align: center; }
`;

const GRID_CSS = `
.yui-grid { display: grid; gap: 16px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.yui-grid--2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.yui-grid--4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.yui-grid--auto { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
.yui-grid--wide { gap: 28px; }
`;

const SECTION_CSS = `
.yui-section { display: grid; gap: 20px; padding-block: 48px; }
.yui-section__eyebrow { font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--_tone-fg); }
.yui-section__title { margin: 0; font-size: 28px; font-weight: 780; letter-spacing: -0.02em; line-height: 1.2; }
.yui-section__lead { margin: 0; font-size: 16px; line-height: 1.6; color: var(--yui-ink-muted); max-width: 60ch; }
.yui-section--tinted { background: var(--_tone-bg); padding-inline: 24px; border-radius: var(--yui-radius-lg); }
.yui-section--bordered { border-block: 1px solid var(--yui-border); }
`;

const HERO_CSS = `
.yui-hero { display: grid; gap: 18px; padding: 56px 24px; text-align: center; justify-items: center; border-radius: var(--yui-radius-lg); }
.yui-hero__badge { display: inline-flex; align-items: center; gap: 8px; padding: 5px 12px; font-size: 12px; font-weight: 650; color: var(--_tone-fg); background: var(--_tone-bg); border: 1px solid var(--_tone-border); border-radius: 999px; }
.yui-hero__title { margin: 0; font-size: 44px; font-weight: 800; letter-spacing: -0.03em; line-height: 1.08; max-width: 20ch; }
.yui-hero__lead { margin: 0; font-size: 17px; line-height: 1.6; color: var(--yui-ink-muted); max-width: 54ch; }
.yui-hero__actions { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; }
.yui-hero--gradient { background: radial-gradient(120% 120% at 50% 0%, var(--_tone-bg) 0%, transparent 60%); }
.yui-hero--split { text-align: start; justify-items: start; grid-template-columns: 1.1fr 1fr; align-items: center; }
`;

const PRICING_CSS = `
.yui-pricing { display: grid; gap: 14px; padding: 24px; background: var(--yui-surface); border: 1px solid var(--yui-border); border-radius: var(--yui-radius-lg); }
.yui-pricing__name { font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--yui-ink-subtle); }
.yui-pricing__price { font-size: 38px; font-weight: 800; letter-spacing: -0.03em; line-height: 1; }
.yui-pricing__period { font-size: 14px; font-weight: 500; color: var(--yui-ink-muted); }
.yui-pricing__features { display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; font-size: 14px; color: var(--yui-ink-muted); }
.yui-pricing__features li { display: flex; gap: 8px; align-items: flex-start; }
.yui-pricing--featured { border-color: var(--_tone-solid); box-shadow: var(--yui-shadow-lg); }
.yui-pricing--soft { background: var(--_tone-bg); border-color: var(--_tone-border); }
`;

const TESTIMONIAL_CSS = `
.yui-testimonial { display: grid; gap: 14px; padding: 22px; background: var(--yui-surface); border: 1px solid var(--yui-border); border-radius: var(--yui-radius-lg); }
.yui-testimonial__quote { margin: 0; font-size: 16px; line-height: 1.65; color: var(--yui-ink); }
.yui-testimonial__who { display: flex; align-items: center; gap: 10px; }
.yui-testimonial__name { font-size: 14px; font-weight: 650; }
.yui-testimonial__role { font-size: 13px; color: var(--yui-ink-muted); }
.yui-testimonial--quote { border-inline-start: 3px solid var(--_tone-solid); }
.yui-testimonial--plain { border: 0; background: var(--yui-surface-sunken); }
`;

const FEATURE_CSS = `
.yui-feature { display: grid; gap: 10px; padding: 20px; border-radius: var(--yui-radius-lg); }
.yui-feature__icon { display: grid; place-items: center; width: 40px; height: 40px; border-radius: var(--yui-radius-md); background: var(--_tone-bg); color: var(--_tone-fg); font-size: 18px; }
.yui-feature__title { margin: 0; font-size: 16px; font-weight: 700; }
.yui-feature__body { margin: 0; font-size: 14px; line-height: 1.6; color: var(--yui-ink-muted); }
.yui-feature--bordered { border: 1px solid var(--yui-border); }
.yui-feature--raised { background: var(--yui-surface); box-shadow: var(--yui-shadow-md); }
`;

export const layoutSpecs = [
  { name: 'Container', group: 'Layout', axes: { width: ['sm', 'md', 'lg', 'full'] }, defaults: { width: 'lg' }, css: CONTAINER_CSS, render: (p) => h('div', { class: p.cls() }, h('div', { class: 'yui-surface-demo', style: 'height: 40px; border-radius: 8px; background: var(--yui-surface-sunken)' })) },
  { name: 'Stack', group: 'Layout', axes: { gap: ['xs', 'sm', 'md', 'lg', 'xl'], align: ['stretch', 'center'] }, defaults: { gap: 'md', align: 'stretch' }, css: STACK_CSS, render: (p) => h('div', { class: p.cls() }, h('div', { class: 'yui-badge yui-badge--soft yui-badge--brand yui-badge--md' }, 'First'), h('div', { class: 'yui-badge yui-badge--soft yui-badge--info yui-badge--md' }, 'Second'), h('div', { class: 'yui-badge yui-badge--soft yui-badge--success yui-badge--md' }, 'Third')) },
  { name: 'Grid', group: 'Layout', axes: { columns: ['2', '3', '4', 'auto'], gap: ['md', 'wide'] }, defaults: { columns: '3', gap: 'md' }, css: GRID_CSS, render: (p) => h('div', { class: p.cls() }, [1, 2, 3, 4].map((n) => h('div', { class: 'yui-panel', style: 'min-height: 56px' }, h('div', { class: 'yui-panel__body' }, 'Cell ' + n)))) },
  { name: 'Section', group: 'Layout', axes: { tone: TONE_KEYS, variant: ['plain', 'tinted', 'bordered'] }, defaults: { tone: 'brand', variant: 'plain' }, css: SECTION_CSS, render: (p) => h('section', { class: p.cls() }, h('span', { class: 'yui-section__eyebrow' }, 'Menu'), h('h2', { class: 'yui-section__title' }, 'Built for the morning rush'), h('p', { class: 'yui-section__lead' }, 'Orders, tickets and stock in one screen, in Arabic and English.')) },
  { name: 'Hero', group: 'Layout', axes: { tone: TONE_KEYS, variant: ['plain', 'gradient', 'split'] }, defaults: { tone: 'brand', variant: 'gradient' }, css: HERO_CSS, render: (p) => h('div', { class: p.cls() }, h('span', { class: 'yui-hero__badge' }, 'New \u00b7 split bills'), h('h1', { class: 'yui-hero__title' }, 'The till your baristas actually like'), h('p', { class: 'yui-hero__lead' }, 'Fast order entry, live tickets and a menu you can edit from your phone.'), h('div', { class: 'yui-hero__actions' }, h('button', { class: 'yui-button yui-button--solid yui-button--brand yui-button--lg', type: 'button' }, 'Start free'), h('button', { class: 'yui-button yui-button--outline yui-button--brand yui-button--lg', type: 'button' }, 'See a demo'))) },
  { name: 'PricingCard', base: 'pricing', group: 'Layout', axes: { tone: TONE_KEYS, variant: ['default', 'featured', 'soft'] }, defaults: { tone: 'brand', variant: 'featured' }, css: PRICING_CSS, render: (p) => h('div', { class: p.cls() }, h('span', { class: 'yui-pricing__name' }, 'Cafe'), h('div', {}, h('span', { class: 'yui-pricing__price' }, 'EGP 499'), h('span', { class: 'yui-pricing__period' }, ' / month')), h('ul', { class: 'yui-pricing__features' }, h('li', {}, '\u2713 Unlimited orders'), h('li', {}, '\u2713 2 staff accounts'), h('li', {}, '\u2713 Arabic and English')), h('button', { class: 'yui-button yui-button--solid yui-button--brand yui-button--md', type: 'button' }, 'Choose Cafe')) },
  { name: 'Testimonial', group: 'Layout', axes: { tone: TONE_KEYS, variant: ['default', 'quote', 'plain'] }, defaults: { tone: 'brand', variant: 'default' }, css: TESTIMONIAL_CSS, render: (p) => h('figure', { class: p.cls() }, h('blockquote', { class: 'yui-testimonial__quote' }, '\u201cWe cut the morning queue in half. The baristas stopped writing tickets by hand.\u201d'), h('figcaption', { class: 'yui-testimonial__who' }, h('span', { class: 'yui-avatar yui-avatar--sm yui-avatar--brand' }, 'NA'), h('span', {}, h('div', { class: 'yui-testimonial__name' }, 'Nour Adel'), h('div', { class: 'yui-testimonial__role' }, 'Owner, Azura Cafe')))) },
  { name: 'FeatureCard', base: 'feature', group: 'Layout', axes: { tone: TONE_KEYS, variant: ['plain', 'bordered', 'raised'] }, defaults: { tone: 'brand', variant: 'bordered' }, css: FEATURE_CSS, render: (p) => h('div', { class: p.cls() }, h('span', { class: 'yui-feature__icon', 'aria-hidden': 'true' }, '\u25c8'), h('h3', { class: 'yui-feature__title' }, 'Live kitchen tickets'), h('p', { class: 'yui-feature__body' }, 'Orders land on the bar screen the moment they are paid.')) },
];
