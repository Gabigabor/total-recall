import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { CheckboxGroup } from './CheckboxGroup.tsx';
import contract from './CheckboxGroup.contract.json';
import { Checkbox } from '../checkbox/Checkbox.tsx';

const { size, orientation, invalid } = contract.props;

const { label, description, 'error-message': message } = contract.components;

/** Story args: the component props, plus the example options and the checked ones, as comma-separated names. */
type CheckboxGroupStoryArgs = ComponentProps<typeof CheckboxGroup> & { options?: string; checked?: string };

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const names = (list = '') => list.split(',').map((n) => n.trim()).filter(Boolean);
const OPTIONS = 'Email, Text message, Push notification';
const items = (list = OPTIONS) => names(list).map((n) => <Checkbox key={n} value={n}>{n}</Checkbox>);

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Checkbox Group',
  component: CheckboxGroup,
  tags: ['autodocs'],
  args: {
    label: 'Notifications',
    description: 'Choose how we let you know about your orders.',
    errorMessage: 'Choose at least one way to be notified.',
    size: size.default,
    orientation: orientation.default,
    isInvalid: false,
    isRequired: false, isDisabled: false,
    options: OPTIONS,
    checked: 'Email',
  },
  argTypes: {
    label: {
      name: 'Label',
      control: 'text',
      description: `${label.content.description} Prop: \`${label.content.prop}\`.`,
      table: { type: { summary: 'ReactNode' } },
    },
    description: {
      name: 'Description',
      control: 'text',
      description: `${description.content.description} Prop: \`${description.content.prop}\`.`,
      table: { type: { summary: 'ReactNode' } },
    },
    errorMessage: {
      name: 'Error message',
      control: 'text',
      description: `${message.content.description} Prop: \`${message.content.prop}\`.`,
      table: { type: { summary: 'ReactNode | (validation) => ReactNode' } },
    },
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    orientation: {
      name: orientation.figma,
      control: 'radio',
      options: orientation.values,
      description: `${orientation.description} Prop: \`orientation\`.`,
      table: { type: { summary: union(orientation.values) }, defaultValue: { summary: orientation.default } },
    },
    isInvalid: {
      name: invalid.figma,
      control: 'boolean',
      description: `${invalid.description} Prop: \`isInvalid\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isRequired: {
      name: contract.props.required.figma,
      control: 'boolean',
      description: `${contract.props.required.description} Prop: \`isRequired\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isDisabled: {
      name: 'Disabled',
      control: 'boolean',
      description: 'Disables every option. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} The full specification is \`CheckboxGroup.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"][role="group"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"][role="group"]', anatomy: {} },
    controls: { include: ['Label', 'Description', 'Error message', size.figma, orientation.figma, invalid.figma, contract.props.required.figma, 'Disabled'] },
  },
  render: ({ options, checked, ...args }) => (
    <CheckboxGroup {...args} defaultValue={names(checked)}>
      {items(options)}
    </CheckboxGroup>
  ),
} satisfies Meta<CheckboxGroupStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** A vertical list, the default. */
export const Vertical: Story = {};

/** A row, for two or three short options. */
export const Horizontal: Story = { args: { orientation: 'horizontal' } };

/** The error message replaces the helper text, and every option shows the error colour. */
export const Invalid: Story = { args: { isInvalid: true, checked: '' } };

/** Every Size × Orientation, plus invalid and disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 32 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 48, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {orientation.values.map((o) => (
            <CheckboxGroup key={o} label="Notifications" description="Choose how we let you know about your orders." size={s} orientation={o} defaultValue={['Email']}>
              {items()}
            </CheckboxGroup>
          ))}
          <CheckboxGroup label="Notifications" errorMessage="Choose at least one way to be notified." size={s} isInvalid defaultValue={[]}>
            {items()}
          </CheckboxGroup>
          <CheckboxGroup label="Notifications" size={s} isDisabled defaultValue={['Email']}>
            {items()}
          </CheckboxGroup>
        </div>
      ))}
    </div>
  ),
};
