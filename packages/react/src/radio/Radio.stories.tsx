import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Radio } from './Radio.tsx';
import contract from './Radio.contract.json';
import { RadioGroup } from '../radio-group/RadioGroup.tsx';

const { size, isSelected: selected, isInvalid: invalid } = contract.props;

/** Story-only: isSelected and isInvalid are set on the group in code (its value and its isInvalid). */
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
      control: 'text',
      description: 'The label, next to the circle. Without one, give the radio an aria-label. Prop: `children`.',
      table: { type: { summary: 'ReactNode' } },
    },
    size: {
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\` (on the Radio Group).`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    isSelected: {
      control: 'boolean',
      description: `${selected.description} Prop: \`value\` (on the Radio Group).`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isInvalid: {
      control: 'boolean',
      description: `${invalid.description} Prop: \`isInvalid\` (on the Radio Group).`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isDisabled: {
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
    tokenInspector: { selector: 'label[data-part="item"]' },
    contract,
    contractDocs: { selector: 'label[data-part="item"]', anatomy: { isSelected: true } },
    controls: { include: ['children', 'size', 'isSelected', 'isInvalid', 'isDisabled'] },
  },
  // A radio lives in a group, which names it "item"; isSelected starts it chosen (clicking still works).
  render: ({ isSelected, isInvalid, size: s, ...args }) => (
    <RadioGroup key={String(isSelected)} aria-label="Example" size={s} defaultValue={isSelected ? 'radio' : null} {...(isInvalid && { isInvalid, errorMessage: 'Choose a delivery option.' })}>
      <Radio {...args} />
    </RadioGroup>
  ),
} satisfies Meta<RadioStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** The default: not chosen. */
export const Unselected: Story = {};

/** The chosen option: a heavy ring around the dot. */
export const Selected: Story = { args: { isSelected: true } };

/** The group is invalid: it shows the message under its options, with the error icon. */
export const Invalid: Story = { args: { isInvalid: true } };

/** Every size × isSelected, valid and invalid, plus disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {invalid.values.map((inv) =>
        size.values.map((s) => (
          <div key={`${inv}-${s}`} style={{ display: 'flex', gap: 24 }}>
            <RadioGroup aria-label={inv === 'true' ? 'Invalid' : 'Valid'} size={s} value="on" isInvalid={inv === 'true'} errorMessage="Say how to fix it." orientation="horizontal">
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
