import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { CheckboxGroup } from './CheckboxGroup.tsx';
import contract from './CheckboxGroup.contract.json';
import { Checkbox } from '../checkbox/Checkbox.tsx';

const { size, orientation, invalid } = contract.props;

type CheckboxGroupStoryArgs = ComponentProps<typeof CheckboxGroup>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

/** The example options. */
const options = (
  <>
    <Checkbox value="email">Email</Checkbox>
    <Checkbox value="sms">Text message</Checkbox>
    <Checkbox value="push">Push notification</Checkbox>
  </>
);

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
  },
  argTypes: {
    label: {
      name: 'Label',
      control: 'text',
      description: 'Visible label above the options. Without one, give the group an aria-label. Prop: `label`.',
      table: { type: { summary: 'ReactNode' } },
    },
    description: {
      name: 'Description',
      control: 'text',
      description: 'Helper text under the options; replaced by the error message while invalid. Prop: `description`.',
      table: { type: { summary: 'ReactNode' } },
    },
    errorMessage: {
      name: 'Error message',
      control: 'text',
      description: 'Shown while the group is invalid: say how to fix it. Prop: `errorMessage`.',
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
  render: (args) => (
    <CheckboxGroup {...args} defaultValue={['email']}>
      {options}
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
export const Invalid: Story = {
  args: { isInvalid: true },
  render: (args) => (
    <CheckboxGroup {...args} defaultValue={[]}>
      {options}
    </CheckboxGroup>
  ),
};

/** Every Size × Orientation, plus invalid and disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 32 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 48, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {orientation.values.map((o) => (
            <CheckboxGroup key={o} label="Notifications" description="Choose how we let you know about your orders." size={s} orientation={o} defaultValue={['email']}>
              {options}
            </CheckboxGroup>
          ))}
          <CheckboxGroup label="Notifications" errorMessage="Choose at least one way to be notified." size={s} isInvalid defaultValue={[]}>
            {options}
          </CheckboxGroup>
          <CheckboxGroup label="Notifications" size={s} isDisabled defaultValue={['email']}>
            {options}
          </CheckboxGroup>
        </div>
      ))}
    </div>
  ),
};
