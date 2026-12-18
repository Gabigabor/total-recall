import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps, ComponentType } from 'react';
import { Select, SelectOption } from './Select.tsx';
import contract from './Select.contract.json';

const { size, isInvalid: invalid, isRequired: required } = contract.props;
const { label, description, 'error-message': message } = contract.components;
const valueProp = (prop: string) => contract.valueProps.find((v) => v.prop === prop)!;
const placeholder = valueProp('placeholder');

const OPTIONS = 'Austria, Croatia, Czechia, Germany, Hungary, Poland, Romania, Serbia, Slovakia, Slovenia';
const countries = OPTIONS.split(', ');
const options = countries.map((c) => (
  <SelectOption key={c} id={c}>
    {c}
  </SelectOption>
));

/** The options are fixed in the stories; examples and controls set the other props. Omit each branch of
 * the props (isInvalid with or without a required errorMessage) on its own, so the union survives. */
type OmitEach<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type SelectStoryArgs = OmitEach<ComponentProps<typeof Select<object>>, 'children'>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Select',
  // Select is generic and the stories supply the options, so its args are typed for the stories.
  component: Select as unknown as ComponentType<SelectStoryArgs>,
  tags: ['autodocs'],
  args: {
    label: 'Country',
    placeholder: 'Choose a country',
    description: 'Where you live, for the delivery estimate.',
    errorMessage: 'Choose the country you live in.',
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
      description: 'Uses the shared 25% disabled colours and doesn’t open. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Options are \`SelectOption\` elements. Every colour and size comes from the Inputs tokens; the full specification is \`Select.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"]', anatomy: { defaultValue: 'Hungary' } },
    controls: { include: ['label', 'placeholder', 'description', 'errorMessage', 'size', 'isInvalid', 'isRequired', 'isDisabled'] },
  },
  render: (args) => <Select {...args}>{options}</Select>,
} satisfies Meta<SelectStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Nothing selected yet: the placeholder says what to choose. */
export const Default: Story = {};

/** The error message replaces the helper text, always with its icon. */
export const Invalid: Story = { args: { isInvalid: true } };

/** Every size × isRequired: empty, chosen, invalid and disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {size.values.map((s) =>
        required.values.map((r) => (
          <div key={`${s}-${r}`} style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
            <Select size={s} isRequired={r === 'true'} label="Country" placeholder="Choose a country" description="Helper text">
              {options}
            </Select>
            <Select size={s} isRequired={r === 'true'} label="Country" defaultValue="Hungary">
              {options}
            </Select>
            <Select size={s} isRequired={r === 'true'} label="Country" placeholder="Choose a country" isInvalid errorMessage="Choose a country.">
              {options}
            </Select>
            <Select size={s} isRequired={r === 'true'} label="Country" placeholder="Choose a country" isDisabled>
              {options}
            </Select>
          </div>
        )),
      )}
    </div>
  ),
};

/** The field is as wide as its longest option; in a narrower space it gets narrower and cuts the value off. */
export const Width: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: (args) => (
    <div style={{ display: 'grid', gap: 24, justifyItems: 'start' }}>
      <Select {...args} defaultValue="Austria">
        {options}
      </Select>
      <Select {...args} defaultValue="Slovenia">
        {options}
      </Select>
      <div style={{ width: 120 }}>
        <Select {...args} defaultValue="Slovenia">
          {options}
        </Select>
      </div>
    </div>
  ),
};
