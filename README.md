<p align="center"><img src="brand/banner.svg" alt="YUI - a spec-driven UI library" width="100%"></p>

# YUI

**59 components. 1,872 variants. One compiler.** Every variant is rendered, and
every variant is checked: the same component tree is compiled to HTML, to React
and to CSS, and the test suite proves all three agree.

<p align="center">
  <a href="https://yk445kauod-coder.github.io/yui-library/"><strong>▶ Live gallery</strong></a>
  · 59 components · 1,872 variants · light and dark · no build needed
</p>
<p align="center"><img src="docs/preview.png" alt="The YUI gallery: a composed showcase, then every variant" width="100%"></p>


```bash
pnpm install
pnpm build        # dist/ with css, vanilla, react, catalog and gallery
pnpm test         # 9 tests over all 1,872 variants
```

Open `dist/gallery.html` in a browser, or use the **live gallery**:
<https://yk445kauod-coder.github.io/yui-library/> — every variant, light and dark.

## What "1,872 variants" means

There are **59 base components**. Each declares the axes it actually has: a
`Button` has `variant × tone × size` (5 × 7 × 3 = 105 variants), a `Table` has
`variant × tone` (35), a `Stack` has `gap × align` (10). The compiler expands the
axes and produces one catalogue entry per combination.

| Group | Variants | Components |
|---|---:|---|
| Actions | 213 | Button, IconButton, ButtonGroup |
| Forms | 530 | Input, Textarea, Select, Checkbox, Radio, Switch, Slider, Field, SearchField, FileUpload, SegmentedControl |
| Display | 526 | Badge, Tag, Chip, Avatar, AvatarGroup, Card, Panel, Stat, Kbd, Divider, Skeleton, Spinner, Progress, Rating, Table, List, DescriptionList, Timeline, EmptyState |
| Feedback | 168 | Alert, Banner, Toast, Callout |
| Navigation | 182 | Breadcrumb, Tabs, Pagination, Navbar, Sidebar, Footer, Menu, Accordion, Steps, CommandPalette |
| Overlay | 126 | Modal, Drawer, Tooltip, Popover |
| Layout | 127 | Container, Stack, Grid, Section, Hero, PricingCard, Testimonial, FeatureCard |

This is breadth through variants, not 1,872 hand-written files. Each variant is a
real rendering with its own classes and styles, and each one is in the test suite.

## The compiler

`packages/compiler` is the whole build. A component is a spec:

```js
export const button = {
  name: 'Button',
  group: 'Actions',
  axes: { variant: ['solid', 'soft', 'outline', 'ghost', 'link'], tone: TONE_KEYS, size: SIZES },
  defaults: { variant: 'solid', tone: 'brand', size: 'md' },
  css: BUTTON_CSS,
  render: (p) => h('button', { class: p.cls(), type: 'button' }, 'Save changes'),
};
```

The `render` function returns one tree. The compiler emits from it:

| Output | What it is |
|---|---|
| `dist/yui.css` | tokens for light and dark, reset, and the CSS of every component |
| `dist/yui.js` | `render(name, props)`, `mount(el, name, props)`, `setTheme()`, `init()` |
| `dist/yui-react.js` | one React component per spec, `props` are the axes |
| `dist/catalog.json` | every variant with its id, classes and markup |
| `dist/gallery.html` | static gallery of all of them, with a theme toggle |

```bash
node packages/compiler/cli.mjs check   # validates specs, exits 1 on error
node packages/compiler/cli.mjs stats   # counts per group
```

`check` fails on a duplicate component name, an empty axis, or a default that is
not in its axis, so the catalogue cannot drift out of sync with the specs.

## Usage

React:

```jsx
import { Button, Card } from 'yui-library/react';
import 'yui-library/css';

<Card variant="elevated" tone="neutral">
  <Button variant="outline" tone="danger" size="lg">Cancel order</Button>
</Card>
```

Vanilla:

```js
import YUI from 'yui-library';

YUI.init();                 // restores the saved theme
YUI.mount(document.querySelector('#app'), 'Badge', { variant: 'solid', tone: 'success' });
YUI.setTheme('dark');
```

## Design tokens

Seven tones (`neutral, brand, success, warning, danger, info, accent`), three
sizes, and light plus dark themes. Every colour is derived from a tone hue, so a
component never hard-codes one: the variant rules read `--_tone-*`, and one rule
per tone per component maps those to the palette.

Accessibility is part of the specs: focus-visible rings, `aria-*` on every
interactive piece, `role` on dialogs and progress bars, reduced-motion support,
and logical properties (`border-inline-start`, `margin-inline`) so the library
works in right-to-left layouts.

## What the tests check

1. The catalogue builds with no spec errors.
2. There are at least 50 components and at least 1,000 variants.
3. Every variant renders markup containing its component class, with no `undefined`.
4. **React and HTML produce identical markup for all 1,872 variants.**
5. Every `<button>` declares a `type`; every `<input>` is labelled.
6. The stylesheet covers every component and tone.
7. The build writes the catalogue, stylesheet and gallery, and the gallery contains every variant.
8. The built React bundle exports one component per spec and renders correctly.
9. The built vanilla bundle renders strings and rejects unknown component names.

## Status

Version 2.0.0. The library is not published to npm yet; build it from source.
There is no documentation site, no dark-mode screenshot gallery, and no automated
visual regression test. The gallery is generated, not designed.

## Gallery

| Light | Dark |
|---|---|
| ![YUI gallery in light mode](docs/preview.png) | ![YUI gallery in dark mode](docs/preview-dark.png) |

The page opens with a composition built from the specs themselves (navbar, hero,
stats, cards, a form with an error state, a table), then lists every variant with
its `id` and the axes it came from. Both screenshots are real captures of
`dist/gallery.html`; regenerate them with `./scripts/screenshot.sh`.

## License

MIT, see [LICENSE](LICENSE).
