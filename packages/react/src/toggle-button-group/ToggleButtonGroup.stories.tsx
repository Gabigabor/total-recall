import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { ToggleButtonGroup } from './ToggleButtonGroup.tsx';
import contract from './ToggleButtonGroup.contract.json';
import { ToggleButton } from '../toggle-button/ToggleButton.tsx';

const { size, attached, orientation, selection } = contract.props;

type ToggleButtonGroupStoryArgs = ComponentProps<typeof ToggleButtonGroup>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

/** A single choice: the view of a list. */
const views = (
  <>
    <ToggleButton id="list" icon="menu">List</ToggleButton>
    <ToggleButton id="grid" icon="more-horizontal">Grid</ToggleButton>
    <ToggleButton id="calendar" icon="calendar">Calendar</ToggleButton>
  </>
);

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Buttons/Toggle Button Group',
  component: ToggleButtonGroup,
  tags: ['autodocs'],
  args: {
    'aria-label': 'View',
    size: size.default,
    isAttached: true,
    orientation: 'horizontal',
    selectionMode: 'single',
    isDisabled: false,
  },
  argTypes: {
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    isAttached: {
      name: attached.figma,
      control: 'boolean',
      description: `${attached.description} Prop: \`isAttached\` (default true).`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
    },
    orientation: {
      name: orientation.figma,
      control: 'radio',
      options: orientation.values,
      description: `${orientation.description} Prop: \`orientation\`.`,
      table: { type: { summary: union(orientation.values) }, defaultValue: { summary: orientation.default } },
    },
    selectionMode: {
      name: selection.figma,
      control: 'radio',
      options: selection.values,
      description: `${selection.description} Prop: \`selectionMode\`, with \`selectedKeys\` / \`defaultSelectedKeys\`.`,
      table: { type: { summary: union(selection.values) }, defaultValue: { summary: selection.default } },
    },
    isDisabled: {
      name: 'Disabled',
      control: 'boolean',
      description: 'Disables every button. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} The full specification is \`ToggleButtonGroup.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"]', anatomy: {} },
    controls: { include: [size.figma, attached.figma, orientation.figma, selection.figma, 'Disabled'] },
  },
  render: (args) => (
    <ToggleButtonGroup key={args.selectionMode} {...args} defaultSelectedKeys={['list']}>
      {views}
    </ToggleButtonGroup>
  ),
} satisfies Meta<ToggleButtonGroupStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** One choice at a time, attached like a segmented control: the default. */
export const Single: Story = {};

/** Any combination, e.g. text formats. */
export const Multiple: Story = {
  args: { selectionMode: 'multiple', 'aria-label': 'Text format' },
  render: (args) => (
    <ToggleButtonGroup {...args} defaultSelectedKeys={['bold']}>
      <ToggleButton id="bold">Bold</ToggleButton>
      <ToggleButton id="italic">Italic</ToggleButton>
      <ToggleButton id="underline">Underline</ToggleButton>
    </ToggleButtonGroup>
  ),
};

/** Spaced by the group gap instead of attached. */
export const Spaced: Story = { args: { isAttached: false } };

/** Every Size × Attached × Orientation, plus disabled. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 32, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {attached.values.map((a) => (
            <ToggleButtonGroup key={a} aria-label="View" size={s} isAttached={a === 'true'} defaultSelectedKeys={['list']}>
              {views}
            </ToggleButtonGroup>
          ))}
          <ToggleButtonGroup aria-label="View" size={s} orientation="vertical" defaultSelectedKeys={['grid']}>
            {views}
          </ToggleButtonGroup>
          <ToggleButtonGroup aria-label="View" size={s} isDisabled defaultSelectedKeys={['list']}>
            {views}
          </ToggleButtonGroup>
        </div>
      ))}
    </div>
  ),
};
