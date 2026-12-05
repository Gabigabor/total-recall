import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ComponentProps, type ComponentType } from 'react';
import { TagGroup } from './TagGroup.tsx';
import contract from './TagGroup.contract.json';
import { Tag } from '../tag/Tag.tsx';

const { size } = contract.props;

type TagGroupStoryArgs = Omit<ComponentProps<typeof TagGroup<object>>, 'children'>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const categories = ['Design', 'Engineering', 'Research', 'Marketing', 'Support'];

/** Tags that can be removed: they live in state, and onRemove takes them out. */
function RemovableTags(props: TagGroupStoryArgs) {
  const [items, setItems] = useState(['Budapest', 'Vienna', 'Prague', 'Kraków']);
  return (
    <TagGroup
      {...props}
      label="Cities"
      description="Remove a city with its × or the Delete key."
      onRemove={(keys) => setItems((list) => list.filter((c) => !keys.has(c)))}
      renderEmptyState={() => 'No cities'}
    >
      {items.map((c) => (
        <Tag key={c} id={c}>
          {c}
        </Tag>
      ))}
    </TagGroup>
  );
}

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Data Display/Tag Group',
  // TagGroup is generic and the stories supply the tags, so its args are typed for the stories.
  component: TagGroup as unknown as ComponentType<TagGroupStoryArgs>,
  tags: ['autodocs'],
  args: { label: 'Categories', description: 'Pick the teams to show.', size: size.default, selectionMode: 'multiple' },
  argTypes: {
    label: { name: 'Label', control: 'text', description: 'Visible label. Without one, give the group an aria-label. Prop: `label`.', table: { type: { summary: 'ReactNode' } } },
    description: { name: 'Description', control: 'text', description: 'Helper text under the tags. Prop: `description`.', table: { type: { summary: 'ReactNode' } } },
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    selectionMode: {
      name: 'Selection',
      control: 'radio',
      options: ['none', 'single', 'multiple'],
      description: 'Whether tags can be selected, one or several (as filters). Prop: `selectionMode`.',
      table: { type: { summary: "'none' | 'single' | 'multiple'" }, defaultValue: { summary: 'none' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Tags are \`Tag\` elements. Every colour and size comes from the Data Display tokens; the full specification is \`TagGroup.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"]', anatomy: {} },
    controls: { include: ['Label', 'Description', size.figma, 'Selection'] },
  },
  render: (args) => (
    <TagGroup {...args} defaultSelectedKeys={['Design']}>
      {categories.map((c) => (
        <Tag key={c} id={c}>
          {c}
        </Tag>
      ))}
    </TagGroup>
  ),
} satisfies Meta<TagGroupStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Selectable tags as filters. */
export const Selectable: Story = {};

/** Removable tags as chosen values. */
export const Removable: Story = { args: { selectionMode: 'none' }, render: (args) => <RemovableTags {...args} /> };

/** Status tags: each tag’s variant says its status. */
export const Statuses: Story = {
  args: { label: 'Invoices', description: undefined, selectionMode: 'none' },
  render: (args) => (
    <TagGroup {...args}>
      <Tag id="paid" variant="success">Paid</Tag>
      <Tag id="due" variant="warning">Due soon</Tag>
      <Tag id="overdue" variant="error">Overdue</Tag>
      <Tag id="draft">Draft</Tag>
    </TagGroup>
  ),
};

/** Every Size, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {size.values.map((s) => (
        <TagGroup key={s} size={s} label={`${s} tags`} selectionMode="multiple" defaultSelectedKeys={['Design']}>
          {categories.map((c) => (
            <Tag key={c} id={c}>
              {c}
            </Tag>
          ))}
        </TagGroup>
      ))}
    </div>
  ),
};
