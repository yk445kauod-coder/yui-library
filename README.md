<p align="center"><img src="brand/banner.svg" alt="YUI - a spec-driven UI library" width="100%"></p>

# YUI

**59 components that actually work.** Tabs switch, accordions expand, menus close
on Escape, modals trap focus, toasts dismiss, the command palette filters as you
type. Plain HTML, one stylesheet, one small script - no framework required.

<p align="center">
  <a href="https://yk445kauod-coder.github.io/yui-library/"><strong>▶ Live gallery</strong></a>
  · every component with its markup · light and dark
</p>
<p align="center"><img src="docs/preview.png" alt="The YUI gallery: usage, a composed showcase, then every variant with its code" width="100%"></p>

## Use it

```html
<link rel="stylesheet" href="yui.css">

<div data-yui="tabs" class="yui-tabs yui-tabs--brand yui-tabs--underline">
  <!-- markup from the gallery, or your own -->
</div>

<script type="module">
  import { init } from './yui.js';
  init();
</script>
```

`init()` scans the page once and wires every `data-yui` root. It is idempotent,
so calling it after adding markup is safe.

```bash
git clone https://github.com/yk445kauod-coder/yui-library
cd yui-library && pnpm install && pnpm build   # dist/ is the whole product
pnpm test                                      # 18 tests, including the behaviours
```

## What is interactive

| Component | Behaviour |
|---|---|
| Tabs | click or arrow keys switch panels, `aria-selected` follows |
| Accordion | toggles `aria-expanded` and the panel's `hidden` |
| Menu, Popover | open on click or ArrowDown, arrow-key navigation, Escape and outside click close |
| Modal, Drawer | open/close, focus moves in, Tab is trapped, Escape closes, focus returns |
| Tooltip | shows on hover and keyboard focus (CSS only) |
| Toast, Tag | dismiss button removes the element and emits `yui:dismiss` |
| CommandPalette | filters items and groups as you type, shows an empty state |
| SegmentedControl | keeps exactly one option pressed |
| Switch, Checkbox, Radio, Select, Slider, FileUpload | native inputs, styled only |

The rest - layout, display and feedback blocks - are static by nature. Nothing
in the gallery pretends to be wired when it is not.

## Your content, not the demo copy

Every component that shows text accepts `children`, so the demo copy is a
default, not a constraint:

```js
render('Button', { children: 'Ship it' });
render('Badge', { children: '3 left' });
render('Toast', { children: 'Saved to drafts.' });
render('Button', { props: { id: 'save', 'aria-label': 'Save changes', 'data-testid': 'save' } });
```

`props` are spread onto the root element, so ids, `aria-*` and `data-*` land
where you expect. The components that take content are marked `content: true`
in their spec.

## One component, one stylesheet

`dist/yui.css` is the whole library. If you want only a button:

```html
<link rel="stylesheet" href="dist/css/base.css">
<link rel="stylesheet" href="dist/css/button.css">
```

`base.css` holds the tokens and the reset; every component has its own file
(`dist/css/tabs.css`, `dist/css/modal.css`, ...). 59 files, no build step.

## React, if you want it

```jsx
import { Button, Tabs } from 'yui-library/react';
import 'yui-library/css';

<Button variant="outline" tone="danger" size="lg">Cancel order</Button>
```

Axis names are props. Content is `children`. The behaviours are DOM-based, so
call `init()` once after mount (it works the same in React, Vue or Astro).

## How it is built

`packages/compiler` is the whole build. A component is a spec:

```js
export const button = {
  name: 'Button',
  group: 'Actions',
  content: true,
  axes: { variant: ['solid', 'soft', 'outline', 'ghost', 'link'], tone: TONE_KEYS, size: SIZES },
  defaults: { variant: 'solid', tone: 'brand', size: 'md' },
  css: BUTTON_CSS,
  render: (p) => h('button', { class: p.cls(), type: 'button', ...p.props }, p.slot('Save changes')),
};
```

`render` returns one tree; the compiler emits HTML, React and CSS from it, and
expands the axes into the catalogue (59 components, 1,872 variants).

| Output | What it is |
|---|---|
| `dist/yui.css` | tokens for light and dark, reset, every component |
| `dist/css/*.css` | one file per component, plus `base.css` |
| `dist/yui.js` | `render()`, `mount()`, `init()`, `setTheme()`, `theme()` |
| `dist/yui-react.js` | one React component per spec |
| `dist/catalog.json` | every variant with its id, classes and markup |
| `dist/index.html` | the gallery, with copyable markup for every component |

```bash
node packages/compiler/cli.mjs check   # validates specs, exits 1 on error
node packages/compiler/cli.mjs stats   # counts per group
```

`check` fails on a duplicate name, an empty axis, a default outside its axis, or
a missing stylesheet, so the catalogue cannot drift away from the specs.

## Tests

`pnpm test` runs 18 tests:

1. The catalogue builds with no spec errors.
2. At least 50 components and 1,000 variants.
3. Every variant renders markup containing its component class, with no `undefined`.
4. React and HTML produce identical markup for all 1,872 variants.
5. Every `<button>` declares a `type`; every `<input>` is labelled.
6. The stylesheet covers every component and tone.
7. The build writes the catalogue, stylesheet and gallery.
8. The React bundle exports one component per spec and renders correctly.
9. The vanilla bundle renders strings and rejects unknown names.

10-18. The behaviours, in jsdom: tabs switch and respond to arrow keys,
accordion toggles, menu closes on Escape, modal traps focus and restores it,
toast dismisses, palette filters, segmented control keeps one option pressed,
`children` replace the demo copy, and `props` reach the root element.

## Design tokens

Seven tones (`neutral, brand, success, warning, danger, info, accent`), three
sizes, light and dark themes. Colours are derived from a tone hue, so no
component hard-codes one: the variant rules read `--_tone-*`, and one rule per
tone per component maps those to the palette.

Accessibility is part of the specs: focus-visible rings, `aria-*` on every
interactive piece, `role` on dialogs and progress bars, reduced-motion support,
and logical properties (`border-inline-start`, `margin-inline`) so the library
works in right-to-left layouts.

## Status

Version 3.0.0. Not published to npm yet; build it from source. There is no
versioned docs site beyond the generated gallery and no visual regression test -
the screenshots in this README are real captures, regenerated by
`./scripts/screenshot.sh`.

## Gallery

| Light | Dark |
|---|---|
| ![YUI gallery in light mode](docs/preview.png) | ![YUI gallery in dark mode](docs/preview-dark.png) |

The page opens with a usage block, then a composition built from the specs
themselves (navbar, hero, stats, tabs, accordion, cards, a form with an error
state, a table), then every component with its markup behind a **Code** toggle.

## License

MIT, see [LICENSE](LICENSE).
