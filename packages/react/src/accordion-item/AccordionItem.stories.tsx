import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { AccordionItem } from './AccordionItem.tsx';
import contract from './AccordionItem.contract.json';
import { Accordion } from '../accordion/Accordion.tsx';

const { size, isExpanded: expanded } = contract.props;

/** Story-only: Size is set on the Accordion in code; Expanded starts the item open. */
type AccordionItemStoryArgs = ComponentProps<typeof AccordionItem>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Containers/Accordion Item',
  component: AccordionItem,
  tags: ['autodocs'],
  args: {
    title: 'Can I change my plan later?',
    children: 'Yes. You can switch plans at any time; the new price applies from the next billing period.',
    size: size.default,
    isExpanded: false,
    isDisabled: false,
  },
  argTypes: {
    title: { control: 'text', description: 'The header text. Prop: `title`.', table: { type: { summary: 'ReactNode' } } },
    children: { control: 'text', description: 'The content of the panel. Prop: `children`.', table: { type: { summary: 'ReactNode' } } },
    size: {
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\` (on the Accordion).`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    isExpanded: {
      control: 'boolean',
      description: `${expanded.description} Props: \`isExpanded\` / \`defaultExpanded\`, or the Accordion’s \`expandedKeys\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isDisabled: {
      control: 'boolean',
      description: 'Uses the shared disabled colours; the item can’t be opened. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: { description: { component: `${contract.description} Items sit in an Accordion; the full specification is \`AccordionItem.contract.json\`.` } },
    tokenInspector: { selector: '[data-part="item"]' },
    contract,
    contractDocs: { selector: '[data-part="item"]', anatomy: { isExpanded: true } },
    controls: { include: ['title', 'children', 'size', 'isExpanded', 'isDisabled'] },
  },
  // An item lives in an Accordion; Expanded starts it open (pressing still toggles it).
  render: ({ isExpanded, size: s, ...args }) => (
    <div style={{ maxWidth: 520 }}>
      <Accordion size={s} key={String(isExpanded)}>
        <AccordionItem {...args} defaultExpanded={isExpanded} />
      </Accordion>
    </div>
  ),
} satisfies Meta<AccordionItemStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Closed. */
export const Collapsed: Story = { args: { isExpanded: false } };

/** Open: the panel shows and the chevron points up. */
export const Expanded: Story = { args: { isExpanded: true } };

/** Every Size × Expanded, plus disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 520 }}>
      {size.values.map((s) => (
        <Accordion key={s} size={s} allowsMultipleExpanded defaultExpandedKeys={['open']}>
          <AccordionItem id="closed" title="Collapsed">Hidden content.</AccordionItem>
          <AccordionItem id="open" title="Expanded">The panel shows and the chevron points up.</AccordionItem>
          <AccordionItem id="disabled" title="Disabled" isDisabled>Not available.</AccordionItem>
        </Accordion>
      ))}
    </div>
  ),
};
