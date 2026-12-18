// "Contract" section of every component's Docs page, drawn from its <Name>.contract.json.
// Everything visual is the real component, rendered live, so the page can't fall out of date.
import { createElement, useLayoutEffect, useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from 'react';
import { useOf } from '@storybook/addon-docs/blocks';
import { Icon, icons, type IconName } from '@total-recall/icons';
import contractsData from '../../../../packages/contracts/dist/contracts.json';
import { argsFor, axisName, componentName, combinationCount, docsHref, isLockedLight, whenText, type Contract, type ContractParameters, type ContractRule } from './shared';

type Render = (args: Record<string, unknown>) => ReactNode;
type Theme = 'light' | 'dark';

// ---- look (Total Recall tokens; the Docs page itself stays light) -----------------------------
const ink = 'var(--tr-color-surface-on-surface-default)';
const quiet = 'var(--tr-color-surface-on-surface-subtle)';
const line = 'var(--tr-color-border-subtle)';
const card: CSSProperties = { border: `1px solid ${line}`, borderRadius: 12, overflow: 'hidden', background: 'var(--tr-color-surface-default)' };
const h3: CSSProperties = { margin: '32px 0 12px', fontSize: 16, fontWeight: 600, color: ink };
const chip: CSSProperties = { display: 'inline-block', padding: '2px 8px', borderRadius: 6, background: 'var(--tr-color-surface-muted)', fontFamily: 'ui-monospace, monospace', fontSize: 12, color: ink };
const badge = (n: number): ReactNode => (
  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 22, height: 22, borderRadius: 11, background: 'var(--tr-color-primary-default)', color: 'var(--tr-color-primary-on-primary)', fontSize: 12, fontWeight: 600, flex: 'none' }}>{n}</span>
);

/** A stage for live examples: the chosen mode, or surface/inverse in Light for locked combinations. */
function Stage({ theme, inverse, height = 120, align = 'center', children }: { theme: Theme; inverse?: boolean; height?: number; align?: 'center' | 'start'; children: ReactNode }) {
  return (
    <div
      data-theme={inverse ? 'light' : theme}
      style={{
        minHeight: height, display: 'flex', alignItems: 'center', justifyContent: align === 'start' ? 'flex-start' : 'center', flexWrap: 'wrap', gap: 12, padding: 16,
        background: inverse ? 'var(--tr-color-surface-inverse)' : 'var(--tr-color-surface-muted)',
      }}
    >
      {children}
    </div>
  );
}

// ---- anatomy ----------------------------------------------------------------------------
type Callout = { n: number; part: string; bx: number; by: number; tx: number; ty: number };

function Anatomy({ contract, theme, nested, children }: { contract: Contract; theme: Theme; nested: (part: string) => ReactNode; children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [callouts, setCallouts] = useState<Callout[]>([]);
  // The component is drawn at its real size, never scaled; the stage grows to its height,
  // leaving room for the badge rows above and below.
  const [height, setHeight] = useState(220);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const root = stage.current;
    const el = content.current;
    if (!root || !el) return;
    const size = () => {
      setHeight(Math.max(180, Math.ceil(el.offsetHeight) + 88));
      setWidth(Math.ceil(el.offsetWidth));
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(root);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const root = stage.current;
    if (!root) return;
    const measure = () => {
      const box = root.getBoundingClientRect();
      const rectOf = (part: string) => {
        const el = root.querySelector(`[data-part="${part}"]`);
        // A text-only part (label, value, hint) can be a full-width block: point at its text.
        const textOnly = el && el.childNodes.length > 0 && [...el.childNodes].every((n) => n.nodeType === Node.TEXT_NODE);
        let r = el?.getBoundingClientRect();
        if (textOnly && el) {
          const range = document.createRange();
          range.selectNodeContents(el);
          const t = range.getBoundingClientRect();
          if (t.width > 0) r = t;
        }
        return r && r.width > 0 ? r : null;
      };
      const container = rectOf(contract.anatomy[0] ?? 'container');
      const rows: { top: Callout[]; bottom: Callout[] } = { top: [], bottom: [] };
      const bigFractions = { top: [0.06, 0.94, 0.5], bottom: [0.94, 0.06, 0.5] };
      const bigUsed = { top: 0, bottom: 0 };
      contract.anatomy.forEach((part, i) => {
        const row = i % 2 === 0 ? 'top' : 'bottom';
        // The focus ring has no box until the component is focused: point just outside the
        // container. Other parts not rendered in this example get no callout.
        let r = rectOf(part);
        // A part the browser draws (a textarea's resize grip) is marked by an empty span at its corner: point just inside it.
        const native = !r && contract.figma.native?.[part] && root.querySelector(`[data-part="${part}"]`);
        if (native) { const p = native.getBoundingClientRect(); r = new DOMRect(p.left - 8, p.top - 8, 8, 8); }
        if (!r && container && part === 'focus-ring') r = new DOMRect(container.left - 6, container.top - 6, container.width + 12, container.height + 12);
        if (!r) return;
        const big = container ? r.width >= container.width * 0.9 : false;
        const f = big ? (bigFractions[row][bigUsed[row]++ % 3] ?? 0.5) : 0.5;
        const tx = r.left - box.left + r.width * f;
        const ty = row === 'top' ? r.top - box.top + (big ? 3 : 0) : r.bottom - box.top - (big ? 3 : 0);
        rows[row].push({ n: i + 1, part, bx: tx, by: row === 'top' ? 18 : height - 18, tx, ty });
      });
      // Spread the badges of each row so they never overlap (at least 32 px apart).
      for (const row of [rows.top, rows.bottom]) {
        row.sort((a, b) => a.tx - b.tx);
        for (let i = 1; i < row.length; i++) {
          const prev = row[i - 1]!;
          const cur = row[i]!;
          cur.bx = Math.max(cur.bx, prev.bx + 32);
        }
        const overflow = (row.at(-1)?.bx ?? 0) - (box.width - 18);
        if (overflow > 0) row.forEach((c) => (c.bx -= overflow));
      }
      setCallouts([...rows.top, ...rows.bottom].sort((a, b) => a.n - b.n));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, [contract, theme, height]);

  return (
    // The stage is at least as wide as the component (plus room for the badges); when the parts
    // list no longer fits beside it, the list wraps below.
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' }}>
      <div ref={stage} data-theme={theme} style={{ position: 'relative', flex: `1 1 ${width + 64}px`, minWidth: `min(100%, ${width + 64}px)`, height, borderRadius: 12, background: 'var(--tr-color-surface-muted)' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div ref={content}>{children}</div>
        </div>
        <svg width="100%" height={height} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }} aria-hidden="true">
          {callouts.map((c) => (
            <g key={c.part}>
              <line x1={c.bx} y1={c.by} x2={c.tx} y2={c.ty} stroke={quiet} strokeWidth={1} />
              <circle cx={c.tx} cy={c.ty} r={2.5} fill={quiet} />
            </g>
          ))}
        </svg>
        {callouts.map((c) => (
          <span key={c.part} style={{ position: 'absolute', left: c.bx - 11, top: c.by - 11 }}>{badge(c.n)}</span>
        ))}
      </div>
      <ol style={{ flex: '0 0 280px', margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 8 }}>
        {contract.anatomy.map((part, i) => (
          <li key={part} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 13, color: ink }}>
            {badge(i + 1)}
            <code style={{ ...chip, whiteSpace: 'nowrap' }}>{part}</code>
            {nested(part)}
            {!callouts.some((c) => c.part === part) && <span style={{ fontSize: 12, color: quiet }}>not shown in this example</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

// ---- do / don't -------------------------------------------------------------------------
function RuleCard({ rule, kind, contract, render, theme }: { rule: ContractRule; kind: 'do' | 'dont'; contract: Contract; render: Render; theme: Theme }) {
  const example = rule.example ?? [];
  const inverse =
    rule.background === 'inverse' ||
    (rule.background !== 'surface' && example.length > 0 && example.every((p) => isLockedLight(contract, p)));
  const ok = kind === 'do';
  return (
    <div style={card}>
      {example.length > 0 && (
        <Stage theme={theme} inverse={inverse}>
          {example.map((props, i) => (
            <span key={i}>{render(props)}</span>
          ))}
        </Stage>
      )}
      <div style={{ borderTop: `3px solid ${ok ? 'var(--tr-color-success-default)' : 'var(--tr-color-error-default)'}`, padding: '10px 14px 12px' }}>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4, color: ok ? 'var(--tr-color-success-default)' : 'var(--tr-color-error-default)' }}>
          {ok ? '✓ Do' : '✕ Don’t'}
        </div>
        <div style={{ fontSize: 13, lineHeight: 1.5, color: ink }}>{rule.text}</div>
      </div>
    </div>
  );
}

// ---- the section ------------------------------------------------------------------------
export function ContractSection() {
  const resolved = useOf('meta');
  const meta = (resolved.type === 'meta' ? resolved.csfFile.meta : {}) as {
    component?: ComponentType<Record<string, unknown>>;
    render?: (args: Record<string, unknown>, context: unknown) => ReactNode;
    args?: Record<string, unknown>;
    parameters?: ContractParameters;
  };
  const contract = meta.parameters?.contract;
  const [theme, setTheme] = useState<Theme>('light');
  if (!contract) return null;

  const base = meta.args ?? {};
  // Sizes always show one under the other, left-aligned, so each is seen at its real width and
  // the sizes compare along one edge; other variant props too when contractDocs.stackVariants is
  // set (large components such as a modal).
  const stackVariants = meta.parameters?.contractDocs?.stackVariants === true;
  const stacked = (key: string) => key === 'size' || stackVariants;
  const render: Render = (props) => {
    const args = { ...base, ...props };
    if (meta.render) return meta.render(args, {});
    return meta.component ? createElement(meta.component, args) : null;
  };
  const all = (contractsData as unknown as { contracts: { name: string; resolvedTokens: Record<string, string>; storybook: { title: string } }[] }).contracts;
  const built = all.find((c) => c.name === contract.name);
  const components = Object.fromEntries(Object.entries(contract.components ?? {}).map(([part, ref]) => [part, componentName(ref)]));
  // A link to a building block's Docs page (opens in the whole Storybook, not inside this frame).
  const componentLink = (name: string) => {
    const title = all.find((c) => c.name === name)?.storybook.title;
    const label = title?.split('/').at(-1) ?? name;
    return title ? (
      <a href={docsHref(title)} target="_top" style={{ color: 'var(--tr-color-surface-on-surface-brand)' }}>{label}</a>
    ) : (
      <span>{label}</span>
    );
  };
  const partIcons = contract.icons ?? {};
  const slots = contract.iconSlots ?? {};
  // A part that is a building block links to it; a part that draws icons shows them by name.
  const nested = (part: string) => {
    const slot = slots[part];
    return (
    <>
      {components[part] && <span style={{ fontSize: 12, color: quiet }}>↳ {componentLink(components[part])}</span>}
      {partIcons[part]?.map((name) => (
        <span key={name} title={name in icons ? icons[name as IconName].description : undefined} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: quiet }}>
          {name in icons && <Icon name={name as IconName} style={{ fontSize: 16, color: ink }} />}
          <a href="/?path=/story/foundation-icons--all-icons" target="_top" style={{ color: 'inherit' }}>{name}</a>
        </span>
      ))}
      {slot && (
        <span title={slot.description} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: quiet, whiteSpace: 'nowrap' }}>
          swappable, default
          {slot.default in icons && <Icon name={slot.default as IconName} style={{ fontSize: 16, color: ink }} />}
          <a href="/?path=/story/foundation-icons--all-icons" target="_top" style={{ color: 'inherit' }}>{slot.default}</a>
        </span>
      )}
    </>
    );
  };
  const tokenCount = built ? Object.keys(built.resolvedTokens).length : undefined;
  const anatomyNumber = (part: string) => contract.anatomy.indexOf(part) + 1;

  const toggle = (
    <div role="radiogroup" aria-label="Examples colour mode" style={{ display: 'inline-flex', border: `1px solid ${line}`, borderRadius: 8, overflow: 'hidden' }}>
      {(['light', 'dark'] as const).map((t) => (
        <button
          key={t}
          role="radio"
          aria-checked={theme === t}
          onClick={() => setTheme(t)}
          style={{ border: 0, padding: '4px 12px', fontSize: 12, cursor: 'pointer', background: theme === t ? 'var(--tr-color-surface-muted)' : 'transparent', color: ink, fontWeight: theme === t ? 600 : 400 }}
        >
          {t === 'light' ? 'Light' : 'Dark'}
        </button>
      ))}
    </div>
  );

  return (
    // The Docs page around this section is always light, so the section pins Light mode too;
    // otherwise a dark OS setting (prefers-color-scheme) would give dark tokens on a light page.
    // Only the example stages follow the Light/Dark switch.
    <section data-theme="light" className="sb-unstyled" style={{ marginTop: 48, color: ink, fontFamily: 'var(--tr-font-family-sans)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', borderBottom: `1px solid ${line}`, paddingBottom: 12 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>Contract</h2>
        <span style={{ padding: '2px 10px', borderRadius: 6, fontSize: 12, fontWeight: 600, background: 'var(--tr-color-warning-subtle)', color: 'var(--tr-color-warning-on-warning-subtle)' }}>{contract.status}</span>
        <span style={{ fontSize: 13, color: quiet }}>
          category: {contract.category} · {combinationCount(contract)} combinations{tokenCount ? ` · ${tokenCount} tokens` : ''} · source: <code>{contract.name}.contract.json</code>
          {Object.keys(components).length > 0 && (
            <>
              {' · built from '}
              {[...new Set(Object.values(components))].map((name, i) => (
                <span key={name}>
                  {i > 0 && ', '}
                  {componentLink(name)}
                </span>
              ))}
            </>
          )}
        </span>
        <span style={{ marginLeft: 'auto' }}>{toggle}</span>
      </div>

      {/* Do / Don't */}
      <h3 style={h3}>Usage</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 16, alignItems: 'start' }}>
        {(['do', 'dont'] as const).map((kind) => (
          <div key={kind} style={{ display: 'grid', gap: 16 }}>
            {contract.rules[kind].map((rule, i) => (
              <RuleCard key={i} rule={rule} kind={kind} contract={contract} render={render} theme={theme} />
            ))}
          </div>
        ))}
      </div>

      {/* Anatomy */}
      <h3 style={h3}>Anatomy</h3>
      <Anatomy contract={contract} theme={theme} nested={nested}>
        {render({ ...(meta.parameters?.contractDocs?.anatomy ?? {}) })}
      </Anatomy>

      {/* Variants */}
      <h3 style={h3}>Variants</h3>
      <div style={{ display: 'grid', gap: 12 }}>
        {Object.entries(contract.props).map(([key, def]) => (
          <div key={key} style={card}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, padding: '10px 14px', borderBottom: `1px solid ${line}` }}>
              <b style={{ fontSize: 13 }}>{axisName(contract, key)}</b>
              {def.description && <span style={{ fontSize: 12, color: quiet }}>{def.description}</span>}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: stacked(key) ? 'minmax(0, 1fr)' : `repeat(${def.values.length}, minmax(0, 1fr))` }}>
              {def.values.map((value) => (
                <div key={value} style={{ display: 'grid', gridTemplateRows: '1fr auto' }}>
                  <Stage theme={theme} inverse={isLockedLight(contract, { [key]: value })} height={stacked(key) ? 72 : 96} align={stacked(key) ? 'start' : 'center'}>
                    {render(argsFor(contract, key, value))}
                  </Stage>
                  <div style={{ padding: '6px 10px', fontSize: 12, textAlign: stacked(key) ? 'start' : 'center', color: value === def.default ? ink : quiet, fontWeight: value === def.default ? 600 : 400 }}>
                    {value}
                    {value === def.default ? ' · default' : ''}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* States + accessibility */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 16 }}>
        <div>
          <h3 style={h3}>States</h3>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
            {contract.states.map((s) => (
              <span key={s} style={chip}>{s}</span>
            ))}
          </div>
          <p style={{ margin: 0, fontSize: 13, color: quiet, lineHeight: 1.5 }}>
            States are not props: hover, press and keyboard focus come from React Aria. Try them on the examples above, and see each state’s tokens in the Contract tab.
          </p>
        </div>
        <div>
          <h3 style={h3}>Accessibility</h3>
          <div style={{ fontSize: 13, lineHeight: 1.8 }}>
            <div>
              Role: <code style={chip}>{contract.a11y.role}</code>
            </div>
            <div>
              Keyboard:{' '}
              {contract.a11y.keyboard.map((k) => (
                <kbd key={k} style={{ ...chip, marginRight: 4, border: `1px solid ${line}` }}>{k}</kbd>
              ))}
            </div>
            {contract.a11y.requires.map((r) => (
              <div key={r}>Required: {r}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Tokens */}
      <h3 style={h3}>Tokens</h3>
      <p style={{ margin: '0 0 8px', fontSize: 13, color: quiet }}>
        <code>{'{variant}'}</code>-style placeholders are filled from the current props; the Contract tab shows the exact tokens and values for one combination.
      </p>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ textAlign: 'left', color: quiet, fontSize: 12 }}>
            {['Part', 'Property', 'Token', 'When'].map((h) => (
              <th key={h} style={{ padding: '6px 8px', borderBottom: `1px solid ${line}`, fontWeight: 600 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {contract.anatomy.flatMap((part) =>
            components[part]
              ? [
                  <tr key={`${part}-nested`}>
                    <td style={{ padding: '6px 8px', borderBottom: `1px solid ${line}`, whiteSpace: 'nowrap' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        {badge(anatomyNumber(part))}
                        {part}
                      </span>
                    </td>
                    <td colSpan={3} style={{ padding: '6px 8px', borderBottom: `1px solid ${line}`, color: quiet }}>
                      A {componentLink(components[part]!)} component: its tokens are in its own contract.
                    </td>
                  </tr>,
                ]
              : contract.tokens
              .filter((b) => b.part === part)
              .map((b, i) => (
                <tr key={`${part}-${i}`}>
                  <td style={{ padding: '6px 8px', borderBottom: `1px solid ${line}`, whiteSpace: 'nowrap' }}>
                    {i === 0 && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        {badge(anatomyNumber(part))}
                        {part}
                      </span>
                    )}
                  </td>
                  <td style={{ padding: '6px 8px', borderBottom: `1px solid ${line}` }}>{b.property}</td>
                  <td style={{ padding: '6px 8px', borderBottom: `1px solid ${line}` }}>
                    <code style={{ fontSize: 12 }}>{b.token}</code>
                  </td>
                  <td style={{ padding: '6px 8px', borderBottom: `1px solid ${line}`, color: quiet }}>{whenText(contract, b.when)}</td>
                </tr>
              )),
          )}
        </tbody>
      </table>
      <p style={{ marginTop: 8, fontSize: 12, color: quiet }}>Axes: {[...Object.keys(contract.props), 'state'].map((k) => axisName(contract, k)).join(' × ')}.</p>
    </section>
  );
}
