// Shared by the Docs page section (ContractSection.tsx), the story side of the "Contract" tab
// (decorator.tsx) and the tab itself (Panel.tsx). No React, no DOM: plain contract logic.
import type { ComponentRef, Contract, ContractRule } from '@total-recall/contracts';
import type { AliasRef } from '../token-value';

export type { Contract, ContractRule };

export const ADDON_ID = 'total-recall/contract';
export const PANEL_ID = `${ADDON_ID}/panel`;
/** Story -> tab: the bindings for the current combination, or null. */
export const RESULT_EVENT = `${ADDON_ID}/result`;
/** Tab -> story: "send me the current data". */
export const REQUEST_EVENT = `${ADDON_ID}/request`;

/**
 * Story parameters (set in the stories file's meta):
 *   contract: the component's <Name>.contract.json
 *   contractDocs: { anatomy: props for the anatomy drawing, selector: the component root,
 *                   stackVariants: true to show every variant prop one under the other, not only size }
 */
export type ContractDocsParameter = { anatomy?: Record<string, unknown>; selector?: string; stackVariants?: boolean };
export type ContractParameters = { contract?: Contract; contractDocs?: ContractDocsParameter };

export const hasContract = (p?: ContractParameters) => !!p?.contract;

/** The prop's own name, as in code and Figma ("isInvalid"); the props a key stands for (a checkbox's checked); "State" for state. */
export const axisName = (c: Contract, key: string) =>
  key === 'state' ? c.figma.stateProperty : [...new Set(Object.values(c.props[key]?.args ?? { _: { [key]: '' } }).flatMap((a) => Object.keys(a)))].join(', ');

const values = (c: Contract, key: string): readonly string[] =>
  key === 'state' ? c.states : (c.props[key]?.values ?? []);

/**
 * A binding's `when` in plain words:
 *   { appearance: ['outlined'], state: [default, hovered, pressed, focused] } -> "outlined · not disabled"
 */
export function whenText(c: Contract, when?: Readonly<Record<string, readonly string[]>>) {
  if (!when) return 'always';
  const parts: string[] = [];
  for (const [key, allowed] of Object.entries(when)) {
    const all = values(c, key);
    if (allowed.length >= all.length) continue;
    if (all.every((v) => v === 'true' || v === 'false')) {
      parts.push(allowed[0] === 'true' ? key : `not ${key}`);
      continue;
    }
    const excluded = all.filter((v) => !allowed.includes(v));
    parts.push(excluded.length < allowed.length ? `not ${excluded.join(' / ')}` : allowed.join(' / '));
  }
  return parts.length ? parts.join(' · ') : 'always';
}

/** Whether a set of props falls under figma.lockLightMode (Total Recall: inverse sits on surface/inverse). */
export function isLockedLight(c: Contract, props: Record<string, unknown>) {
  const lock = c.figma.lockLightMode;
  if (!lock) return false;
  return Object.entries(lock).every(([key, vals]) => vals.includes(String(props[key] ?? c.props[key]?.default)));
}

/** Storybook Docs URL for a story title, e.g. "Inputs/Form Label" -> /?path=/docs/inputs-form-label--docs. */
export const docsHref = (title: string) => `/?path=/docs/${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}--docs`;

/** Number of prop × state combinations the contract covers. */
export const combinationCount = (c: Contract) =>
  Object.values(c.props).reduce((n, p) => n * p.values.length, 1) * c.states.length;

/** The component props for one value of a contract prop: appearance: 'text', isInvalid: true, or the props the key stands for (checked → isSelected, isIndeterminate). */
export const argsFor = (c: Contract, key: string, value: string): Record<string, unknown> => ({ ...(c.props[key]?.args?.[value] ?? { [key]: value }) });

/** Which value of a contract prop the given component props stand for. */
export function valueFromArgs(c: Contract, key: string, args: Record<string, unknown>) {
  const def = c.props[key];
  if (!def) return '';
  const direct = args[key];
  if (typeof direct === 'string' && def.values.includes(direct)) return direct;
  if (!def.args) return String(direct ?? def.default);
  const matches = (m: Readonly<Record<string, unknown>>) =>
    Object.entries(m).every(([k, v]) => (args[k] ?? (typeof v === 'boolean' ? false : undefined)) === v);
  return def.values.filter((v) => v !== def.default).find((v) => def.args?.[v] && matches(def.args[v])) ?? def.default;
}

/** The current combination from story args (defaults filled in) and a live state. */
export function comboFrom(c: Contract, args: Record<string, unknown>, state: string) {
  const combo: Record<string, string> = {};
  for (const key of Object.keys(c.props)) combo[key] = valueFromArgs(c, key, args);
  combo.state = state;
  return combo;
}

export type ContractRow = {
  part: string;
  property: string;
  /** Token path (inputs.color.primary.filled.background) or text style name. */
  token: string;
  css?: string;
  textStyle?: string;
  /** Value in the current mode, when the component is on screen. */
  resolved?: string;
  /** What the token aliases (Figma variable names) and its final raw value, in the current mode. */
  alias?: AliasRef[];
  raw?: string;
  isColour?: boolean;
  /** true: the rendered component uses it; false: it doesn't; null: can't tell (part not rendered). */
  ok: boolean | null;
  /** Set when the part is a building block: the nested component whose contract lists the token. */
  via?: string;
};

export type ContractResult = {
  name: string;
  combo: Record<string, string>;
  axes: { key: string; name: string; value: string }[];
  theme: string;
  rows: ContractRow[];
};

/** The component a contract's `components` entry names, in either form. */
export const componentName = (ref: string | ComponentRef): string => (typeof ref === 'string' ? ref : ref.component);

/** Parts every interactive component has but the anatomy doesn't mark: they only show in a state. */
export const UNMARKED_PARTS: readonly string[] = ['state-overlay', 'focus-ring'];
/** The anatomy parts the Docs page numbers, in contract order. */
export const markedParts = (contract: Contract): string[] => contract.anatomy.filter((p) => !UNMARKED_PARTS.includes(p));
