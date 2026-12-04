import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Card } from './Card.tsx';
import contract from './Card.contract.json';
import { Button } from '../button/Button.tsx';

const { size } = contract.props;

type CardStoryArgs = ComponentProps<typeof Card>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const actions = (
  <>
    <Button appearance="filled" variant="primary">Open report</Button>
    <Button appearance="text" variant="neutral">Share</Button>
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
  },
  argTypes: {
    title: { name: 'Title', control: 'text', description: 'The card’s heading. Prop: `title`.', table: { type: { summary: 'ReactNode' } } },
    description: { name: 'Description', control: 'text', description: 'A short line under the title. Prop: `description`.', table: { type: { summary: 'ReactNode' } } },
    children: { name: 'Content', control: 'text', description: 'The content. Prop: `children`.', table: { type: { summary: 'ReactNode' } } },
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    footer: { table: { disable: true } },
  },
  parameters: {
    docs: { description: { component: `${contract.description} The full specification is \`Card.contract.json\`.` } },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"]', anatomy: { footer: actions } },
    controls: { include: ['Title', 'Description', 'Content', size.figma] },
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
export const Playground: Story = { tags: ['!dev'], args: { footer: actions } };

/** Title, description and content. */
export const Basic: Story = {};

/** With actions in the footer. */
export const WithActions: Story = { name: 'With actions', args: { footer: actions } };

/** Every Size, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
      {size.values.map((s) => (
        <div key={s} style={{ width: 300 }}>
          <Card size={s} title="Monthly report" description="Updated 2 hours ago" footer={actions}>
            Revenue grew 12% compared to last month.
          </Card>
        </div>
      ))}
    </div>
  ),
};
