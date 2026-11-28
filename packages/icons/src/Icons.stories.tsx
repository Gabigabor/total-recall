// Storybook page listing every icon by its semantic name. Everything comes from icons.json via
// the generated data, so the page always matches the active set (run `pnpm icons`).
import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from './Icon.tsx';
import { icons, iconSet, type IconName } from './generated/icons.ts';

const text = {
  default: 'var(--ingrid-color-surface-on-surface-default)',
  subtle: 'var(--ingrid-color-surface-on-surface-subtle)',
};
const rule = 'color-mix(in srgb, currentColor 15%, transparent)';
const mono = 'ui-monospace, Menlo, monospace';

const groups = Object.entries(icons).reduce<Record<string, IconName[]>>((acc, [name, icon]) => {
  (acc[icon.group] ??= []).push(name as IconName);
  return acc;
}, {});

function Tile({ name }: { name: IconName }) {
  const [copied, setCopied] = useState(false);
  const icon = icons[name];
  const copy = () => {
    void navigator.clipboard?.writeText(`<Icon name="${name}" />`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };
  return (
    <button
      type="button"
      onClick={copy}
      title={`${icon.description}\nClick to copy <Icon name="${name}" />`}
      style={{
        all: 'unset',
        boxSizing: 'border-box',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        padding: 12,
        border: `1px solid ${rule}`,
        borderRadius: 8,
        color: text.default,
        minHeight: 132,
      }}
    >
      <Icon name={name} style={{ fontSize: 24 }} />
      <span style={{ fontFamily: mono, fontSize: 13, fontWeight: 600 }}>{copied ? 'Copied' : name}</span>
      <span style={{ fontFamily: mono, fontSize: 11, color: text.subtle }}>{icon.source}</span>
      <span style={{ fontSize: 12, color: text.subtle, lineHeight: 1.35 }}>{icon.description}</span>
    </button>
  );
}

function IconGallery() {
  return (
    <div style={{ padding: 24, color: text.default, fontFamily: 'system-ui, sans-serif' }}>
      <p style={{ margin: '0 0 4px', fontSize: 14 }}>
        Components use these semantic names: <code style={{ fontFamily: mono }}>{'<Icon name="chevron-down" />'}</code>.
        Each name maps to an icon of the active set in <code style={{ fontFamily: mono }}>packages/icons/icons.json</code>.
      </p>
      <p style={{ margin: '0 0 24px', fontSize: 13, color: text.subtle }}>
        Active set: <a href={iconSet.url} style={{ color: 'inherit' }}>{iconSet.name}</a> {iconSet.version}, {iconSet.license}.
        Grey text: the icon’s name in the set. Click a tile to copy its code.
      </p>
      {Object.entries(groups).map(([group, names]) => (
        <section key={group} style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 16, margin: '0 0 12px' }}>
            {group} <span style={{ color: text.subtle, fontWeight: 400 }}>· {names.length}</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 12 }}>
            {names.map((name) => <Tile key={name} name={name} />)}
          </div>
        </section>
      ))}
    </div>
  );
}

function Sizes() {
  const sizes = [16, 20, 24, 32];
  return (
    <div style={{ padding: 24, color: text.default, fontFamily: 'system-ui, sans-serif', display: 'grid', gap: 16 }}>
      <p style={{ margin: 0, fontSize: 13, color: text.subtle }}>
        An icon is 1em square and drawn in currentColor. On its own it follows the text size; inside a component the
        icon slot sets it from the component’s icon-size token.
      </p>
      {sizes.map((px) => (
        <div key={px} style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: px }}>
          <span style={{ fontFamily: mono, fontSize: 12, width: 110, color: text.subtle }}>{`${px / 16}rem (${px}px)`}</span>
          <Icon name="search" />
          <Icon name="settings" />
          <Icon name="error" />
          <Icon name="chevron-down" />
        </div>
      ))}
    </div>
  );
}

const meta = {
  title: 'Foundation/Icons',
  parameters: { layout: 'fullscreen', controls: { disable: true }, actions: { disable: true } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const AllIcons: Story = { name: 'All icons', render: () => <IconGallery /> };
export const Sizing: Story = { name: 'Size and colour', render: () => <Sizes /> };
