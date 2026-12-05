import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps, ComponentType } from 'react';
import { Autocomplete, AutocompleteOption } from './Autocomplete.tsx';
import contract from './Autocomplete.contract.json';

const { size, invalid } = contract.props;

const countries = ['Austria', 'Croatia', 'Czechia', 'Germany', 'Hungary', 'Poland', 'Romania', 'Serbia', 'Slovakia', 'Slovenia'];
const options = countries.map((c) => (
  <AutocompleteOption key={c} id={c}>
    {c}
  </AutocompleteOption>
));

/** The options are fixed in the stories; examples and controls set the other props. */
type AutocompleteStoryArgs = Omit<ComponentProps<typeof Autocomplete<object>>, 'children'> & { invalid?: string };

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
      name: 'Label',
      control: 'text',
      description: 'Visible label above the field. Without one, give the field an aria-label. Prop: `label`.',
      table: { type: { summary: 'ReactNode' } },
    },
    placeholder: {
      name: 'Placeholder',
      control: 'text',
      description: 'Shown while the field is empty: say that typing narrows the list. Prop: `placeholder`.',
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
      description: 'Shown while invalid: say what to pick. Prop: `errorMessage`.',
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
      description: 'Uses the shared 25% disabled colours; it can’t be typed in or opened. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Options are \`AutocompleteOption\` elements; typing filters them. Every colour and size comes from the Inputs tokens; the full specification is \`Select.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"]', anatomy: { defaultSelectedKey: 'Hungary' } },
    controls: { include: ['Label', 'Placeholder', 'Description', 'Error message', size.figma, invalid.figma, contract.props.required.figma, 'Disabled'] },
  },
  render: ({ invalid: _invalid, ...args }) => <Autocomplete {...args}>{options}</Autocomplete>,
} satisfies Meta<AutocompleteStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Empty: type to see the matching countries. */
export const Default: Story = {};

/** Invalid: the error border, and the error message instead of the helper text. */
export const Invalid: Story = { args: { isInvalid: true } };

/** Every Size × Invalid, plus disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
          <Autocomplete size={s} label="Country" placeholder="Start typing a country" description="Helper text">
            {options}
          </Autocomplete>
          <Autocomplete size={s} label="Country" defaultSelectedKey="Hungary">
            {options}
          </Autocomplete>
          <Autocomplete size={s} label="Country" placeholder="Start typing a country" isInvalid errorMessage="Pick a country from the list.">
            {options}
          </Autocomplete>
          <Autocomplete size={s} label="Country" placeholder="Start typing a country" isDisabled>
            {options}
          </Autocomplete>
        </div>
      ))}
    </div>
  ),
};
