// Story side of the "Contract" tab: for the current props and the live interaction state, looks
// up what the contract says each part should use (contracts.json), then checks the rendered
// component against it (the CSS rules that actually apply) and sends both to the tab.
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import type { Decorator } from '@storybook/react-vite';
import { addons } from 'storybook/preview-api';
import { textStyles } from '@updown/tokens';
import contractsData from '../../../../packages/contracts/dist/contracts.json';
import { componentParts, winningDeclarations } from '../token-inspector/decorator';
import { aliasRefs, rawValue, type Theme } from '../tokens-css';
import { REQUEST_EVENT, RESULT_EVENT, axisName, componentName, comboFrom, hasContract, type Contract, type ContractParameters, type ContractResult, type ContractRow } from './shared';

type Binding = { part: string; property: string; token?: string; css?: string; textStyle?: string };
type Cell = { combo: Record<string, string>; bindings: Binding[] };
type Built = Contract & { matrix: Cell[] };
const built = (contractsData as unknown as { contracts: Built[] }).contracts;

/**
 * A building block's combination, read from its own element: data-<prop> attributes
 * (data-size="small", data-invalid present → "true") and data-disabled for the state.
 */
function nestedCombo(el: Element, c: Contract) {
  const combo: Record<string, string> = {};
  for (const [key, def] of Object.entries(c.props)) {
    const attr = el.getAttribute(`data-${key}`);
    const boolean = def.values.length === 2 && def.values.includes('true') && def.values.includes('false');
    combo[key] = boolean ? (attr !== null && attr !== 'false' ? 'true' : 'false') : attr && def.values.includes(attr) ? attr : def.default;
  }
  combo.state = el.hasAttribute('data-disabled') && c.states.includes('disabled') ? 'disabled' : 'default';
  return combo;
}

/** The contract state the element is in right now (React Aria's data attributes). */
function liveState(el: Element, c: Contract) {
  const order: [string, string][] = [
    ['data-disabled', 'disabled'],
    ['data-pressed', 'pressed'],
    ['data-hovered', 'hovered'],
    ['data-focus-visible', 'focused'],
    ['data-focus-within', 'focused'], // text fields show their focus ring on any focus
  ];
  // React Aria puts some of these on an inner element (a field's input group, a select's button).
  const has = (attr: string) => el.hasAttribute(attr) || el.querySelector(`[data-part][${attr}]`) !== null;
  const hit = order.find(([attr, state]) => has(attr) && c.states.includes(state));
  return hit ? hit[1] : 'default';
}

function check(el: Element, c: Contract, args: Record<string, unknown>, theme: string): ContractResult | null {
  const combo = comboFrom(c, args, liveState(el, c));
  const cell = built.find((b) => b.name === c.name)?.matrix.find((m) => Object.entries(combo).every(([k, v]) => m.combo[k] === v));
  if (!cell) return null;

  // Every --ingrid- token the CSS really applies, on the root and on each marked part (an open
  // menu included).
  const parts = new Map<string, Element>([[c.anatomy[0] ?? 'container', el]]);
  for (const { part, el: node } of componentParts(el)) if (node !== el && !parts.has(part)) parts.set(part, node);
  const used = new Set<string>();
  for (const node of parts.values()) {
    for (const d of winningDeclarations(node).values()) {
      for (const m of d.value.matchAll(/var\((--ingrid-[\w-]+)\)/g)) used.add(m[1] ?? '');
    }
  }

  const style = getComputedStyle(el);
  const mode: Theme = theme === 'dark' ? 'dark' : 'light';
  const row = (b: Binding, target: Element | undefined, via?: string): ContractRow => {
    if (b.textStyle) {
      const className = (textStyles as Record<string, string>)[b.textStyle];
      const ok = target ? !!className && (target.closest(`.${className}`) !== null || target.classList.contains(className)) : null;
      return { part: b.part, property: b.property, token: b.textStyle, textStyle: b.textStyle, ok, via };
    }
    const css = b.css ?? '';
    const resolved = getComputedStyle(target ?? el).getPropertyValue(css).trim() || style.getPropertyValue(css).trim();
    return {
      part: b.part,
      property: b.property,
      token: b.token ?? '',
      css,
      resolved,
      alias: aliasRefs(css, mode),
      raw: rawValue(css, mode),
      isColour: !!resolved && !/^-?[\d.]+(px|rem)?$/.test(resolved) && CSS.supports('color', resolved),
      ok: target ? used.has(css) : null,
      via,
    };
  };

  const rows: ContractRow[] = [];
  for (const b of cell.bindings) rows.push(row(b, parts.get(b.part)));
  // Building blocks (a field's FormLabel, FormHelperText): their tokens are in their own
  // contract, for the combination their element is in.
  for (const [part, ref] of Object.entries(c.components ?? {})) {
    const name = componentName(ref);
    const target = parts.get(part);
    const nested = built.find((n) => n.name === name);
    if (!target || !nested) continue;
    const combo = nestedCombo(target, nested);
    const nestedCell = nested.matrix.find((m) => Object.entries(combo).every(([k, v]) => m.combo[k] === v));
    for (const b of nestedCell?.bindings ?? []) rows.push(row({ ...b, part }, target, name));
  }

  return {
    name: c.name,
    combo,
    axes: Object.entries(combo).map(([key, value]) => ({ key, name: axisName(c, key), value })),
    theme,
    rows,
  };
}

function Watcher({ selector, contract, args, theme, children }: { selector: string; contract: Contract; args: Record<string, unknown>; theme: string; children: ReactNode }) {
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
        channel.emit(RESULT_EVENT, el ? check(el, contract, args, theme) : null);
      });
    };
    send();
    const observer = new MutationObserver(send);
    observer.observe(root, { attributes: true, childList: true, subtree: true });
    channel.on(REQUEST_EVENT, send);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      channel.off(REQUEST_EVENT, send);
    };
  }, [selector, contract, args, theme]);
  return <div ref={ref}>{children}</div>;
}

/** Global decorator: active on story pages whose meta sets parameters.contract. */
export const withContract: Decorator = (Story, context) => {
  const parameters = context.parameters as ContractParameters & { tokenInspector?: { selector?: string } };
  const selector = parameters.contractDocs?.selector ?? parameters.tokenInspector?.selector;
  if (context.viewMode !== 'story' || !hasContract(parameters) || !selector) return <Story />;
  return (
    <Watcher selector={selector} contract={parameters.contract!} args={context.args} theme={String(context.globals.theme ?? 'light')}>
      <Story />
    </Watcher>
  );
};
