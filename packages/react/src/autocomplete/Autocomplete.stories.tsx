import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps, ComponentType } from 'react';
import { Autocomplete, AutocompleteOption } from './Autocomplete.tsx';
import contract from './Autocomplete.contract.json';

const { size, isInvalid: invalid, isRequired: required } = contract.props;
const { label, description, 'error-message': message } = contract.components;
const valueProp = (prop: string) => contract.valueProps.find((v) => v.prop === prop)!;
const placeholder = valueProp('placeholder');

const countries = ['Austria', 'Croatia', 'Czechia', 'Germany', 'Hungary', 'Poland', 'Romania', 'Serbia', 'Slovakia', 'Slovenia'];
const options = countries.map((c) => (
  <AutocompleteOption key={c} id={c}>
    {c}
  </AutocompleteOption>
));

/** The options are fixed in the stories; examples and controls set the other props. Omit each branch of
 * the props (isInvalid with or without a required errorMessage) on its own, so the union survives. */
type OmitEach<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type AutocompleteStoryArgs = OmitEach<ComponentProps<typeof Autocomplete<object>>, 'children'>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Autocomplete',
  // Autocomplete is generic and the stories supply the options, so its args are typed for the stories.
  component: Autocomplete as unknown as ComponentType<AutocompleteStoryArgs>,
  tags: ['autodocs'],
  args: {
    label: 'Country',
    placeholder: 'Start typing a country',
    description: 'Where you live, for the delivery estimate.',
    errorMessage: 'Pick the country you live in from the list.',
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
      description: 'Uses the shared 25% disabled colours; it can’t be typed in or opened. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Options are \`AutocompleteOption\` elements; typing filters them. Every colour and size comes from the Inputs tokens; the full specification is \`Autocomplete.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"]', anatomy: { defaultValue: 'Hungary' } },
    controls: { include: ['label', 'placeholder', 'description', 'errorMessage', 'size', 'isInvalid', 'isRequired', 'isDisabled'] },
  },
  render: (args) => <Autocomplete {...args}>{options}</Autocomplete>,
} satisfies Meta<AutocompleteStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Empty: type to see the matching countries. */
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
            <Autocomplete size={s} isRequired={r === 'true'} label="Country" placeholder="Start typing a country" description="Helper text">
              {options}
            </Autocomplete>
            <Autocomplete size={s} isRequired={r === 'true'} label="Country" defaultValue="Hungary">
              {options}
            </Autocomplete>
            <Autocomplete size={s} isRequired={r === 'true'} label="Country" placeholder="Start typing a country" isInvalid errorMessage="Pick a country from the list.">
              {options}
            </Autocomplete>
            <Autocomplete size={s} isRequired={r === 'true'} label="Country" placeholder="Start typing a country" isDisabled>
              {options}
            </Autocomplete>
          </div>
        )),
      )}
    </div>
  ),
};

/** The field's width never depends on the text in it or under it; in a narrower space it gets narrower. */
export const Width: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: (args) => (
    <div style={{ display: 'grid', gap: 24, justifyItems: 'start' }}>
      <Autocomplete {...args} defaultValue="Austria" description="A long helper text wraps onto more lines under the field and never makes the field wider.">
        {options}
      </Autocomplete>
      <div style={{ width: 120 }}>
        <Autocomplete {...args} defaultValue="Slovenia">
          {options}
        </Autocomplete>
      </div>
    </div>
  ),
};
