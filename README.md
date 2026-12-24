# YUI Library

<p align="center"><img src="brand/banner.svg" alt="YUI Kit - a small React UI kit" width="100%"></p>

A small UI kit for React and vanilla JavaScript, styled with Tailwind CSS, with light and
dark themes.

> **Status: early.** The library currently ships three React components (`Container`,
> `Card`, `Button`) and a vanilla theme helper. It is **not** published to npm and there is
> no CDN build — build it from source.

## Repository layout

| Path | Contents |
|---|---|
| `packages/react/src/components/` | `Container.tsx`, `Card.tsx`, `Button.tsx` |
| `packages/core/` | Shared build config |
| `packages/vanilla/yui.js` | `YUI.setTheme()` / `YUI.init()` theme helper |
| `dist/` | Build output (git-ignored) |

## Build from source

```bash
pnpm install    # Tailwind and Vite, from pnpm-workspace.yaml
pnpm build      # writes dist/yui.css, dist/yui.js and dist/yui-react.js
```

`pnpm build` runs both package builds and then `scripts/assemble-dist.mjs`, which fails
loudly if an artefact is missing instead of leaving a half-built `dist/`.

## Usage

React:

```jsx
import { Button, Card, Container } from './packages/react/src';

<Container>
  <Card>
    <Card.Header>Welcome</Card.Header>
    <Card.Body>Content</Card.Body>
    <Button variant="primary">Click</Button>
  </Card>
</Container>
```

Vanilla:

```html
<script type="module">
  import YUI from './dist/yui.js';
  YUI.init();          // restores the saved theme
  YUI.setTheme('dark');
</script>
```

## Roadmap

More components, a test suite, and a real publish pipeline. Until then, copy what you need.

## License

MIT.

## Tests

```bash
npm test    # the vanilla theme helper, no dependencies needed
```
