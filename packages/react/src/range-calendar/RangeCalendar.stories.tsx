import type { Meta, StoryObj } from '@storybook/react-vite';
import { isWeekend, parseDate, today, getLocalTimeZone, type DateValue } from '@internationalized/date';
import { useLocale } from 'react-aria-components';
import type { ComponentProps } from 'react';
import { RangeCalendar } from './RangeCalendar.tsx';
import contract from './RangeCalendar.contract.json';

const { size } = contract.props;

type StoryArgs = ComponentProps<typeof RangeCalendar<DateValue>>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Range Calendar',
  component: RangeCalendar,
  tags: ['autodocs'],
  args: { 'aria-label': 'Stay', size: size.default, defaultValue: { start: parseDate('2026-12-08'), end: parseDate('2026-12-12') }, isDisabled: false },
  argTypes: {
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    isDisabled: {
      name: 'Disabled',
      control: 'boolean',
      description: 'Every day uses the shared disabled colour and can’t be picked. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    defaultValue: { table: { disable: true } },
    'aria-label': { table: { disable: true } },
    errorMessage: { table: { disable: true } },
    previousLabel: { table: { disable: true } },
    nextLabel: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Values are \`@internationalized/date\` dates (\`parseDate('2026-12-08')\`). The full specification is \`RangeCalendar.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[data-part="container"]' },
    contract,
    contractDocs: { selector: '[data-part="container"]', anatomy: {} },
    controls: { include: [size.figma, 'Disabled'] },
  },
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** A range, from the first day to the last. */
export const Default: Story = {};

/** Only from today on, and no weekends: days before today are disabled, weekends unavailable. */
export const Limits: Story = {
  args: { defaultValue: undefined, minValue: today(getLocalTimeZone()) },
  render: function LimitedCalendar(args) {
    const { locale } = useLocale();
    return <RangeCalendar {...args} isDateUnavailable={(d) => isWeekend(d, locale)} />;
  },
};

/** Invalid, with the error message under the grid. */
export const Invalid: Story = { args: { isInvalid: true, errorMessage: 'This date is fully booked. Pick another one.' } };

/** Every Size, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 32, justifyItems: 'start' }}>
      {size.values.map((s) => (
        <RangeCalendar key={s} size={s} aria-label={`${s} calendar`} defaultValue={{ start: parseDate('2026-12-08'), end: parseDate('2026-12-12') }} />
      ))}
    </div>
  ),
};
