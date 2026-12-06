import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import type { TimeValue } from 'react-aria-components';
import { Time } from '@internationalized/date';
import { TimeField } from './TimeField.tsx';
import contract from './TimeField.contract.json';

const { size, invalid, required } = contract.props;

type StoryArgs = ComponentProps<typeof TimeField<TimeValue>>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Time Field',
  component: TimeField,
  tags: ['autodocs'],
  args: {
    label: 'Pickup time',
    description: 'The shop is open from 8:00 to 18:00.',
    errorMessage: 'Pick a time between 8:00 and 18:00.',
    defaultValue: new Time(14, 30),
    size: size.default,
    isInvalid: false,
    isRequired: false,
    isDisabled: false,
  },
  argTypes: {
    label: { name: 'Label', control: 'text', description: 'Visible label above the field. Prop: `label`.', table: { type: { summary: 'ReactNode' } } },
    description: { name: 'Description', control: 'text', description: 'Helper text under the field; the error message replaces it while invalid. Prop: `description`.', table: { type: { summary: 'ReactNode' } } },
    errorMessage: { name: 'Error message', control: 'text', description: 'Shown while the field is invalid: say what is allowed. Prop: `errorMessage`.', table: { type: { summary: 'ReactNode' } } },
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
      name: required.figma,
      control: 'boolean',
      description: `${required.description} Prop: \`isRequired\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isDisabled: {
      name: 'Disabled',
      control: 'boolean',
      description: 'Uses the shared disabled colours; it can’t be edited. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    defaultValue: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Values are \`@internationalized/date\` objects. The full specification is \`TimeField.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[data-part="container"]' },
    contract,
    contractDocs: { selector: '[data-part="container"]', anatomy: {} },
    controls: { include: ['Label', 'Description', 'Error message', size.figma, invalid.figma, required.figma, 'Disabled'] },
  },
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** With a value. */
export const Default: Story = {};

/** Empty: the segments show the placeholder (its format follows the locale). */
export const Empty: Story = { args: { defaultValue: undefined } };

/** Invalid, with the error message. */
export const Invalid: Story = { args: { isInvalid: true } };

/** Opening hours only: outside 8:00–18:00 is invalid. */
export const MinMax: Story = { name: 'Opening hours', args: { minValue: new Time(8), maxValue: new Time(18) } };

/** With seconds, on a 24-hour clock. */
export const Seconds: Story = { args: { granularity: 'second', hourCycle: 24 } };

/** Every Size, plus invalid and disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24, justifyItems: 'start' }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
          <TimeField size={s} label="Pickup time" description="Helper text" defaultValue={new Time(14, 30)} />
          <TimeField size={s} label="Pickup time" isInvalid errorMessage="Pick a time between 8:00 and 18:00." />
          <TimeField size={s} label="Pickup time" description="Helper text" isDisabled />
        </div>
      ))}
    </div>
  ),
};
