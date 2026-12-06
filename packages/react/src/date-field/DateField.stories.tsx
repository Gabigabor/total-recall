import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import type { DateValue } from 'react-aria-components';
import { parseDate, today, getLocalTimeZone } from '@internationalized/date';
import { DateField } from './DateField.tsx';
import contract from './DateField.contract.json';

const { size, invalid, required } = contract.props;

type StoryArgs = ComponentProps<typeof DateField<DateValue>>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Date Field',
  component: DateField,
  tags: ['autodocs'],
  args: {
    label: 'Delivery date',
    description: 'When it should arrive.',
    errorMessage: 'Pick a date from today on.',
    defaultValue: parseDate('2026-12-24'),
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
        component: `${contract.description} Values are \`@internationalized/date\` objects. The full specification is \`DateField.contract.json\`.`,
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

/** Only from today on: an earlier date is invalid. */
export const MinValue: Story = { name: 'From today', args: { defaultValue: undefined, minValue: today(getLocalTimeZone()) } };

/** Date and time: granularity minute adds hour and minute segments. */
export const WithTime: Story = { name: 'With time', args: { label: 'Appointment', defaultValue: undefined, granularity: 'minute' } };

/** Every Size, plus invalid and disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24, justifyItems: 'start' }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
          <DateField size={s} label="Delivery date" description="Helper text" defaultValue={parseDate('2026-12-24')} />
          <DateField size={s} label="Delivery date" isInvalid errorMessage="Pick a date from today on." />
          <DateField size={s} label="Delivery date" description="Helper text" isDisabled />
        </div>
      ))}
    </div>
  ),
};
