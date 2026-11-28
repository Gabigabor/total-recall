import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Switch } from './Switch.tsx';
import contract from './Switch.contract.json';

const { size, selected } = contract.props;

type SwitchStoryArgs = ComponentProps<typeof Switch> & { selected?: string };

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: {
    children: 'Notifications',
    size: size.default,
    isSelected: false,
    isDisabled: false,
  },
  argTypes: {
    children: {
      name: 'Label',
      control: 'text',
      description: 'The name of the setting. Without one, give the switch an aria-label. Prop: `children`.',
      table: { type: { summary: 'ReactNode' } },
    },
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    isSelected: {
      name: selected.figma,
      control: 'boolean',
      description: `${selected.description} Props: \`isSelected\` / \`defaultSelected\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isDisabled: {
      name: 'Disabled',
      control: 'boolean',
      description: 'Uses the shared 25% disabled colours and ignores presses. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Every colour and size comes from the Inputs tokens; the full specification is \`Switch.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'label[data-part="container"]' },
    contract,
    contractDocs: { selector: 'label[data-part="container"]', anatomy: { isSelected: true, children: 'Label' } },
    controls: { include: ['Label', size.figma, selected.figma, 'Disabled'] },
  },
  // Selected starts the switch in that state; clicking still toggles it. Changing the control remounts it.
  render: ({ isSelected = false, selected: _selected, ...args }) => (
    <Switch key={String(isSelected)} {...args} defaultSelected={isSelected} />
  ),
} satisfies Meta<SwitchStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** The setting is off. */
export const Off: Story = { args: { isSelected: false } };

/** The setting is on. */
export const On: Story = { args: { isSelected: true } };

/** Every Size × Selected, plus disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          {selected.values.map((v) => (
            <Switch key={v} size={s} isSelected={v === 'true'}>{v === 'true' ? 'On' : 'Off'}</Switch>
          ))}
          {selected.values.map((v) => (
            <Switch key={`d-${v}`} size={s} isSelected={v === 'true'} isDisabled>Disabled</Switch>
          ))}
        </div>
      ))}
    </div>
  ),
};
