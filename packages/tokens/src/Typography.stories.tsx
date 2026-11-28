// Foundation/Typography: the type documentation. Everything on the page is read from the token
// JSON (text styles and their descriptions), the generated token CSS (values) and the contracts
// (which component uses which style), so it can't fall out of date.
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { textStyles } from '../dist/tokens.js';
import doc from './ingrid.tokens.json';
import contractsData from '../../contracts/dist/contracts.json';
import { rawValue } from '../../../apps/storybook/.storybook/tokens-css';
import { withPx } from '../../../apps/storybook/.storybook/units';

const text = {
  default: 'var(--ingrid-color-surface-on-surface-default)',
  subtle: 'var(--ingrid-color-surface-on-surface-subtle)',
};
const rule = 'color-mix(in srgb, currentColor 15%, transparent)';
const mono = 'ui-monospace, Menlo, monospace';
const sans = 'var(--ingrid-font-family-sans)';

type TextStyleMeta = { name: string; description: string };
const styleMeta = (doc as unknown as { $extensions: { 'com.figma': { textStyles: TextStyleMeta[] } } }).$extensions['com.figma']
  .textStyles;
const descriptionOf = (name: string) => styleMeta.find((s) => s.name === name)?.description.replace(/^[^:]+:\s*/, '') ?? '';

type Built = { name: string; storybook: { title: string }; tokens: { part: string; property: string; token: string }[] };
const contracts = (contractsData as unknown as { contracts: Built[] }).contracts;
/** Components whose contract binds this text style, with the part, e.g. "Button (label)". */
const usedBy = (name: string) =>
  contracts.flatMap((c) =>
    [...new Set(c.tokens.filter((t) => t.property === 'textStyle' && t.token === name).map((t) => t.part))].map((part) => ({
      component: c.storybook.title.split('/').at(-1) ?? c.name,
      part,
    })),
  );

const slug = (name: string) => name.toLowerCase().replace(/\//g, '-');
const metric = (name: string, prop: string) => rawValue(`--ingrid-${slug(name)}-${prop}`, 'light');
const weightName: Record<string, string> = { '400': 'Regular', '600': 'Semibold', '700': 'Bold' };

const ROLES: { role: string; use: string }[] = [
  { role: 'Display', use: 'The largest text: short hero and marketing lines. Use sparingly, at most once per view.' },
  { role: 'Headline', use: 'Page and section headings. One Headline/Large per page; the smaller sizes for sections below it.' },
  { role: 'Title', use: 'Headings inside components and smaller areas: cards, dialogs, panels, list groups.' },
  { role: 'Body', use: 'Running text and the text people read or type: paragraphs, field values, helper text, the text next to a checkbox or switch.' },
  { role: 'Label', use: 'Short, emphasised text on controls: buttons and the labels above fields.' },
];

const styleNames = Object.keys(textStyles) as (keyof typeof textStyles)[];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 48 }}>
      <h2 style={{ fontSize: 20, fontWeight: 600, margin: '0 0 12px' }}>{title}</h2>
      {children}
    </section>
  );
}

function Code({ children }: { children: string }) {
  return (
    <pre
      style={{
        margin: '8px 0 0',
        padding: 12,
        borderRadius: 8,
        border: `1px solid ${rule}`,
        fontFamily: mono,
        fontSize: 12,
        lineHeight: 1.5,
        overflowX: 'auto',
        color: text.default,
      }}
    >
      {children}
    </pre>
  );
}

function StyleRow({ name }: { name: keyof typeof textStyles }) {
  const size = withPx(metric(name, 'font-size'));
  const lineHeight = withPx(metric(name, 'line-height'));
  const weight = metric(name, 'font-weight');
  const spacing = metric(name, 'letter-spacing');
  const uses = usedBy(name);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '200px minmax(0, 1fr)', gap: 24, padding: '16px 0', borderTop: `1px solid ${rule}` }}>
      <div style={{ display: 'grid', gap: 4, alignContent: 'start', fontSize: 12, color: text.subtle }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: text.default }}>{name}</span>
        <span style={{ fontFamily: mono }}>{size}</span>
        <span>
          line height <span style={{ fontFamily: mono }}>{lineHeight}</span>
        </span>
        <span>
          {weightName[weight] ?? weight} <span style={{ fontFamily: mono }}>{weight}</span>
          {spacing && spacing !== '0' && spacing !== '0rem' ? ` · letter spacing ${spacing}` : ''}
        </span>
        <span style={{ fontFamily: mono }}>.{textStyles[name]}</span>
      </div>
      <div style={{ minWidth: 0 }}>
        <div className={textStyles[name]} style={{ color: text.default, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          Az árvíztűrő tükörfúrógép · The quick brown fox jumps over the lazy dog
        </div>
        <div style={{ marginTop: 8, fontSize: 13, color: text.subtle }}>{descriptionOf(name)}</div>
        {uses.length > 0 && (
          <div style={{ marginTop: 4, fontSize: 13, color: text.subtle }}>
            Used by: {uses.map((u) => `${u.component} (${u.part})`).join(', ')}
          </div>
        )}
      </div>
    </div>
  );
}

function TypographyPage() {
  const family = rawValue('--ingrid-font-family-sans', 'light').replace(/,.*$/, '').replace(/"/g, '');
  const weights = [...new Set(styleNames.map((n) => metric(n, 'font-weight')))].sort();
  return (
    <div style={{ padding: '32px 40px', maxWidth: 1040, color: text.default, fontFamily: sans }}>
      <h1 style={{ fontSize: 32, fontWeight: 600, margin: '0 0 8px' }}>Typography</h1>
      <p style={{ margin: '0 0 40px', fontSize: 15, lineHeight: 1.6, maxWidth: 720 }}>
        Ingrid uses one typeface and {styleNames.length} text styles in {ROLES.length} roles. A text style bundles the font
        family, size, line height, weight and letter spacing, and has the same name in code and in Figma. Always apply a
        whole text style; never set a font size or weight on its own.
      </p>

      <Section title="Typeface">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-end' }}>
          <div style={{ fontFamily: sans, fontSize: 96, lineHeight: 1, fontWeight: 400 }}>Aa</div>
          <div style={{ display: 'grid', gap: 6, fontSize: 14 }}>
            <span style={{ fontSize: 22, fontWeight: 600 }}>{family}</span>
            <span style={{ color: text.subtle }}>
              Weights:{' '}
              {weights.map((w) => (
                <span key={w} style={{ fontWeight: Number(w), color: text.default, marginRight: 12 }}>
                  {weightName[w] ?? w} {w}
                </span>
              ))}
            </span>
            <span style={{ color: text.subtle }}>
              Token: <code style={{ fontFamily: mono }}>--ingrid-font-family-sans</code>
            </span>
          </div>
        </div>
        <div style={{ marginTop: 20, fontSize: 24, lineHeight: 1.4, letterSpacing: 1 }}>
          ABCDEFGHIJKLMNOPQRSTUVWXYZ
          <br />
          abcdefghijklmnopqrstuvwxyz áéíóöőúüű
          <br />
          0123456789 !?&amp;@%€$ ()[]
        </div>
      </Section>

      <Section title="Type scale">
        <p style={{ margin: '0 0 8px', fontSize: 14, color: text.subtle, maxWidth: 720 }}>
          Sizes are written in rem in code (16px = 1rem), so text follows the user’s browser font size, and in px in Figma.
        </p>
        {ROLES.map(({ role, use }) => (
          <div key={role} style={{ marginTop: 28 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 4px' }}>{role}</h3>
            <p style={{ margin: '0 0 8px', fontSize: 14, color: text.subtle, maxWidth: 720 }}>{use}</p>
            {styleNames.filter((n) => n.startsWith(`${role}/`)).map((n) => (
              <StyleRow key={n} name={n} />
            ))}
          </div>
        ))}
      </Section>

      <Section title="Using text styles">
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, maxWidth: 720 }}>
          In React, take the class from <code style={{ fontFamily: mono }}>textStyles</code>; in plain HTML or CSS, use the
          class directly. Colour comes separately, from a colour token.
        </p>
        <Code>{`import { textStyles } from '@updown/tokens';

<h1 className={textStyles['Headline/Large']}>Account settings</h1>
<p className={textStyles['Body/Medium']}>Changes are saved automatically.</p>`}</Code>
        <Code>{`<!-- needs @updown/tokens/tokens.css and text-styles.css -->
<h2 class="${textStyles['Title/Large']}">Billing</h2>`}</Code>
        <p style={{ margin: '12px 0 0', fontSize: 14, lineHeight: 1.6, maxWidth: 720 }}>
          Components set their own text styles from their contracts, matched to their Size: a medium Button uses
          Label/Medium, a medium Text Field Body/Medium for its value. The font itself must be loaded by the app (in this
          Storybook it is bundled).
        </p>
      </Section>

      <Section title="Guidelines">
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14, lineHeight: 1.8, maxWidth: 760 }}>
          <li>Keep a clear hierarchy: one Headline/Large per page, then smaller headlines and titles in order; don’t skip levels for looks.</li>
          <li>Use Body/Medium for most running text; Body/Large for long reading, Body/Small for secondary text and hints.</li>
          <li>Keep lines of body text to about 60–80 characters.</li>
          <li>Write headings and labels in sentence case; don’t set text in all capitals.</li>
          <li>Use Label styles only on controls, not for headings or paragraphs.</li>
          <li>Don’t change a style’s size, weight or line height in a component; if none fits, propose a new text style.</li>
        </ul>
      </Section>
    </div>
  );
}

const meta = {
  title: 'Foundation/Typography',
  parameters: { layout: 'fullscreen', controls: { disable: true }, actions: { disable: true } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = { render: () => <TypographyPage /> };
