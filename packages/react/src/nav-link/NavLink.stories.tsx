import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { NavLink } from './NavLink.tsx';
import contract from './NavLink.contract.json';
import { iconSlotArgs } from '../_stories/icon-slots.ts';
import { StoryRouter } from '../_stories/story-router.tsx';

const { size, appearance, current } = contract.props;

// "Show icon" + "Icon" (which icon) from the contract's iconSlots.
const slots = iconSlotArgs(contract);

type NavLinkStoryArgs = ComponentProps<typeof NavLink> & { showIcon?: boolean };

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Navigation/Nav Link',
  component: NavLink,
  tags: ['autodocs'],
  args: {
    children: 'Products',
    href: '#products',
    size: size.default,
    appearance: appearance.default,
    isCurrent: true,
    ...(slots.args as Partial<NavLinkStoryArgs>),
    isDisabled: false,
  },
  argTypes: {
    children: { name: 'Label', control: 'text', description: 'The label. Prop: `children`.', table: { type: { summary: 'ReactNode' } } },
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
    isCurrent: {
      name: current.figma,
      control: 'boolean',
      description: `${current.description} Prop: \`isCurrent\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    ...slots.argTypes,
    isDisabled: {
      name: 'Disabled',
      control: 'boolean',
      description: 'Uses the shared disabled colours; the link can’t be followed. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: { description: { component: `${contract.description} The full specification is \`NavLink.contract.json\`.` } },
    tokenInspector: { selector: '[data-part="container"]' },
    contract,
    contractDocs: { selector: '[data-part="container"]', anatomy: { isCurrent: true, ...slots.allOn } },
    controls: { include: ['Label', size.figma, appearance.figma, current.figma, ...slots.include, 'Disabled'] },
  },
  render: (args) => <NavLink {...(slots.apply(args) as NavLinkStoryArgs)} />,
  // Storybook's preview would load a pressed link's URL in the whole window; the router stops it.
  decorators: [(Story) => <StoryRouter>{() => <Story />}</StoryRouter>],
} satisfies Meta<NavLinkStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** The link to the page the user is on: default content colour and the indicator line. */
export const Current: Story = { args: { isCurrent: true } };

/** A link to another page: the subtle content colour. */
export const NotCurrent: Story = { name: 'Not current', args: { isCurrent: false } };

/** The current link in the contained appearance: a tinted background. */
export const Contained: Story = { args: { appearance: 'contained', isCurrent: true } };

/** With an icon before the label. */
export const WithIcon: Story = { name: 'With icon', args: { showIcon: true, icon: 'settings' } };

/** Every Size × Appearance × Current, plus disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {size.values.map((s) =>
        appearance.values.map((a) => (
          <div key={`${s}-${a}`} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <NavLink href="#current" size={s} appearance={a} isCurrent icon="settings">Current</NavLink>
            <NavLink href="#other" size={s} appearance={a} icon="settings">Not current</NavLink>
            <NavLink href="#disabled" size={s} appearance={a} isCurrent isDisabled>Disabled current</NavLink>
            <NavLink href="#disabled" size={s} appearance={a} isDisabled>Disabled</NavLink>
          </div>
        )),
      )}
    </div>
  ),
};
