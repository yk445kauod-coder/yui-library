import { renderSpec, componentClass } from './core.mjs';

export function createComponent(spec, React) {
  const Component = (props = {}) => {
    const state = {};
    const attrs = { ...props };
    for (const axis of Object.keys(spec.axes || {})) {
      if (props[axis] !== undefined) state[axis] = props[axis];
      delete attrs[axis];
    }
    delete attrs.children;
    return renderSpec(spec, { ...state, props: attrs, children: props.children }, 'react', React);
  };
  Component.displayName = spec.name;
  Component.className = (state = {}) => componentClass(spec, { ...spec.defaults, ...state });
  Component.axes = spec.axes || {};
  Component.group = spec.group;
  return Component;
}

export function createRegistry(specs, React) {
  const registry = {};
  for (const spec of specs) registry[spec.name] = createComponent(spec, React);
  return registry;
}
