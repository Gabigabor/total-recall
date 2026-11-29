import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Radio } from './Radio.tsx';
import contract from './Radio.contract.json';
import { RadioGroup } from '../radio-group/RadioGroup.tsx';

const { size, selected, invalid } = contract.props;

/** Story-only: Selected, Invalid and Disabled are set on the group in code. */
type RadioStoryArgs = ComponentProps<typeof Radio> & { isSelected?: boolean; isInvalid?: boolean };

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Radio',
  component: Radio,
  tags: ['autodocs'],
  args: { value: 'radio', children: 'Standard delivery', size: size.default, isSelected: false, isInvalid: false, isDisabled: false },
  argTypes: {
    children: {
      name: 'Label',
      control: 'text',
      description: 'The label, next to the circle. Prop: `children`.',
      table: { type: { summary: 'ReactNode' } },
    },
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\` (on the Radio Group).`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    isSelected: {
      name: selected.figma,
      control: 'boolean',
      description: `${selected.description} In code: the group’s \`value\` equals the radio’s \`value\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isInvalid: {
      name: invalid.figma,
      control: 'boolean',
      description: `${invalid.description} Prop: \`isInvalid\` (on the Radio Group).`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isDisabled: {
      name: 'Disabled',
      control: 'boolean',
      description: 'Uses the shared 25% disabled colours and can’t be chosen. Prop: `isDisabled` (on the Radio or the group).',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} A radio always sits in a Radio Group; the full specification is \`Radio.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'label[data-part="container"]' },
    contract,
    contractDocs: { selector: 'label[data-part="container"]', anatomy: { isSelected: true } },
    controls: { include: ['Label', size.figma, selected.figma, invalid.figma, 'Disabled'] },
  },
  // A radio lives in a group; Selected starts it chosen (clicking still works).
  render: ({ isSelected, isInvalid, size: s, ...args }) => (
    <RadioGroup key={String(isSelected)} aria-label="Example" size={s} defaultValue={isSelected ? 'radio' : null} isInvalid={isInvalid}>
      <Radio {...args} />
    </RadioGroup>
  ),
} satisfies Meta<RadioStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Not chosen. */
export const Unselected: Story = { args: { isSelected: false } };

/** The chosen option: a heavy ring around the dot. */
export const Selected: Story = { args: { isSelected: true } };

/** Every Size × Selected, valid and invalid, plus disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {invalid.values.map((inv) =>
        size.values.map((s) => (
          <div key={`${inv}-${s}`} style={{ display: 'flex', gap: 24 }}>
            <RadioGroup aria-label="Valid" size={s} value="on" isInvalid={inv === 'true'} orientation="horizontal">
              <Radio value="off">{inv === 'true' ? 'Unselected, invalid' : 'Unselected'}</Radio>
              <Radio value="on">{inv === 'true' ? 'Selected, invalid' : 'Selected'}</Radio>
            </RadioGroup>
            <RadioGroup aria-label="Disabled" size={s} value="on" isDisabled orientation="horizontal">
              <Radio value="off">Disabled</Radio>
              <Radio value="on">Disabled</Radio>
            </RadioGroup>
          </div>
        )),
      )}
    </div>
  ),
};
