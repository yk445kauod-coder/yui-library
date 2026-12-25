// One component tree, three outputs: HTML string, React element, custom element
// markup. Specs describe structure once; nothing is duplicated per target.

export const h = (tag, props = {}, ...children) => ({
  tag,
  props: props || {},
  children: children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false),
});

export const text = (value) => String(value);

export const kebab = (name) =>
  name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();

export const classNames = (...parts) => parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();

export const specBase = (spec) => 'yui-' + (spec.base || kebab(spec.name));

export function componentClass(spec, state = {}) {
  const base = specBase(spec);
  const mods = [];
  for (const axis of Object.keys(spec.axes || {})) {
    const value = state[axis] ?? spec.defaults?.[axis];
    if (value) mods.push(`${base}--${value}`);
  }
  return classNames(base, ...mods);
}

export function combinations(spec) {
  const axes = Object.entries(spec.axes || {});
  if (axes.length === 0) return [{}];
  return axes.reduce(
    (acc, [key, values]) => acc.flatMap((partial) => values.map((value) => ({ ...partial, [key]: value }))),
    [{}],
  );
}

export function entryId(spec, state) {
  const parts = Object.entries(state).map(([k, v]) => `${k}=${v}`);
  return parts.length ? `${spec.name}#${parts.join(',')}` : spec.name;
}

const VOID_TAGS = new Set(['br', 'hr', 'img', 'input', 'meta', 'link']);

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const attrName = (key) =>
  ({ className: 'class', htmlFor: 'for', tabIndex: 'tabindex', readOnly: 'readonly' }[key] || key);

const canonicalStyle = (value) =>
  String(value)
    .split(';')
    .map((part) => part.trim().replace(/\s*:\s*/, ':'))
    .filter(Boolean)
    .join(';');

function serializeAttrs(props) {
  const out = [];
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'children' || key === 'dangerouslySetInnerHTML') continue;
    const name = attrName(key);
    if (value === true) out.push(name);
    else if (name === 'style') out.push(`${name}="${escapeHtml(canonicalStyle(value))}"`);
    else out.push(`${name}="${escapeHtml(value)}"`);
  }
  return out.length ? ' ' + out.join(' ') : '';
}

export function toHtml(node) {
  if (node === null || node === undefined || node === false) return '';
  if (typeof node === 'string' || typeof node === 'number') return escapeHtml(node);
  if (Array.isArray(node)) return node.map(toHtml).join('');
  const { tag, props, children } = node;
  const open = `<${tag}${serializeAttrs(props)}>`;
  if (VOID_TAGS.has(tag)) return `<${tag}${serializeAttrs(props)}>`;
  return `${open}${children.map(toHtml).join('')}</${tag}>`;
}

// Specs use HTML attribute names so the same tree serialises to a string; React
// needs the DOM spellings for two of them.
export function parseStyle(value) {
  if (typeof value !== 'string') return value;
  const out = {};
  for (const declaration of value.split(';')) {
    const [rawKey, ...rest] = declaration.split(':');
    if (!rawKey || rest.length === 0) continue;
    const key = rawKey.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out[key] = rest.join(':').trim();
  }
  return out;
}

export function reactProps(props) {
  const out = { ...props };
  if ('style' in out) out.style = parseStyle(out.style);
  if ('class' in out) {
    out.className = out.class;
    delete out.class;
  }
  if ('for' in out) {
    out.htmlFor = out.for;
    delete out.for;
  }
  return out;
}

export function toReact(node, React) {
  if (node === null || node === undefined || node === false) return null;
  if (typeof node === 'string' || typeof node === 'number') return node;
  if (Array.isArray(node)) return node.map((child) => toReact(child, React) ?? null);
  const { tag, props, children } = node;
  return React.createElement(tag, reactProps(props), ...children.map((child) => toReact(child, React)));
}

// Axes pick a variant; `props` carries caller markup (id, aria-*, data-*),
// `children` replaces the demo copy, and `slot()` falls back to it.
export function renderSpec(spec, state = {}, target = 'html', React) {
  const { props: extraProps = {}, children, ...axes } = state;
  const merged = { ...spec.defaults, ...axes };
  const baseId = extraProps.id || 'yui-' + kebab(spec.name);
  const tree = spec.render({
    ...merged,
    props: extraProps,
    children,
    slot: (fallback) => (children === undefined || children === null ? fallback : children),
    id: (suffix) => (suffix ? `${baseId}-${suffix}` : baseId),
    cls: (extra) => classNames(componentClass(spec, merged), extra, extraProps.class),
  });
  return target === 'react' ? toReact(tree, React) : toHtml(tree);
}

export function validateSpec(spec) {
  const errors = [];
  if (!spec.name || !/^[A-Z][A-Za-z0-9]*$/.test(spec.name)) errors.push(`${spec.name}: name must be PascalCase`);
  if (typeof spec.render !== 'function') errors.push(`${spec.name}: render() is required`);
  if (!spec.group) errors.push(`${spec.name}: group is required`);
  for (const [axis, values] of Object.entries(spec.axes || {})) {
    if (!Array.isArray(values) || values.length === 0) errors.push(`${spec.name}: axis ${axis} has no values`);
    const fallback = spec.defaults?.[axis];
    if (fallback && !values.includes(fallback)) errors.push(`${spec.name}: default ${axis}=${fallback} is not in the axis`);
  }
  if (typeof spec.css !== 'string' || spec.css.trim() === '') errors.push(`${spec.name}: css is required`);
  return errors;
}

export function buildCatalog(specs) {
  const seen = new Set();
  const entries = [];
  const errors = [];
  for (const spec of specs) {
    errors.push(...validateSpec(spec));
    if (seen.has(spec.name)) errors.push(`${spec.name}: duplicate component name`);
    seen.add(spec.name);
    for (const state of combinations(spec)) {
      entries.push({
        id: entryId(spec, state),
        component: spec.name,
        group: spec.group,
        state,
        classes: componentClass(spec, state),
        html: renderSpec(spec, state),
      });
    }
  }
  return { entries, errors };
}
