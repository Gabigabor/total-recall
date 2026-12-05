import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Tag } from './Tag.tsx';
import contract from './Tag.contract.json';
import { TagGroup } from '../tag-group/TagGroup.tsx';
import { iconSlotArgs } from '../_stories/icon-slots.ts';

const { size, variant, selected, removable } = contract.props;

const slots = iconSlotArgs(contract);

/** Story-only: Size, Selected and Removable are set on the Tag Group in code. */
type TagStoryArgs = ComponentProps<typeof Tag> & {
  size?: (typeof size.values)[number];
  isSelected?: boolean;
  isRemovable?: boolean;
  showIcon?: boolean;
};

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Data Display/Tag',
  component: Tag,
  tags: ['autodocs'],
  args: {
    children: 'Design',
    size: size.default,
    variant: variant.default,
    isSelected: false,
    isRemovable: false,
    ...(slots.args as Partial<TagStoryArgs>),
    isDisabled: false,
  },
  argTypes: {
    children: { name: 'Label', control: 'text', description: 'The text. Prop: `children`.', table: { type: { summary: 'ReactNode' } } },
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\` (on Tag Group).`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    variant: {
      name: variant.figma,
      control: 'radio',
      options: variant.values,
      description: `${variant.description} Prop: \`variant\`.`,
      table: { type: { summary: union(variant.values) }, defaultValue: { summary: variant.default } },
    },
    isSelected: {
      name: selected.figma,
      control: 'boolean',
      description: `${selected.description} Props: \`selectionMode\` and \`selectedKeys\` on Tag Group.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isRemovable: {
      name: removable.figma,
      control: 'boolean',
      description: `${removable.description} Prop: \`onRemove\` on Tag Group.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    ...slots.argTypes,
    isDisabled: {
      name: 'Disabled',
      control: 'boolean',
      description: 'Uses the shared disabled colours; it can’t be selected or removed. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: { description: { component: `${contract.description} Every colour and size comes from the Data Display tokens; the full specification is \`Tag.contract.json\`.` } },
    tokenInspector: { selector: '[data-part="item"]' },
    contract,
    contractDocs: { selector: '[data-part="item"]', anatomy: { isRemovable: true, ...slots.allOn } },
    controls: { include: ['Label', size.figma, variant.figma, selected.figma, removable.figma, ...slots.include, 'Disabled'] },
  },
  // A Tag lives in a Tag Group: Selected makes the group selectable and selects it; Removable
  // gives the group an onRemove.
  render: (args) => {
    const { size: s, isSelected, isRemovable, ...props } = slots.apply(args) as TagStoryArgs;
    return (
      <TagGroup
        aria-label="Example"
        size={s}
        selectionMode={isSelected ? 'single' : 'none'}
        selectedKeys={isSelected ? ['tag'] : []}
        onRemove={isRemovable ? () => {} : undefined}
      >
        <Tag {...props} id="tag" />
      </TagGroup>
    );
  },
} satisfies Meta<TagStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** A category or value. */
export const Neutral: Story = {};

/** A status. */
export const Status: Story = { args: { variant: 'success', children: 'Approved' } };

/** Selected, as a filter. */
export const Selected: Story = { args: { isSelected: true } };

/** With a remove button, as a chosen value. */
export const Removable: Story = { args: { isRemovable: true } };

/** Every Size × Variant, plus selected, removable and disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {size.values.map((s) => (
        <TagGroup key={s} aria-label={`${s} tags`} size={s} selectionMode="multiple" defaultSelectedKeys={['selected']} onRemove={() => {}}>
          {variant.values.map((v) => (
            <Tag key={v} id={v} variant={v} icon="filter">
              {v}
            </Tag>
          ))}
          <Tag id="selected">Selected</Tag>
          <Tag id="disabled" isDisabled>
            Disabled
          </Tag>
        </TagGroup>
      ))}
    </div>
  ),
};
