import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge.tsx';
import contract from './Badge.contract.json';

const { variant, type, size } = contract.props;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Feedback/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: 'New', count: 3, variant: variant.default, type: type.default, size: size.default, 'aria-label': 'Unread messages' },
  argTypes: {
    children: { name: 'Label', control: 'text', description: 'The text of a label badge. Prop: `children`.', table: { type: { summary: 'ReactNode' } } },
    count: { name: 'Count', control: { type: 'number', min: 0 }, description: 'The number of a count badge; above `max` (99) it shows as 99+. Prop: `count`.', table: { type: { summary: 'number' } } },
    variant: {
      name: variant.figma,
      control: 'radio',
      options: variant.values,
      description: `${variant.description} Prop: \`variant\`.`,
      table: { type: { summary: union(variant.values) }, defaultValue: { summary: variant.default } },
    },
    type: {
      name: type.figma,
      control: 'radio',
      options: type.values,
      description: `${type.description} Prop: \`type\`.`,
      table: { type: { summary: union(type.values) }, defaultValue: { summary: type.default } },
    },
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    'aria-label': { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Every colour and size comes from the Feedback tokens; the full specification is \`Badge.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[data-part="container"]' },
    contract,
    contractDocs: { selector: '[data-part="container"]', anatomy: {} },
    controls: { include: ['Label', 'Count', variant.figma, type.figma, size.figma] },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** A word or two. */
export const Label: Story = { args: { type: 'label' } };

/** A number, capped at 99+. */
export const Count: Story = { args: { type: 'count', variant: 'error', count: 128 } };

/** No text: something is new or unread. */
export const Dot: Story = { args: { type: 'dot', variant: 'info' } };

/** Every Size × Variant × Type, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'grid', gap: 8 }}>
          {variant.values.map((v) => (
            <div key={v} style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <Badge size={s} variant={v} type="label">{v}</Badge>
              <Badge size={s} variant={v} type="count" count={7} />
              <Badge size={s} variant={v} type="count" count={120} />
              <Badge size={s} variant={v} type="dot" aria-label={`${v} dot`} />
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};
