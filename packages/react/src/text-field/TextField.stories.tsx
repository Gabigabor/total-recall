import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { TextField } from './TextField.tsx';
import contract from './TextField.contract.json';

const { size, invalid } = contract.props;

type TextFieldStoryArgs = ComponentProps<typeof TextField> & { invalid?: string };

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Text Field',
  component: TextField,
  tags: ['autodocs'],
  args: {
    label: 'Email',
    placeholder: 'name@example.com',
    description: 'We’ll only use it to send your receipt.',
    errorMessage: 'Add the part after @, e.g. name@example.com.',
    size: size.default,
    isInvalid: false,
    isRequired: false, isDisabled: false,
  },
  argTypes: {
    label: {
      name: 'Label',
      control: 'text',
      description: 'Visible label above the field. Without one, give the field an aria-label. Prop: `label`.',
      table: { type: { summary: 'ReactNode' } },
    },
    placeholder: {
      name: 'Placeholder',
      control: 'text',
      description: 'Example value shown while the field is empty; never a replacement for the label. Prop: `placeholder`.',
      table: { type: { summary: 'string' } },
    },
    description: {
      name: 'Description',
      control: 'text',
      description: 'Helper text under the field; the error message replaces it while invalid. Prop: `description`.',
      table: { type: { summary: 'ReactNode' } },
    },
    errorMessage: {
      name: 'Error message',
      control: 'text',
      description: 'Shown while the field is invalid: say how to fix the value. Prop: `errorMessage`.',
      table: { type: { summary: 'ReactNode' } },
    },
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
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
      description: 'Uses the shared 25% disabled colours and can’t be edited. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Every colour and size comes from the Inputs tokens; the full specification is \`TextField.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"]', anatomy: { defaultValue: 'name@example.com' } },
    controls: { include: ['Label', 'Placeholder', 'Description', 'Error message', size.figma, invalid.figma, contract.props.required.figma, 'Disabled'] },
  },
  render: ({ invalid: _invalid, ...args }) => <TextField {...args} />,
} satisfies Meta<TextFieldStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Empty, with a label, placeholder and helper text. */
export const Default: Story = {};

/** Invalid: the error border, and the error message instead of the helper text. */
export const Invalid: Story = { args: { isInvalid: true, defaultValue: 'name@' } };

/** Every Size × Invalid, plus disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
          <TextField size={s} label="Email" placeholder="name@example.com" description="Helper text" />
          <TextField size={s} label="Email" defaultValue="name@" isInvalid errorMessage="Add the part after @." />
          <TextField size={s} label="Email" placeholder="name@example.com" description="Helper text" isDisabled />
        </div>
      ))}
    </div>
  ),
};
