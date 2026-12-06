import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { textStyles } from '@updown/tokens';
import { NavigationBar } from './NavigationBar.tsx';
import contract from './NavigationBar.contract.json';
import { NavLink } from '../nav-link/NavLink.tsx';
import { IconButton } from '../icon-button/IconButton.tsx';

const { size, appearance } = contract.props;

type NavigationBarStoryArgs = ComponentProps<typeof NavigationBar> & { showBrand?: boolean; showActions?: boolean };

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

/** Story-only brand: the product name as a link to the home page. */
const brand = (
  <a
    href="#home"
    className={textStyles['Title/Medium']}
    style={{ color: 'var(--ingrid-color-surface-on-surface-default)', textDecoration: 'none' }}
  >
    Ingrid
  </a>
);

const links = (
  <>
    <NavLink href="#overview">Overview</NavLink>
    <NavLink href="#products" isCurrent>Products</NavLink>
    <NavLink href="#pricing">Pricing</NavLink>
    <NavLink href="#docs">Docs</NavLink>
  </>
);

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Navigation/Navigation Bar',
  component: NavigationBar,
  tags: ['autodocs'],
  args: {
    size: size.default,
    appearance: appearance.default,
    showBrand: true,
    showActions: true,
  },
  argTypes: {
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    appearance: {
      name: appearance.figma,
      control: 'radio',
      options: appearance.values,
      description: `${appearance.description} Prop: \`appearance\`.`,
      table: { type: { summary: union(appearance.values) }, defaultValue: { summary: appearance.default } },
    },
    showBrand: {
      name: 'Show brand',
      control: 'boolean',
      description: 'The logo or product name at the start. Prop: `brand`.',
      table: { type: { summary: 'ReactNode' } },
    },
    showActions: {
      name: 'Show actions',
      control: 'boolean',
      description: 'Actions at the end, e.g. a search icon button. Prop: `actions`.',
      table: { type: { summary: 'ReactNode' } },
    },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `${contract.description} Every colour and size comes from the Navigation tokens; the full specification is \`NavigationBar.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'nav[data-part="container"]' },
    contract,
    contractDocs: { selector: 'nav[data-part="container"]', anatomy: { showBrand: true, showActions: true } },
    controls: { include: [size.figma, appearance.figma, 'Show brand', 'Show actions'] },
  },
  render: ({ showBrand, showActions, ...args }) => (
    <NavigationBar
      {...args}
      brand={showBrand ? brand : undefined}
      actions={showActions ? <IconButton appearance="text" variant="neutral" size={args.size} icon="search" aria-label="Search" /> : undefined}
    >
      {links}
    </NavigationBar>
  ),
} satisfies Meta<NavigationBarStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** The current link has a primary line on the bar’s divider: the default. */
export const Underline: Story = { args: { appearance: 'underline' } };

/** The current link gets a tinted background. */
export const Contained: Story = { args: { appearance: 'contained' } };

/** A bar narrower than 48rem (768px): the links collapse behind the menu button. Press it to open them. */
export const Collapsed: Story = {
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};

/** The collapsed links, open: a stacked list under the bar. */
export const CollapsedOpen: Story = {
  name: 'Collapsed, open',
  args: { isMenuOpen: true },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};

/** Every Size × Appearance, wide and collapsed. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 32 }}>
      {size.values.map((s) =>
        appearance.values.map((a) => (
          <div key={`${s}-${a}`} style={{ display: 'grid', gap: 12 }}>
            <NavigationBar size={s} appearance={a} brand={brand} aria-label={`${s} ${a}`}>
              {links}
            </NavigationBar>
            <div style={{ maxWidth: 360 }}>
              <NavigationBar size={s} appearance={a} brand={brand} isMenuOpen aria-label={`${s} ${a} collapsed`}>
                {links}
              </NavigationBar>
            </div>
          </div>
        )),
      )}
    </div>
  ),
};
