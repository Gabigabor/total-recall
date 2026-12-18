import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Card, type CardSize } from './Card.tsx';
import contract from './Card.contract.json';
import { Button } from '../button/Button.tsx';

const { size } = contract.props;
const { title, description, content, footer } = contract.parts;
const headingLevel = contract.valueProps[0];

type CardStoryArgs = ComponentProps<typeof Card>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

// The sample actions, as the contract's `components.action.each` gives them to Figma. The anatomy marks
// them as the action part; a Card can't mark the Buttons it is given.
const actions = (s: CardSize = size.default, part?: 'action') => (
  <>
    <Button size={s} appearance="filled" variant="primary" data-part={part}>Open report</Button>
    <Button size={s} appearance="text" variant="neutral" data-part={part}>Share</Button>
  </>
);

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Containers/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    title: 'Monthly report',
    description: 'Updated 2 hours ago',
    children: 'Revenue grew 12% compared to last month, mostly from new subscriptions.',
    size: size.default,
    headingLevel: 3,
  },
  argTypes: {
    title: {
      control: 'text',
      description: `${title.content.description} Prop: \`${title.content.prop}\`.`,
      table: { type: { summary: 'ReactNode' } },
    },
    description: {
      control: 'text',
      description: `${description.content.description} Prop: \`${description.content.prop}\`.`,
      table: { type: { summary: 'ReactNode' } },
    },
    children: {
      control: 'text',
      description: `${content.content.description} Prop: \`${content.content.prop}\`.`,
      table: { type: { summary: 'ReactNode' } },
    },
    footer: {
      control: false,
      description: `${footer.content.description} Prop: \`${footer.content.prop}\`.`,
      table: { type: { summary: 'ReactNode' } },
    },
    size: {
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    headingLevel: {
      control: 'select',
      options: [2, 3, 4, 5, 6],
      description: `${headingLevel.description} Prop: \`${headingLevel.prop}\`.`,
      table: { type: { summary: '2 | 3 | 4 | 5 | 6' }, defaultValue: { summary: headingLevel.default } },
    },
  },
  parameters: {
    docs: { description: { component: `${contract.description} Every colour and size comes from the Containers tokens; the full specification is \`Card.contract.json\`.` } },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"]', anatomy: { footer: actions(size.default, 'action') } },
    controls: { include: ['title', 'description', 'children', 'footer', 'size', 'headingLevel'] },
  },
  render: (args) => (
    <div style={{ maxWidth: 360 }}>
      <Card {...args} />
    </div>
  ),
} satisfies Meta<CardStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = {
  tags: ['!dev'],
  render: (args) => (
    <div style={{ maxWidth: 360 }}>
      <Card {...args} footer={actions(args.size)} />
    </div>
  ),
};

/** Title, description and content. */
export const Basic: Story = {};

/** With actions in the footer, in the card’s size. */
export const WithActions: Story = {
  name: 'With actions',
  render: (args) => (
    <div style={{ maxWidth: 360 }}>
      <Card {...args} footer={actions(args.size)} />
    </div>
  ),
};

/** Every size, one under the other, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24, justifyItems: 'start' }}>
      {size.values.map((s) => (
        <div key={s} style={{ width: 300 }}>
          <Card size={s} title="Monthly report" description="Updated 2 hours ago" footer={actions(s)}>
            Revenue grew 12% compared to last month.
          </Card>
        </div>
      ))}
    </div>
  ),
};
