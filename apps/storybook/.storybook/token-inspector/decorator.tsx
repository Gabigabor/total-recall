// Story side of the "Tokens" tab (ported from the InGrid repository): works out which tokens the rendered component is using
// right now (current props, interaction state and colour mode) and sends them to the tab. It reads
// the root and every part (data-part), so tokens set on an inner element show up too.
//
// The browser only exposes final values (#7fbd00), so the token names come from the CSS rules
// themselves: we find every rule that matches the element, pick the winning declaration the way
// the cascade does (specificity, then source order) and read the var(--tr-…) it points to.
import React, { useLayoutEffect, useRef } from 'react';
import type { Decorator } from '@storybook/react-vite';
import { addons } from 'storybook/preview-api';
import { aliasChain, aliasRefs, rawValue, shortValue, type Theme } from '../tokens-css';
import {
  REQUEST_EVENT,
  RESULT_EVENT,
  isTokenInspectorOff,
  type TokenInspectorParameter,
  type TokenResult,
  type TokenRow,
} from './shared';

type Declaration = { prop: string; value: string; selector: string; specificity: number; order: number };

const STATE_PROPS: Record<string, string> = {
  '--_hover': 'data-hovered',
  '--_pressed': 'data-pressed',
  '--_focus': 'data-focus-visible',
};
const LABELS: Record<string, string> = {
  '--_bg': 'Background',
  '--_border': 'Border',
  '--_label': 'Label colour',
  '--_hover': 'Hover overlay',
  '--_pressed': 'Pressed overlay',
  '--_focus': 'Focus overlay',
  '--_padding-x': 'Horizontal padding',
  '--_border-width': 'Border width',
  '--_icon': 'Icon size',
  outline: 'Focus ring',
  'outline-offset': 'Focus ring offset',
};
// Plumbing that only points at other private properties (the overlay shows whichever of
// --_hover / --_pressed / --_focus is active), so it carries no token of its own.
const SKIP = new Set(['--_overlay']);

const label = (prop: string): string => {
  const [name = '', pseudo] = prop.split('::');
  const base = LABELS[name] ?? name.replace(/^--_/, '').replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
  return pseudo ? `${base} (${pseudo})` : base;
};

/** (ids, classes/attributes/pseudo-classes, types) packed into one comparable number. */
function specificity(selector: string) {
  const s = selector.replace(/::[\w-]+/g, '');
  const ids = (s.match(/#[\w-]+/g) ?? []).length;
  const classes = (s.match(/\.[\w-]+|\[[^\]]*\]|:[\w-]+/g) ?? []).length;
  const types = (s.replace(/\[[^\]]*\]/g, '').match(/(^|[\s>+~(])[a-z][\w-]*/gi) ?? []).length;
  return ids * 1e6 + classes * 1e3 + types;
}

function matchesSelector(el: Element, selector: string) {
  try {
    return el.matches(selector);
  } catch {
    return false; // pseudo-elements and selectors the browser can't test
  }
}

export function winningDeclarations(el: Element) {
  const winners = new Map<string, Declaration>();
  let order = 0;

  const visit = (rules: CSSRuleList) => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule) {
        order++;
        // A rule for a pseudo-element (.value::placeholder) applies to the element itself; its
        // properties are kept apart as "color::placeholder".
        const selectors = rule.selectorText.split(',').map((s) => s.trim());
        const matching = selectors.filter((s) => matchesSelector(el, s.replace(/::[\w-]+/g, '')));
        if (!matching.length) continue;
        const pseudo = matching.every((s) => /::[\w-]+/.test(s)) ? (matching[0]?.match(/::[\w-]+/)?.[0] ?? '') : '';
        const spec = Math.max(...matching.map(specificity));
        for (const [, name = '', raw = ''] of rule.style.cssText.matchAll(/([\w-]+)\s*:\s*([^;]+)/g)) {
          const value = raw.replace(/\s*!important\s*$/, '').trim();
          const prop = name + pseudo;
          // Kept: private properties, token uses, and uses of a private property (var(--_x)),
          // which tell which part a private property ends up on.
          if (SKIP.has(name) || (!name.startsWith('--_') && !value.includes('var(--tr-') && !value.includes('var(--_'))) continue;
          const current = winners.get(prop);
          if (!current || spec > current.specificity || (spec === current.specificity && order >= current.order)) {
            winners.set(prop, { prop, value, selector: matching.join(', '), specificity: spec, order });
          }
        }
      } else if (rule instanceof CSSMediaRule) {
        if (window.matchMedia(rule.conditionText).matches) visit(rule.cssRules);
      } else if (rule instanceof CSSSupportsRule) {
        visit(rule.cssRules);
      }
    }
  };

  for (const sheet of Array.from(document.styleSheets)) {
    try {
      visit(sheet.cssRules);
    } catch {
      // cross-origin stylesheet: not readable, and not ours
    }
  }
  return winners;
}

const isColour = (v: string) => !!v && !/^-?[\d.]+(px|rem)?$/.test(v) && CSS.supports('color', v);

/**
 * The rendered component as its contract parts: the root, every [data-part] inside it, and an
 * open popover's parts (a Select's menu and options live in a portal outside the root).
 */
export function componentParts(root: Element): { part: string; el: Element }[] {
  const els = new Set<Element>([root, ...Array.from(root.querySelectorAll('[data-part]'))]);
  if (root.querySelector('[aria-expanded="true"]')) {
    document.querySelectorAll('[data-part="menu"], [data-part="menu"] [data-part]').forEach((el) => els.add(el));
  }
  return [...els].map((el) => ({ part: el.getAttribute('data-part') ?? 'container', el }));
}

function inspect(root: Element, theme: Theme): TokenResult {
  const parts = componentParts(root);
  const declared = parts.map(({ part, el }) => ({ part, el, decls: [...winningDeclarations(el).values()] }));

  // A private property (--_border) is often set on the root and used by a part (the field's
  // border): show it under the part that uses it.
  const consumer = new Map<string, string>();
  for (const { part, el, decls } of declared) {
    for (const d of decls) {
      for (const m of d.value.matchAll(/var\((--_[\w-]+)/g)) {
        const name = m[1] ?? '';
        if (!consumer.has(name) || el !== root) consumer.set(name, part);
      }
    }
  }

  const rows: TokenRow[] = [];
  const seen = new Set<string>();
  for (const { part: ownPart, el, decls } of declared) {
    const style = getComputedStyle(el);
    for (const d of decls) {
      const part = d.prop.startsWith('--_') ? (consumer.get(d.prop) ?? ownPart) : ownPart;
      const key = `${part}|${d.prop}`;
      if (seen.has(key)) continue;
      const names = [...d.value.matchAll(/var\((--tr-[\w-]+)\)/g)].map((m) => m[1] ?? '');
      // Only properties a token sets are listed: a value without a token (transparent, 0) and a
      // plain use of a private property (color: var(--_value), shown through that property) are not.
      if (!names.length) continue;
      seen.add(key);
      const resolved = d.prop.startsWith('--_')
        ? style.getPropertyValue(d.prop).trim()
        : names.length === 1
          ? style.getPropertyValue(names[0] ?? '').trim()
          : style.getPropertyValue(d.prop).trim();
      const colour = isColour(resolved);
      rows.push({
        part,
        label: label(d.prop),
        prop: d.prop,
        tokens: names.map((name) => ({
          name,
          pointsTo: aliasChain(name, theme).map((c) => shortValue(`var(${c})`)),
          alias: aliasRefs(name, theme),
          raw: rawValue(name, theme),
        })),
        value: d.value,
        resolved,
        isColour: colour,
        selector: d.selector,
        group:
          d.prop in STATE_PROPS
            ? 'States'
            : /font|line-height|letter/.test(d.prop)
              ? 'Typography'
              : colour || d.prop === 'outline'
                ? 'Colour'
                : 'Size & spacing',
        active: d.prop in STATE_PROPS ? parts.some((p) => p.el.hasAttribute(STATE_PROPS[d.prop] ?? '')) : undefined,
      });
    }
  }
  // React Aria sets some states on an inner part (a field's input group, a select's button).
  const states = ['disabled', 'pressed', 'hovered', 'focus-visible', 'focus-within'].filter((s) =>
    parts.some((p) => p.el.hasAttribute(`data-${s}`)),
  );
  return { rows, state: states.length ? [...new Set(states.map((s) => (s === 'focus-within' ? 'focus-visible' : s)))].join(' + ') : 'default', theme };
}

function Inspector({ selector, theme, children }: { selector: string; theme: Theme; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const channel = addons.getChannel();
    let frame = 0;
    const send = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = root.querySelector(selector);
        channel.emit(RESULT_EVENT, el ? inspect(el, theme) : null);
      });
    };
    send();
    // Props, hover/press/focus and disabled all show up as attribute changes on the element.
    const observer = new MutationObserver(send);
    observer.observe(root, { attributes: true, childList: true, subtree: true });
    channel.on(REQUEST_EVENT, send);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      channel.off(REQUEST_EVENT, send);
    };
  }, [selector, theme]);

  return <div ref={ref}>{children}</div>;
}

/** Global decorator: active only on stories that set `parameters.tokenInspector.selector`. */
export const withTokenInspector: Decorator = (Story, context) => {
  const parameters = context.parameters as { tokenInspector?: TokenInspectorParameter };
  if (isTokenInspectorOff(parameters)) return <Story />;
  const theme: Theme = context.globals.theme === 'dark' ? 'dark' : 'light';
  return (
    <Inspector selector={parameters.tokenInspector!.selector!} theme={theme}>
      <Story />
    </Inspector>
  );
};
