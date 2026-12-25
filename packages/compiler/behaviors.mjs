// Behaviour layer: a small, dependency-free controller that gives the rendered
// markup its interactions. Markup stays plain HTML, so the same output works in
// React, Vue, Astro or a static page - call init() once after the DOM exists.

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const toArray = (list) => Array.prototype.slice.call(list);
const all = (root, selector) => toArray(root.querySelectorAll(selector));
const byId = (root, id) => (id ? root.querySelector('#' + id) : null);

function show(node) {
  if (!node) return;
  node.removeAttribute('hidden');
  node.setAttribute('aria-hidden', 'false');
}

function hide(node) {
  if (!node) return;
  node.setAttribute('hidden', '');
  node.setAttribute('aria-hidden', 'true');
}

function focusables(root) {
  return all(root, FOCUSABLE).filter((node) => !node.closest('[hidden]'));
}

/* ---------------------------------------------------------------- tabs */
function initTabs(root) {
  const tabs = all(root, '[role="tab"]');
  const panels = all(root, '[role="tabpanel"]');
  if (!tabs.length) return;

  const activate = (tab, focus = false) => {
    for (const other of tabs) {
      const on = other === tab;
      other.setAttribute('aria-selected', on ? 'true' : 'false');
      other.setAttribute('tabindex', on ? '0' : '-1');
    }
    for (const panel of panels) {
      const on = panel.id && panel.id === tab.getAttribute('aria-controls');
      panel.hidden = !on;
    }
    if (focus) tab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (event) => {
      const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (step) {
        event.preventDefault();
        activate(tabs[(index + step + tabs.length) % tabs.length], true);
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        activate(event.key === 'Home' ? tabs[0] : tabs[tabs.length - 1], true);
      }
    });
  });

  activate(tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0]);
}

/* ----------------------------------------------------------- accordion */
function initAccordion(root) {
  for (const head of all(root, '[data-yui-accordion-trigger]')) {
    head.addEventListener('click', () => {
      const open = head.getAttribute('aria-expanded') === 'true';
      head.setAttribute('aria-expanded', open ? 'false' : 'true');
      const body = byId(root, head.getAttribute('aria-controls'));
      if (body) body.hidden = open;
    });
  }
}

/* -------------------------------------------------------- menu / popover */
function initMenu(root) {
  const trigger = root.querySelector('[data-yui-trigger]');
  const panel = root.querySelector('[data-yui-menu]');
  if (!trigger || !panel) return;

  const items = () => all(panel, '[role="menuitem"], button, a[href]');
  const close = (refocus = false) => {
    hide(panel);
    trigger.setAttribute('aria-expanded', 'false');
    if (refocus) trigger.focus();
  };
  const open = () => {
    show(panel);
    trigger.setAttribute('aria-expanded', 'true');
    const first = items()[0];
    if (first) first.focus();
  };

  trigger.setAttribute('aria-expanded', 'false');
  trigger.addEventListener('click', () => (panel.hasAttribute('hidden') ? open() : close(true)));
  trigger.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    }
  });

  panel.addEventListener('keydown', (event) => {
    const list = items();
    const index = list.indexOf(document.activeElement);
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = list[(index + step + list.length) % list.length];
      if (next) next.focus();
    } else if (event.key === 'Tab') {
      close();
    }
  });

  document.addEventListener('click', (event) => {
    if (panel.hasAttribute('hidden')) return;
    if (!root.contains(event.target)) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hasAttribute('hidden')) close(true);
  });
}

/* ------------------------------------------------------- modal / drawer */
function initDialog(root) {
  const panel = root.querySelector('[data-yui-dialog]');
  if (!panel) return;
  const backdrop = root.querySelector('[data-yui-backdrop]');
  let restore = null;

  const close = () => {
    hide(panel);
    if (backdrop) hide(backdrop);
    if (restore && typeof restore.focus === 'function') restore.focus();
    restore = null;
  };
  const open = () => {
    restore = document.activeElement;
    show(panel);
    if (backdrop) show(backdrop);
    const first = focusables(panel)[0];
    if (first) first.focus();
  };

  for (const opener of all(root, '[data-yui-open]')) {
    opener.addEventListener('click', open);
  }
  for (const closer of all(root, '[data-yui-close]')) {
    closer.addEventListener('click', close);
  }
  if (backdrop) backdrop.addEventListener('click', close);

  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    const list = focusables(panel);
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

/* ----------------------------------------------------- dismiss (toast) */
function initDismiss(root) {
  for (const button of all(root, '[data-yui-dismiss]')) {
    button.addEventListener('click', () => {
      const target = button.closest('[data-yui-item]') || root;
      target.dispatchEvent(new CustomEvent('yui:dismiss', { bubbles: true }));
      if (target && typeof target.remove === 'function') target.remove();
    });
  }
}

/* ------------------------------------------------------------- palette */
function initPalette(root) {
  const input = root.querySelector('[data-yui-filter]');
  const items = all(root, '[data-yui-item]');
  if (!input || !items.length) return;
  const empty = root.querySelector('[data-yui-empty]');

  input.addEventListener('input', () => {
    const needle = input.value.trim().toLowerCase();
    let shown = 0;
    for (const item of items) {
      const hit = !needle || item.textContent.toLowerCase().includes(needle);
      item.hidden = !hit;
      if (hit) shown += 1;
    }
    for (const group of all(root, '[data-yui-group]')) {
      group.hidden = !all(group, '[data-yui-item]').some((item) => !item.hidden);
    }
    if (empty) empty.hidden = shown > 0;
  });
}

/* ----------------------------------------------------------- segmented */
function initSegmented(root) {
  const items = all(root, '[aria-pressed]');
  for (const item of items) {
    item.addEventListener('click', () => {
      for (const other of items) other.setAttribute('aria-pressed', other === item ? 'true' : 'false');
    });
  }
}

/* -------------------------------------------------------------- public */
const WIRING = {
  tabs: initTabs,
  accordion: initAccordion,
  menu: initMenu,
  popover: initMenu,
  dialog: initDialog,
  toast: initDismiss,
  tag: initDismiss,
  palette: initPalette,
  segmented: initSegmented,
};

export const behaviors = Object.keys(WIRING);

/** Wire every YUI root inside `root` (a Document or an element). */
export function init(root = typeof document !== 'undefined' ? document : null) {
  if (!root || typeof root.querySelectorAll !== 'function') return root;
  for (const [name, wire] of Object.entries(WIRING)) {
    for (const node of all(root, '[data-yui="' + name + '"]')) {
      if (node.__yuiWired) continue;
      node.__yuiWired = true;
      wire(node);
    }
  }
  return root;
}

/** init() now if the DOM is parsed, otherwise on DOMContentLoaded. */
export function autoInit(doc = typeof document !== 'undefined' ? document : null) {
  if (!doc) return;
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', () => init(doc), { once: true });
  else init(doc);
}
