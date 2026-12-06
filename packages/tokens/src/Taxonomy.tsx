// Blocks for the Foundation/Tokens › Taxonomy Docs page. Everything that can be counted or
// listed is read from src/ingrid.tokens.json, so the page can't drift from the tokens.
import React from 'react';
import doc from './ingrid.tokens.json';

type Json = Record<string, any>;
type Leaf = { path: string[]; type: string; value: unknown; css: string; scopes: string[]; description: string };

const figma = (doc as Json).$extensions['com.figma'];
const collections: { key: string; name: string; modes: string[] }[] = figma.collections;
const textStyleCount: number = figma.textStyles.length;
const shared: string[] = (doc as Json).$extensions['io.updown'].sharedTokens;

const TIER: Record<string, 1 | 2 | 3> = { primitives: 1, colors: 2, opacity: 2, sizes: 2, typography: 2 };
const tierOf = (key: string) => TIER[key] ?? 3;
const TIER_NAME = { 1: 'Primitive', 2: 'Semantic', 3: 'Category' } as const;
const SIZES = new Set(['xsmall', 'small', 'medium', 'large']);

function leaves(node: Json, path: string[] = [], out: Leaf[] = []): Leaf[] {
  if (node && typeof node === 'object' && '$type' in node) {
    const f = node.$extensions?.['com.figma'] ?? {};
    out.push({
      path,
      type: node.$type,
      value: node.$value,
      css: String(f.codeSyntax?.WEB ?? '').replace(/^var\((.*)\)$/, '$1'),
      scopes: f.scopes ?? [],
      description: node.$description ?? '',
    });
    return out;
  }
  for (const [k, v] of Object.entries(node ?? {})) if (!k.startsWith('$')) leaves(v as Json, [...path, k], out);
  return out;
}
const tokensOf = (key: string) => leaves((doc as Json)[key]);

/** "{colors.semantic.error.default}" → "semantic/error/default" (the Figma variable name). */
function figmaName(ref: unknown): string {
  if (typeof ref === 'object' && ref) {
    const r = ref as { color?: string; opacity?: string };
    return `${figmaName(r.color)} + ${figmaName(r.opacity)}`;
  }
  const m = /^\{([^}]+)\}$/.exec(String(ref));
  if (!m) return String(ref);
  return m[1]!.split('.').slice(1).join('/');
}
const nameOf = (l: Leaf) => l.path.join('/');

const code = (s: string) => <code>{s}</code>;
const list = (items: string[]) =>
  items.map((s, i) => (
    <React.Fragment key={s}>
      {i > 0 && ', '}
      {code(s)}
    </React.Fragment>
  ));

/** Tier diagram: primitives → semantic → category → components. */
export function TierDiagram() {
  const col = (tier: 1 | 2 | 3) => collections.filter((c) => tierOf(c.key) === tier).map((c) => c.name);
  const steps = [
    { title: '1 · Primitives', items: col(1), note: 'Raw values, named by value' },
    { title: '2 · Semantic', items: col(2), note: 'Roles; Colors has Light and Dark' },
    { title: '3 · Category', items: [...col(3), 'Text styles'], note: 'What components use, named by role' },
    { title: 'Components', items: ['+ shared semantic tokens'], note: 'Focus ring, state overlays, disabled' },
  ];
  const box: React.CSSProperties = {
    flex: '1 1 0',
    minWidth: 150,
    padding: '12px 14px',
    borderRadius: 8,
    border: '1px solid color-mix(in srgb, currentColor 20%, transparent)',
  };
  return (
    <div style={{ display: 'flex', alignItems: 'stretch', gap: 8, flexWrap: 'wrap', margin: '16px 0' }}>
      {steps.map((s, i) => (
        <React.Fragment key={s.title}>
          {i > 0 && <div style={{ alignSelf: 'center', opacity: 0.6 }} aria-hidden>→</div>}
          <div style={box}>
            <strong>{s.title}</strong>
            <div style={{ marginTop: 6 }}>{s.items.join(', ')}</div>
            <div style={{ marginTop: 6, fontSize: 13, opacity: 0.7 }}>{s.note}</div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

/** One row per collection: tier, modes, top-level groups, token count, CSS prefix. */
export function CollectionTable() {
  return (
    <table>
      <thead>
        <tr>
          <th>Collection</th>
          <th>Tier</th>
          <th>Modes</th>
          <th>Groups</th>
          <th>Tokens</th>
          <th>CSS prefix</th>
        </tr>
      </thead>
      <tbody>
        {collections.map((c) => {
          const t = tokensOf(c.key);
          const groups = [...new Set(t.map((l) => l.path[0]!))];
          const prefix = cssPrefix(c.key, t);
          return (
            <tr key={c.key}>
              <td>{c.name}</td>
              <td>
                {tierOf(c.key)} · {TIER_NAME[tierOf(c.key)]}
              </td>
              <td>{c.modes.join(', ')}</td>
              <td>{list(groups)}</td>
              <td>{t.length}</td>
              <td>{code(prefix)}</td>
            </tr>
          );
        })}
        <tr>
          <td>Text styles</td>
          <td>3 · Composite</td>
          <td>—</td>
          <td>{list(['Display', 'Headline', 'Title', 'Body', 'Label'])}</td>
          <td>{textStyleCount}</td>
          <td>{code('.ingrid-text-…')}</td>
        </tr>
      </tbody>
    </table>
  );
}

/** The CSS prefix a collection's tokens share, e.g. "--ingrid-input-". */
function cssPrefix(key: string, t: Leaf[]): string {
  if (tierOf(key) !== 3) return key === 'colors' ? '--ingrid-color-' : '--ingrid-';
  const first = t[0]?.css ?? '';
  return first.split('-').slice(0, 4).join('-') + '-';
}

/**
 * Groups of a collection: the path without its last segment, with small/medium/large folded
 * into {size}. Lists the token names and, for category collections, the semantic aliases.
 */
export function GroupTable({ collection, aliases = tierOf(collection) === 3 }: { collection: string; aliases?: boolean }) {
  const groups = new Map<string, { names: Set<string>; aliases: Set<string> }>();
  for (const l of tokensOf(collection)) {
    const segs = l.path.slice(0, -1).map((s) => (SIZES.has(s) ? '{size}' : s));
    const key = segs.join('/') || '(top level)';
    const g = groups.get(key) ?? { names: new Set(), aliases: new Set() };
    g.names.add(l.path.at(-1)!);
    g.aliases.add(figmaName(l.value));
    groups.set(key, g);
  }
  return (
    <table>
      <thead>
        <tr>
          <th>Group</th>
          <th>Tokens</th>
          {aliases && <th>Aliases</th>}
        </tr>
      </thead>
      <tbody>
        {[...groups].map(([key, g]) => (
          <tr key={key}>
            <td>{code(key)}</td>
            <td>{[...g.names].join(', ')}</td>
            {aliases && <td>{list([...g.aliases])}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** The shared semantic tokens, with their CSS names and descriptions. */
export function SharedTokenTable() {
  const all = new Map<string, Leaf>(collections.flatMap((c) => tokensOf(c.key).map((l) => [`${c.key}.${l.path.join('.')}`, l] as const)));
  return (
    <table>
      <thead>
        <tr>
          <th>Token</th>
          <th>CSS</th>
          <th>Use</th>
        </tr>
      </thead>
      <tbody>
        {shared.map((p) => {
          const l = all.get(p);
          return (
            <tr key={p}>
              <td>{code(p.split('.').slice(1).join('/'))}</td>
              <td>{code(l?.css ?? '')}</td>
              <td>{l?.description}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** One example per collection: Figma name → CSS name. */
export function CssSyntaxTable() {
  const rules: Record<string, string> = {
    primitives: '`--ingrid-<name>`',
    colors: '`--ingrid-color-<name>`, `semantic/` dropped',
    opacity: '`--ingrid-<name>`',
    sizes: '`--ingrid-<name>`',
    typography: '`--ingrid-<name>`',
  };
  const pick: Record<string, (l: Leaf) => boolean> = {
    colors: (l) => l.path[0] === 'semantic',
    sizes: (l) => l.path[0] === 'spacing',
  };
  return (
    <table>
      <thead>
        <tr>
          <th>Collection</th>
          <th>Pattern</th>
          <th>Example</th>
        </tr>
      </thead>
      <tbody>
        {collections.map((c) => {
          const t = tokensOf(c.key);
          const ex = t.find(pick[c.key] ?? ((l) => l.path.length > 2)) ?? t[0]!;
          const rule = rules[c.key] ?? `\`${cssPrefix(c.key, t)}<name>\`, \`color/\` and \`size/\` dropped`;
          return (
            <tr key={c.key}>
              <td>{c.name}</td>
              <td>{rule.split('`').map((s, i) => (i % 2 ? <code key={i}>{s}</code> : s))}</td>
              <td>
                {code(nameOf(ex))} → {code(ex.css)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** Scope combinations in use, with how many tokens carry each and an example. */
export function ScopeTable() {
  const LABEL: Record<string, string> = {
    FRAME_FILL: 'Frame fill',
    SHAPE_FILL: 'Shape fill',
    TEXT_FILL: 'Text fill',
    ALL_FILLS: 'All fills',
    STROKE_COLOR: 'Stroke colour',
    STROKE_FLOAT: 'Stroke width',
    CORNER_RADIUS: 'Corner radius',
    GAP: 'Gap',
    WIDTH_HEIGHT: 'Width/height',
    OPACITY: 'Layer opacity',
    EFFECT_COLOR: 'Effect colour',
    FONT_FAMILY: 'Font family',
    FONT_SIZE: 'Font size',
    LINE_HEIGHT: 'Line height',
    FONT_WEIGHT: 'Font weight',
    LETTER_SPACING: 'Letter spacing',
    FONT_STYLE: 'Font style',
  };
  const rows = new Map<string, { count: number; example: string }>();
  for (const c of collections) {
    if (c.key === 'primitives') continue;
    for (const l of tokensOf(c.key)) {
      const key = l.scopes.map((s) => LABEL[s] ?? s).join(', ') || 'None';
      const r = rows.get(key) ?? { count: 0, example: `${c.name}: ${nameOf(l)}` };
      r.count++;
      rows.set(key, r);
    }
  }
  return (
    <table>
      <thead>
        <tr>
          <th>Scopes</th>
          <th>Tokens</th>
          <th>Example</th>
        </tr>
      </thead>
      <tbody>
        {[...rows].sort((a, b) => b[1].count - a[1].count).map(([k, r]) => (
          <tr key={k}>
            <td>{k}</td>
            <td>{r.count}</td>
            <td>{code(r.example)}</td>
          </tr>
        ))}
        <tr>
          <td>None (hidden from pickers)</td>
          <td>{tokensOf('primitives').length}</td>
          <td>Every primitive</td>
        </tr>
      </tbody>
    </table>
  );
}
