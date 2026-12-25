// Design tokens. Every colour is derived from a tone hue so the seven tones stay
// consistent across light and dark without hand-picking 70 values.

export const TONES = {
  neutral: { hue: 220, sat: 8 },
  brand: { hue: 258, sat: 72 },
  success: { hue: 152, sat: 58 },
  warning: { hue: 38, sat: 88 },
  danger: { hue: 0, sat: 70 },
  info: { hue: 205, sat: 78 },
  accent: { hue: 330, sat: 74 },
};

export const SIZES = ['sm', 'md', 'lg'];

export const SCALE = {
  radius: { sm: '6px', md: '10px', lg: '16px', pill: '999px' },
  space: { 1: '4px', 2: '8px', 3: '12px', 4: '16px', 5: '24px', 6: '32px', 7: '48px' },
  font: { xs: '12px', sm: '13px', md: '15px', lg: '17px', xl: '22px', xxl: '32px' },
  line: { tight: '1.25', normal: '1.5', loose: '1.7' },
  duration: { fast: '120ms', base: '180ms', slow: '260ms' },
  ring: '0 0 0 3px',
};

const toneVars = (mode, tone, { hue, sat }) => {
  const dark = mode === 'dark';
  const fg = dark ? `hsl(${hue} ${Math.round(sat * 0.55)}% 76%)` : `hsl(${hue} ${sat}% 32%)`;
  const bg = dark ? `hsl(${hue} ${Math.round(sat * 0.35)}% 15%)` : `hsl(${hue} ${Math.round(sat * 0.55)}% 96%)`;
  const border = dark ? `hsl(${hue} ${Math.round(sat * 0.4)}% 28%)` : `hsl(${hue} ${Math.round(sat * 0.45)}% 86%)`;
  const solid = dark ? `hsl(${hue} ${Math.round(sat * 0.8)}% 56%)` : `hsl(${hue} ${sat}% 46%)`;
  const solidHover = dark ? `hsl(${hue} ${Math.round(sat * 0.8)}% 62%)` : `hsl(${hue} ${sat}% 40%)`;
  const onSolid = dark ? `hsl(${hue} 40% 8%)` : '#ffffff';
  const prefix = `--yui-${tone}`;
  return [
    `${prefix}-fg: ${fg};`,
    `${prefix}-bg: ${bg};`,
    `${prefix}-border: ${border};`,
    `${prefix}-solid: ${solid};`,
    `${prefix}-solid-hover: ${solidHover};`,
    `${prefix}-on-solid: ${onSolid};`,
  ];
};

const baseVars = (mode) => {
  const dark = mode === 'dark';
  return [
    `--yui-surface: ${dark ? 'hsl(224 22% 9%)' : '#ffffff'};`,
    `--yui-surface-raised: ${dark ? 'hsl(224 20% 13%)' : 'hsl(220 20% 99%)'};`,
    `--yui-surface-sunken: ${dark ? 'hsl(224 24% 6%)' : 'hsl(220 22% 96%)'};`,
    `--yui-ink: ${dark ? 'hsl(220 18% 92%)' : 'hsl(224 30% 12%)'};`,
    `--yui-ink-muted: ${dark ? 'hsl(220 12% 66%)' : 'hsl(220 12% 42%)'};`,
    `--yui-ink-subtle: ${dark ? 'hsl(220 10% 52%)' : 'hsl(220 10% 56%)'};`,
    `--yui-border: ${dark ? 'hsl(220 14% 22%)' : 'hsl(220 16% 88%)'};`,
    `--yui-border-strong: ${dark ? 'hsl(220 14% 32%)' : 'hsl(220 14% 74%)'};`,
    `--yui-focus: hsl(258 90% 62%);`,
    `--yui-shadow-sm: 0 1px 2px hsl(220 40% 12% / ${dark ? 0.5 : 0.06});`,
    `--yui-shadow-md: 0 6px 18px hsl(220 40% 12% / ${dark ? 0.55 : 0.1});`,
    `--yui-shadow-lg: 0 24px 60px hsl(220 40% 12% / ${dark ? 0.6 : 0.16});`,
    `--yui-radius-sm: ${SCALE.radius.sm};`,
    `--yui-radius-md: ${SCALE.radius.md};`,
    `--yui-radius-lg: ${SCALE.radius.lg};`,
    `--yui-radius-pill: ${SCALE.radius.pill};`,
    `--yui-font: 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;`,
    `--yui-font-mono: ui-monospace, 'JetBrains Mono', 'SF Mono', Menlo, monospace;`,
    `--yui-duration-fast: ${SCALE.duration.fast};`,
    `--yui-duration: ${SCALE.duration.base};`,
    `--yui-duration-slow: ${SCALE.duration.slow};`,
  ];
};

export function tokenCss() {
  const block = (mode, selector) => {
    const lines = [...baseVars(mode)];
    for (const [tone, cfg] of Object.entries(TONES)) lines.push(...toneVars(mode, tone, cfg));
    return `${selector} {\n  ${lines.join('\n  ')}\n}`;
  };
  return [
    block('light', ':root, [data-theme="light"]'),
    block('dark', '[data-theme="dark"]'),
    '@media (prefers-color-scheme: dark) {\n' + block('dark', ':root:not([data-theme="light"])').replace(/\n/g, '\n  ') + '\n}',
  ].join('\n\n');
}

export const RESET_CSS = `*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: var(--yui-font); color: var(--yui-ink); background: var(--yui-surface); }
.yui-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
@media (prefers-reduced-motion: reduce) { .yui-root * { transition-duration: 1ms !important; animation-duration: 1ms !important; } }`;

// One rule per tone per component keeps the CSS small: the variant rules read
// --_tone-* and never mention a colour themselves.
export function toneRules(selector, tones = Object.keys(TONES)) {
  return tones
    .map(
      (tone) => `${selector}--${tone} {\n  --_tone-fg: var(--yui-${tone}-fg);\n  --_tone-bg: var(--yui-${tone}-bg);\n  --_tone-border: var(--yui-${tone}-border);\n  --_tone-solid: var(--yui-${tone}-solid);\n  --_tone-solid-hover: var(--yui-${tone}-solid-hover);\n  --_tone-on-solid: var(--yui-${tone}-on-solid);\n}`,
    )
    .join('\n');
}

export const TONE_KEYS = Object.keys(TONES);
