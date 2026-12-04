import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Accordion } from './Accordion.tsx';
import contract from './Accordion.contract.json';
import { AccordionItem } from '../accordion-item/AccordionItem.tsx';

const { size, multiple } = contract.props;

type AccordionStoryArgs = ComponentProps<typeof Accordion>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

/** An FAQ: the example items. */
const items = (
  <>
    <AccordionItem id="plan" title="Can I change my plan later?">
      Yes. You can switch plans at any time; the new price applies from the next billing period.
    </AccordionItem>
    <AccordionItem id="cancel" title="How do I cancel?">
      Open Settings, then Billing, and choose Cancel subscription. Your data stays for 30 days.
    </AccordionItem>
    <AccordionItem id="invoices" title="Where are my invoices?">
      Every invoice is in Settings → Billing → Invoices, ready to download as a PDF.
    </AccordionItem>
    <AccordionItem id="beta" title="Beta features (coming soon)" isDisabled>
      Not available yet.
    </AccordionItem>
  </>
);

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Containers/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  args: { size: size.default, allowsMultipleExpanded: false, isDisabled: false },
  argTypes: {
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    allowsMultipleExpanded: {
      name: multiple.figma,
      control: 'boolean',
      description: `${multiple.description} Prop: \`allowsMultipleExpanded\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isDisabled: {
      name: 'Disabled',
      control: 'boolean',
      description: 'Disables every item. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: { description: { component: `${contract.description} The full specification is \`Accordion.contract.json\`.` } },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"]', anatomy: {} },
    controls: { include: [size.figma, multiple.figma, 'Disabled'] },
  },
  render: (args) => (
    <div style={{ maxWidth: 520 }}>
      <Accordion key={String(args.allowsMultipleExpanded)} {...args} defaultExpandedKeys={['plan']}>
        {items}
      </Accordion>
    </div>
  ),
} satisfies Meta<AccordionStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** One item open at a time: the default. */
export const Single: Story = {};

/** Several items can be open. */
export const Multiple: Story = { args: { allowsMultipleExpanded: true } };

/** Every Size, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 520 }}>
      {size.values.map((s) => (
        <Accordion key={s} size={s} defaultExpandedKeys={['plan']}>
          {items}
        </Accordion>
      ))}
    </div>
  ),
};
