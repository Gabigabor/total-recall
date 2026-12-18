import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Textarea } from './Textarea.tsx';
import contract from './Textarea.contract.json';

const { size, isInvalid: invalid, isRequired: required } = contract.props;
const { label, description, 'error-message': message } = contract.components;
const valueProp = (prop: string) => contract.valueProps.find((v) => v.prop === prop)!;
const placeholder = valueProp('placeholder');
const rows = valueProp('rows');

type TextareaStoryArgs = ComponentProps<typeof Textarea>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: {
    label: 'Message',
    placeholder: 'Tell us what happened',
    description: 'Up to 500 characters.',
    errorMessage: 'Write at least one sentence, so we can help.',
    rows: Number(rows.default),
    size: size.default,
    isInvalid: false,
    isRequired: false, isDisabled: false,
  },
  argTypes: {
    label: {
      control: 'text',
      description: `${label.content.description} Prop: \`${label.content.prop}\`.`,
      table: { type: { summary: 'ReactNode' } },
    },
    placeholder: {
      control: 'text',
      description: `${placeholder.description} Prop: \`${placeholder.prop}\`.`,
      table: { type: { summary: 'string' } },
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
    rows: {
      control: { type: 'number', min: 1, max: 12 },
      description: `${rows.description} Prop: \`${rows.prop}\`.`,
      table: { type: { summary: 'number' }, defaultValue: { summary: rows.default } },
    },
    size: {
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    isInvalid: {
      control: 'boolean',
      description: `${invalid.description} Prop: \`isInvalid\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isRequired: {
      control: 'boolean',
      description: `${required.description} Prop: \`isRequired\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isDisabled: {
      control: 'boolean',
      description: 'Uses the shared 25% disabled colours and can’t be edited. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Every colour and size comes from the Inputs tokens; the full specification is \`Textarea.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"]', anatomy: { defaultValue: 'The parcel arrived open.' } },
    controls: { include: ['label', 'placeholder', 'description', 'errorMessage', 'rows', 'size', 'isInvalid', 'isRequired', 'isDisabled'] },
  },
  render: (args) => <Textarea {...args} />,
} satisfies Meta<TextareaStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Empty, with a label, placeholder and helper text. */
export const Default: Story = {};

/** The error message replaces the helper text, always with its icon. */
export const Invalid: Story = { args: { isInvalid: true, defaultValue: 'Help' } };

/** Every size × isRequired, valid and invalid, plus disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {size.values.map((s) =>
        required.values.map((r) => (
          <div key={`${s}-${r}`} style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
            <Textarea size={s} isRequired={r === 'true'} label="Message" placeholder="Tell us what happened" description="Helper text" />
            <Textarea size={s} isRequired={r === 'true'} label="Message" defaultValue="Help" isInvalid errorMessage="Write at least one sentence." />
            <Textarea size={s} isRequired={r === 'true'} label="Message" placeholder="Tell us what happened" description="Helper text" isDisabled />
          </div>
        )),
      )}
    </div>
  ),
};
