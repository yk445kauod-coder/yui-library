import { h } from '../core.mjs';
import { TONE_KEYS } from '../tokens.mjs';

const BREADCRUMB_CSS = `
.yui-breadcrumb { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; font-size: 14px; color: var(--yui-ink-muted); }
.yui-breadcrumb__link { color: inherit; text-decoration: none; border-radius: 4px; }
.yui-breadcrumb__link:hover { color: var(--_tone-fg); text-decoration: underline; text-underline-offset: 3px; }
.yui-breadcrumb__sep { color: var(--yui-ink-subtle); }
.yui-breadcrumb__current { color: var(--yui-ink); font-weight: 600; }
.yui-breadcrumb--pill { padding: 4px 10px; border-radius: 999px; background: var(--yui-surface-sunken); }
`;

const TABS_CSS = `
.yui-tabs { display: grid; gap: 14px; }
.yui-tabs__list { display: flex; gap: 4px; border-block-end: 1px solid var(--yui-border); }
.yui-tabs__tab { padding: 10px 14px; font: inherit; font-size: 14px; font-weight: 600; color: var(--yui-ink-muted); background: none; border: 0; border-block-end: 2px solid transparent; margin-block-end: -1px; cursor: pointer; transition: color var(--yui-duration), border-color var(--yui-duration); }
.yui-tabs__tab:hover { color: var(--yui-ink); }
.yui-tabs__tab[aria-selected='true'] { color: var(--_tone-fg); border-block-end-color: var(--_tone-solid); }
.yui-tabs__tab:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--yui-focus); border-radius: 4px; }
.yui-tabs__panel { font-size: 14px; line-height: 1.6; color: var(--yui-ink-muted); }
.yui-tabs--pill .yui-tabs__list { border: 0; gap: 6px; padding: 4px; background: var(--yui-surface-sunken); border-radius: var(--yui-radius-md); }
.yui-tabs--pill .yui-tabs__tab { border: 0; border-radius: calc(var(--yui-radius-md) - 4px); margin: 0; }
.yui-tabs--pill .yui-tabs__tab[aria-selected='true'] { background: var(--yui-surface); box-shadow: var(--yui-shadow-sm); }
.yui-tabs--enclosed .yui-tabs__list { border: 0; gap: 2px; }
.yui-tabs--enclosed .yui-tabs__tab { border: 1px solid transparent; border-block-end: 0; border-start-start-radius: var(--yui-radius-md); border-start-end-radius: var(--yui-radius-md); margin: 0; }
.yui-tabs--enclosed .yui-tabs__tab[aria-selected='true'] { border-color: var(--yui-border); background: var(--yui-surface); }
`;

const PAGINATION_CSS = `
.yui-pagination { display: flex; align-items: center; gap: 4px; }
.yui-pagination__item { display: inline-grid; place-items: center; min-width: 36px; height: 36px; padding: 0 10px; font: inherit; font-size: 14px; font-weight: 600; color: var(--yui-ink-muted); background: none; border: 1px solid transparent; border-radius: var(--yui-radius-sm); cursor: pointer; }
.yui-pagination__item:hover:not([disabled]) { background: var(--yui-surface-sunken); color: var(--yui-ink); }
.yui-pagination__item[aria-current='page'] { background: var(--_tone-solid); color: var(--_tone-on-solid); border-color: transparent; }
.yui-pagination__item[disabled] { opacity: 0.4; cursor: not-allowed; }
.yui-pagination--outlined .yui-pagination__item { border-color: var(--yui-border); }
.yui-pagination--pill .yui-pagination__item { border-radius: 999px; }
`;

const NAVBAR_CSS = `
.yui-navbar { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 12px 20px; background: var(--yui-surface); border-block-end: 1px solid var(--yui-border); }
.yui-navbar__brand { display: flex; align-items: center; gap: 10px; font-weight: 750; font-size: 16px; letter-spacing: -0.01em; }
.yui-navbar__links { display: flex; align-items: center; gap: 4px; }
.yui-navbar__link { padding: 8px 12px; font-size: 14px; font-weight: 550; color: var(--yui-ink-muted); text-decoration: none; border-radius: var(--yui-radius-sm); }
.yui-navbar__link:hover { background: var(--yui-surface-sunken); color: var(--yui-ink); }
.yui-navbar__link[aria-current='page'] { color: var(--_tone-fg); background: var(--_tone-bg); }
.yui-navbar--raised { box-shadow: var(--yui-shadow-sm); border-block-end-color: transparent; }
.yui-navbar--sticky { position: sticky; inset-block-start: 0; z-index: 20; background: color-mix(in oklab, var(--yui-surface) 88%, transparent); }
`;

const SIDEBAR_CSS = `
.yui-sidebar { display: grid; gap: 4px; width: 240px; padding: 16px 12px; background: var(--yui-surface-raised); border-inline-end: 1px solid var(--yui-border); }
.yui-sidebar__group { margin: 14px 8px 6px; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--yui-ink-subtle); }
.yui-sidebar__link { display: flex; align-items: center; gap: 10px; padding: 9px 10px; font-size: 14px; font-weight: 550; color: var(--yui-ink-muted); text-decoration: none; border-radius: var(--yui-radius-sm); }
.yui-sidebar__link:hover { background: var(--yui-surface-sunken); color: var(--yui-ink); }
.yui-sidebar__link[aria-current='page'] { background: var(--_tone-bg); color: var(--_tone-fg); font-weight: 650; }
.yui-sidebar--flush { background: none; border-inline-end: 0; }
.yui-sidebar--compact { width: 200px; padding: 10px 8px; }
`;

const FOOTER_CSS = `
.yui-footer { display: grid; gap: 24px; padding: 32px 24px; border-block-start: 1px solid var(--yui-border); background: var(--yui-surface-raised); font-size: 14px; }
.yui-footer__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; }
.yui-footer__title { margin: 0 0 10px; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--yui-ink-subtle); }
.yui-footer__link { display: block; padding: 3px 0; color: var(--yui-ink-muted); text-decoration: none; }
.yui-footer__link:hover { color: var(--_tone-fg); }
.yui-footer__legal { display: flex; justify-content: space-between; gap: 16px; padding-block-start: 16px; border-block-start: 1px solid var(--yui-border); font-size: 13px; color: var(--yui-ink-subtle); }
.yui-footer--centered { text-align: center; }
`;

const MENU_CSS = `
.yui-menu { position: relative; display: inline-block; }
.yui-menu__trigger { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; font: inherit; font-size: 14px; font-weight: 600; color: var(--yui-ink); background: var(--yui-surface); border: 1px solid var(--yui-border); border-radius: var(--yui-radius-sm); cursor: pointer; }
.yui-menu__trigger:hover { background: var(--yui-surface-sunken); }
.yui-menu__trigger:focus-visible { outline: none; box-shadow: 0 0 0 3px var(--yui-focus); }
.yui-menu__panel { position: absolute; inset-block-start: calc(100% + 6px); inset-inline-start: 0; z-index: 30; display: grid; gap: 2px; min-width: 200px; padding: 6px; background: var(--yui-surface); border: 1px solid var(--yui-border); border-radius: var(--yui-radius-md); box-shadow: var(--yui-shadow-md); }
.yui-menu__panel[hidden] { display: none; }
.yui-menu__item { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 10px; font: inherit; font-size: 14px; text-align: start; color: var(--yui-ink); background: none; border: 0; border-radius: var(--yui-radius-sm); cursor: pointer; }
.yui-menu__item:hover, .yui-menu__item:focus-visible { background: var(--_tone-bg); color: var(--_tone-fg); outline: none; }
.yui-menu__sep { height: 1px; margin: 4px 0; background: var(--yui-border); }
.yui-menu--flat .yui-menu__panel { position: static; box-shadow: none; border: 0; padding: 0; margin-block-start: 6px; }
.yui-menu--danger .yui-menu__item:hover { background: var(--yui-danger-bg); color: var(--yui-danger-fg); }
`;

const ACCORDION_CSS = `
.yui-accordion { display: grid; border: 1px solid var(--yui-border); border-radius: var(--yui-radius-md); overflow: hidden; }
.yui-accordion__item + .yui-accordion__item { border-block-start: 1px solid var(--yui-border); }
.yui-accordion__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; padding: 14px 16px; font: inherit; font-size: 14px; font-weight: 650; text-align: start; color: var(--yui-ink); background: none; border: 0; cursor: pointer; }
.yui-accordion__head:hover { background: var(--yui-surface-sunken); }
.yui-accordion__head:focus-visible { outline: none; box-shadow: inset 0 0 0 2px var(--yui-focus); }
.yui-accordion__body { padding: 0 16px 14px; font-size: 14px; line-height: 1.6; color: var(--yui-ink-muted); }
.yui-accordion__chevron { transition: transform var(--yui-duration); color: var(--yui-ink-subtle); }
.yui-accordion__head[aria-expanded='true'] .yui-accordion__chevron { transform: rotate(180deg); }
.yui-accordion--flush { border: 0; border-radius: 0; }
`;

const STEPS_CSS = `
.yui-steps { display: flex; align-items: flex-start; margin: 0; padding: 0; list-style: none; }
.yui-steps__item { display: grid; justify-items: center; gap: 8px; flex: 1; position: relative; text-align: center; }
.yui-steps__item::before { content: ''; position: absolute; inset-block-start: 15px; inset-inline-start: -50%; width: 100%; height: 2px; background: var(--yui-border); }
.yui-steps__item:first-child::before { display: none; }
.yui-steps__marker { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 999px; font-size: 13px; font-weight: 700; color: var(--yui-ink-muted); background: var(--yui-surface); border: 2px solid var(--yui-border); position: relative; z-index: 1; }
.yui-steps__label { font-size: 13px; font-weight: 600; color: var(--yui-ink-muted); }
.yui-steps__item--done .yui-steps__marker { background: var(--_tone-solid); border-color: var(--_tone-solid); color: var(--_tone-on-solid); }
.yui-steps__item--current .yui-steps__marker { border-color: var(--_tone-solid); color: var(--_tone-fg); }
.yui-steps__item--current .yui-steps__label { color: var(--yui-ink); }
.yui-steps--vertical { flex-direction: column; }
.yui-steps--vertical .yui-steps__item { grid-template-columns: auto 1fr; justify-items: start; text-align: start; }
.yui-steps--vertical .yui-steps__item::before { display: none; }
`;

const CMD_CSS = `
.yui-command-palette { width: 560px; max-width: 100%; display: grid; background: var(--yui-surface); border: 1px solid var(--yui-border); border-radius: var(--yui-radius-lg); box-shadow: var(--yui-shadow-lg); overflow: hidden; }
.yui-command-palette__input { padding: 16px 18px; font: inherit; font-size: 16px; border: 0; border-block-end: 1px solid var(--yui-border); background: none; color: var(--yui-ink); }
.yui-command-palette__input:focus { outline: none; }
.yui-command-palette__list { display: grid; gap: 2px; padding: 8px; max-height: 320px; overflow: auto; }
.yui-command-palette__group { padding: 8px 10px 4px; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--yui-ink-subtle); }
.yui-command-palette__item { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 12px; font-size: 14px; border-radius: var(--yui-radius-sm); color: var(--yui-ink); }
.yui-command-palette__item[aria-selected='true'] { background: var(--_tone-bg); color: var(--_tone-fg); }
.yui-command-palette--compact .yui-command-palette__list { max-height: 200px; }

.yui-command-palette__empty { padding: 18px; font-size: 13px; color: var(--yui-ink-subtle); text-align: center; }
.yui-command-palette__empty[hidden] { display: none; }
.yui-command-palette__item[hidden], .yui-command-palette__group[hidden] { display: none; }
`;

export const navigationSpecs = [
  { name: 'Breadcrumb', group: 'Navigation', axes: { tone: TONE_KEYS, variant: ['plain', 'pill', 'chevron'] }, defaults: { tone: 'brand', variant: 'plain' }, css: BREADCRUMB_CSS, render: (p) => h('nav', { class: p.cls(), 'aria-label': 'Breadcrumb' }, h('a', { class: 'yui-breadcrumb__link', href: '#' }, 'Orders'), h('span', { class: 'yui-breadcrumb__sep' }, '/'), h('a', { class: 'yui-breadcrumb__link', href: '#' }, '#1042'), h('span', { class: 'yui-breadcrumb__sep' }, '/'), h('span', { class: 'yui-breadcrumb__current', 'aria-current': 'page' }, 'Receipt')) },
  {
    name: 'Tabs',
    group: 'Navigation',
    content: true,
    axes: { tone: TONE_KEYS, variant: ['underline', 'pill', 'enclosed'] },
    defaults: { tone: 'brand', variant: 'underline' },
    css: TABS_CSS,
    render: (p) => {
      const tabs = [
        { label: 'Menu', body: p.slot('Flat white, croissant, seasonal tart.') },
        { label: 'Orders', body: '12 open, 3 ready to collect.' },
        { label: 'Staff', body: '4 on shift, 1 on break.' },
      ];
      return h(
        'div',
        { class: p.cls(), 'data-yui': 'tabs' },
        h(
          'div',
          { class: 'yui-tabs__list', role: 'tablist' },
          tabs.map((tab, i) =>
            h(
              'button',
              {
                class: 'yui-tabs__tab',
                type: 'button',
                role: 'tab',
                id: p.id('tab-' + i),
                'aria-controls': p.id('panel-' + i),
                'aria-selected': i === 0 ? 'true' : 'false',
                tabindex: i === 0 ? '0' : '-1',
              },
              tab.label,
            ),
          ),
        ),
        tabs.map((tab, i) =>
          h(
            'div',
            {
              class: 'yui-tabs__panel',
              role: 'tabpanel',
              id: p.id('panel-' + i),
              'aria-labelledby': p.id('tab-' + i),
              tabindex: '0',
              hidden: i !== 0,
            },
            tab.body,
          ),
        ),
      );
    },
  },
  { name: 'Pagination', group: 'Navigation', axes: { tone: TONE_KEYS, variant: ['plain', 'outlined', 'pill'] }, defaults: { tone: 'brand', variant: 'plain' }, css: PAGINATION_CSS, render: (p) => h('nav', { class: p.cls(), 'aria-label': 'Pagination' }, h('button', { class: 'yui-pagination__item', type: 'button', disabled: true }, '\u2039'), h('button', { class: 'yui-pagination__item', type: 'button', 'aria-current': 'page' }, '1'), h('button', { class: 'yui-pagination__item', type: 'button' }, '2'), h('button', { class: 'yui-pagination__item', type: 'button' }, '3'), h('button', { class: 'yui-pagination__item', type: 'button' }, '\u203a')) },
  { name: 'Navbar', group: 'Navigation', axes: { tone: TONE_KEYS, variant: ['plain', 'raised', 'sticky'] }, defaults: { tone: 'brand', variant: 'plain' }, css: NAVBAR_CSS, render: (p) => h('nav', { class: p.cls() }, h('span', { class: 'yui-navbar__brand' }, 'Azura'), h('div', { class: 'yui-navbar__links' }, h('a', { class: 'yui-navbar__link', href: '#', 'aria-current': 'page' }, 'Menu'), h('a', { class: 'yui-navbar__link', href: '#' }, 'Orders'), h('a', { class: 'yui-navbar__link', href: '#' }, 'Reports'))) },
  { name: 'Sidebar', group: 'Navigation', axes: { tone: TONE_KEYS, variant: ['default', 'flush', 'compact'] }, defaults: { tone: 'brand', variant: 'default' }, css: SIDEBAR_CSS, render: (p) => h('aside', { class: p.cls() }, h('span', { class: 'yui-sidebar__group' }, 'Workspace'), h('a', { class: 'yui-sidebar__link', href: '#', 'aria-current': 'page' }, 'Dashboard'), h('a', { class: 'yui-sidebar__link', href: '#' }, 'Orders'), h('a', { class: 'yui-sidebar__link', href: '#' }, 'Menu'), h('span', { class: 'yui-sidebar__group' }, 'Settings'), h('a', { class: 'yui-sidebar__link', href: '#' }, 'Billing')) },
  { name: 'Footer', group: 'Navigation', axes: { tone: TONE_KEYS, variant: ['default', 'centered'] }, defaults: { tone: 'neutral', variant: 'default' }, css: FOOTER_CSS, render: (p) => h('footer', { class: p.cls() }, h('div', { class: 'yui-footer__grid' }, h('div', {}, h('p', { class: 'yui-footer__title' }, 'Product'), h('a', { class: 'yui-footer__link', href: '#' }, 'Menu'), h('a', { class: 'yui-footer__link', href: '#' }, 'Orders')), h('div', {}, h('p', { class: 'yui-footer__title' }, 'Company'), h('a', { class: 'yui-footer__link', href: '#' }, 'About'), h('a', { class: 'yui-footer__link', href: '#' }, 'Contact'))), h('div', { class: 'yui-footer__legal' }, h('span', {}, '\u00a9 2026 Azura'), h('span', {}, 'Privacy \u00b7 Terms'))) },
  {
    name: 'Menu',
    group: 'Navigation',
    axes: { tone: TONE_KEYS, variant: ['default', 'flat', 'danger'] },
    defaults: { tone: 'neutral', variant: 'default' },
    css: MENU_CSS,
    render: (p) =>
      h(
        'div',
        { class: p.cls(), 'data-yui': 'menu' },
        h('button', { class: 'yui-menu__trigger', type: 'button', 'data-yui-trigger': '', 'aria-haspopup': 'menu' }, 'Order actions', h('span', { 'aria-hidden': 'true' }, '⌄')),
        h(
          'div',
          { class: 'yui-menu__panel', role: 'menu', 'data-yui-menu': '', hidden: true },
          h('button', { class: 'yui-menu__item', type: 'button', role: 'menuitem' }, 'Edit order'),
          h('button', { class: 'yui-menu__item', type: 'button', role: 'menuitem' }, 'Duplicate'),
          h('button', { class: 'yui-menu__item', type: 'button', role: 'menuitem' }, 'Print receipt'),
          h('div', { class: 'yui-menu__sep' }),
          h('button', { class: 'yui-menu__item', type: 'button', role: 'menuitem' }, 'Cancel order'),
        ),
      ),
  },
  {
    name: 'Accordion',
    group: 'Navigation',
    content: true,
    axes: { tone: TONE_KEYS, variant: ['bordered', 'flush'] },
    defaults: { tone: 'brand', variant: 'bordered' },
    css: ACCORDION_CSS,
    render: (p) => {
      const items = [
        { q: 'Do you deliver?', a: p.slot('Within 4 km, 30 to 45 minutes.') },
        { q: 'Can I pay by card?', a: 'Visa, Mastercard and Meeza, in store or online.' },
        { q: 'Where is the receipt?', a: 'It is emailed the moment the order is paid.' },
      ];
      return h(
        'div',
        { class: p.cls(), 'data-yui': 'accordion' },
        items.map((item, i) =>
          h(
            'div',
            { class: 'yui-accordion__item' },
            h(
              'button',
              {
                class: 'yui-accordion__head',
                type: 'button',
                'data-yui-accordion-trigger': '',
                'aria-expanded': i === 0 ? 'true' : 'false',
                'aria-controls': p.id('body-' + i),
              },
              item.q,
              h('span', { class: 'yui-accordion__chevron', 'aria-hidden': 'true' }, '⌄'),
            ),
            h('div', { class: 'yui-accordion__body', id: p.id('body-' + i), role: 'region', hidden: i !== 0 }, item.a),
          ),
        ),
      );
    },
  },
  { name: 'Steps', group: 'Navigation', axes: { tone: TONE_KEYS, layout: ['horizontal', 'vertical'] }, defaults: { tone: 'brand', layout: 'horizontal' }, css: STEPS_CSS, render: (p) => h('ol', { class: p.cls() }, h('li', { class: 'yui-steps__item yui-steps__item--done' }, h('span', { class: 'yui-steps__marker' }, '1'), h('span', { class: 'yui-steps__label' }, 'Cart')), h('li', { class: 'yui-steps__item yui-steps__item--current' }, h('span', { class: 'yui-steps__marker' }, '2'), h('span', { class: 'yui-steps__label' }, 'Payment')), h('li', { class: 'yui-steps__item' }, h('span', { class: 'yui-steps__marker' }, '3'), h('span', { class: 'yui-steps__label' }, 'Done'))) },
  {
    name: 'CommandPalette',
    group: 'Navigation',
    axes: { tone: TONE_KEYS, variant: ['default', 'compact'] },
    defaults: { tone: 'brand', variant: 'default' },
    css: CMD_CSS,
    render: (p) =>
      h(
        'div',
        { class: p.cls(), 'data-yui': 'palette' },
        h('input', { class: 'yui-command-palette__input', type: 'search', placeholder: 'Search orders, menu, staff', 'aria-label': 'Search commands', 'data-yui-filter': '' }),
        h(
          'div',
          { class: 'yui-command-palette__list' },
          h(
            'div',
            { class: 'yui-command-palette__group', 'data-yui-group': '' },
            'Orders',
            h('div', { class: 'yui-command-palette__item', 'data-yui-item': '', 'aria-selected': 'true' }, h('span', {}, 'Open #1042'), h('span', { class: 'yui-kbd yui-kbd--sm' }, '↵')),
            h('div', { class: 'yui-command-palette__item', 'data-yui-item': '' }, h('span', {}, 'Refund #1039'), h('span', { class: 'yui-kbd yui-kbd--sm' }, '⇧R')),
          ),
          h(
            'div',
            { class: 'yui-command-palette__group', 'data-yui-group': '' },
            'Staff',
            h('div', { class: 'yui-command-palette__item', 'data-yui-item': '' }, h('span', {}, 'Add a shift'), h('span', { class: 'yui-kbd yui-kbd--sm' }, '⇧S')),
          ),
          h('p', { class: 'yui-command-palette__empty', 'data-yui-empty': '', hidden: true }, 'Nothing matches that.'),
        ),
      ),
  },
];
