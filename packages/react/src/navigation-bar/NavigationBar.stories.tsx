import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps, ReactNode } from 'react';
import { NavigationBar } from './NavigationBar.tsx';
import contract from './NavigationBar.contract.json';
import { NavLink } from '../nav-link/NavLink.tsx';
import { StoryRouter } from '../_stories/story-router.tsx';

const { size, appearance } = contract.props;

type NavigationBarStoryArgs = ComponentProps<typeof NavigationBar>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const PAGES = [
  { href: '#overview', label: 'Overview' },
  { href: '#products', label: 'Products' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#docs', label: 'Docs' },
];

/** The links; pressing one makes it current (StoryRouter keeps the story from leaving the page). */
const links = (current: string | undefined) =>
  PAGES.map((p) => (
    <NavLink key={p.href} href={p.href} isCurrent={p.href === current}>
      {p.label}
    </NavLink>
  ));

const withRouter = (bar: (current: string | undefined) => ReactNode) => (
  <StoryRouter initial="#products">{bar}</StoryRouter>
);

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Navigation/Navigation Bar',
  component: NavigationBar,
  tags: ['autodocs'],
  args: {
    size: size.default,
    appearance: appearance.default,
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
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Every colour and size comes from the Navigation tokens; the full specification is \`NavigationBar.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'nav[data-part="container"]' },
    contract,
    contractDocs: { selector: 'nav[data-part="container"]', anatomy: {} },
    controls: { include: [size.figma, appearance.figma] },
  },
  render: (args) => withRouter((current) => <NavigationBar {...args}>{links(current)}</NavigationBar>),
} satisfies Meta<NavigationBarStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** The current link has a primary line under it: the default. */
export const Underline: Story = { args: { appearance: 'underline' } };

/** The current link gets a tinted background. */
export const Contained: Story = { args: { appearance: 'contained' } };

/** Every Size × Appearance. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {size.values.map((s) =>
        appearance.values.map((a) => (
          <div key={`${s}-${a}`}>
            {withRouter((current) => (
              <NavigationBar size={s} appearance={a} aria-label={`${s} ${a}`}>
                {links(current)}
              </NavigationBar>
            ))}
          </div>
        )),
      )}
    </div>
  ),
};
