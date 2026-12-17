import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { RadioGroup } from './RadioGroup.tsx';
import contract from './RadioGroup.contract.json';
import { Radio } from '../radio/Radio.tsx';

const { size, orientation, isInvalid: invalid } = contract.props;

const { label, description, 'error-message': message } = contract.components;

/** Story args: the component props, plus the example options (comma-separated names) and the chosen one. */
type RadioGroupStoryArgs = ComponentProps<typeof RadioGroup> & { options?: string; selected?: string };

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const OPTIONS = 'Standard delivery, Express delivery, Pick up in store';
const items = (list = OPTIONS) => list.split(',').map((n) => n.trim()).filter(Boolean).map((n) => <Radio key={n} value={n}>{n}</Radio>);

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Radio Group',
  component: RadioGroup,
  tags: ['autodocs'],
  args: {
    label: 'Delivery',
    description: 'Express arrives the next working day.',
    errorMessage: 'Choose a delivery option.',
    size: size.default,
    orientation: orientation.default,
    isInvalid: false,
    isRequired: false, isDisabled: false,
    options: OPTIONS,
    selected: 'Standard delivery',
  },
  argTypes: {
    label: {
      control: 'text',
      description: `${label.content.description} Prop: \`${label.content.prop}\`.`,
      table: { type: { summary: 'ReactNode' } },
    },
    description: {
      control: 'text',
      description: `${description.content.description} Prop: \`${description.content.prop}\`.`,
      table: { type: { summary: 'ReactNode' } },
    },
    errorMessage: {
      control: 'text',
      description: `${message.content.description} Prop: \`${message.content.prop}\`.`,
      table: { type: { summary: 'ReactNode | (validation) => ReactNode' } },
    },
    size: {
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    orientation: {
      control: 'radio',
      options: orientation.values,
      description: `${orientation.description} Prop: \`orientation\`.`,
      table: { type: { summary: union(orientation.values) }, defaultValue: { summary: orientation.default } },
    },
    isInvalid: {
      control: 'boolean',
      description: `${invalid.description} Prop: \`isInvalid\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isRequired: {
      control: 'boolean',
      description: `${contract.props.isRequired.description} Prop: \`isRequired\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isDisabled: {
      control: 'boolean',
      description: 'Disables every option. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} The full specification is \`RadioGroup.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"][role="radiogroup"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"][role="radiogroup"]', anatomy: {} },
    controls: { include: ['label', 'description', 'errorMessage', 'size', 'orientation', 'isInvalid', 'isRequired', 'isDisabled'] },
  },
  render: ({ options, selected, ...args }) => (
    <RadioGroup {...args} defaultValue={selected || null}>
      {items(options)}
    </RadioGroup>
  ),
} satisfies Meta<RadioGroupStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** A vertical list, the default. */
export const Vertical: Story = {};

/** A row, for two or three short options. */
export const Horizontal: Story = { args: { orientation: 'horizontal' } };

/** The error message replaces the helper text, and every option shows the error colour. */
export const Invalid: Story = { args: { isInvalid: true, selected: '' } };

/** Every size × orientation, plus invalid and disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 32 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 48, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {orientation.values.map((o) => (
            <RadioGroup key={o} label="Delivery" description="Express arrives the next working day." size={s} orientation={o} defaultValue="Standard delivery">
              {items()}
            </RadioGroup>
          ))}
          <RadioGroup label="Delivery" errorMessage="Choose a delivery option." size={s} isInvalid defaultValue={null}>
            {items()}
          </RadioGroup>
          <RadioGroup label="Delivery" size={s} isDisabled defaultValue="Standard delivery">
            {items()}
          </RadioGroup>
        </div>
      ))}
    </div>
  ),
};
