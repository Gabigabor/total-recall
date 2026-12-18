import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { MenuItem } from './MenuItem.tsx';
import contract from './MenuItem.contract.json';
import { Menu, MenuPopover, SubmenuTrigger } from '../menu/Menu.tsx';
import { iconSlotArgs } from '../_stories/icon-slots.ts';

const { size, variant, isSelected: selected, hasSubmenu: submenu } = contract.props;

// "Show icon" + "Icon" (which icon) from the contract's iconSlots.
const slots = iconSlotArgs(contract);

/** Story-only: isSelected (the Menu's selectedKeys in code), hasSubmenu (a SubmenuTrigger in code) and the icon switch. */
type MenuItemStoryArgs = ComponentProps<typeof MenuItem> & { isSelected?: boolean; hasSubmenu?: boolean; showIcon?: boolean };

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Menu Item',
  component: MenuItem,
  tags: ['autodocs'],
  args: {
    children: 'Edit',
    size: size.default,
    variant: variant.default,
    isSelected: false,
    hasSubmenu: false,
    ...(slots.args as Partial<MenuItemStoryArgs>),
    isDisabled: false,
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'The item’s text: a verb for actions, a noun for options. Prop: `children`.',
      table: { type: { summary: 'ReactNode' } },
    },
    size: {
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\` (usually set on the Menu).`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    variant: {
      control: 'radio',
      options: variant.values,
      description: `${variant.description} Prop: \`variant\`.`,
      table: { type: { summary: union(variant.values) }, defaultValue: { summary: variant.default } },
    },
    isSelected: {
      control: 'boolean',
      description: `${selected.description} In code: the Menu’s \`selectionMode\` and \`selectedKeys\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    hasSubmenu: {
      control: 'boolean',
      description: `${submenu.description} In code: \`<SubmenuTrigger>\` with the item and a \`<MenuPopover>\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    ...slots.argTypes,
    isDisabled: {
      control: 'boolean',
      description: 'Uses the shared 25% disabled colours and can’t be chosen. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Items always sit in a Menu (or a MenuListBox, as MenuOption); the full specification is \`MenuItem.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[data-part="item"]' },
    contract,
    contractDocs: { selector: '[data-part="item"]', anatomy: { isSelected: true, hasSubmenu: true, ...slots.allOn } },
    controls: { include: ['children', 'size', 'variant', 'isSelected', 'hasSubmenu', ...slots.include, 'isDisabled'] },
  },
  // An item lives in a Menu: one item, selected through the Menu like in an app.
  render: (args) => {
    const { isSelected, hasSubmenu, ...props } = slots.apply(args);
    const item = <MenuItem {...props} id="item" />;
    return (
      <div style={{ width: 240 }}>
        <Menu aria-label="Example" size={props.size} selectionMode="single" selectedKeys={isSelected ? ['item'] : []}>
          {hasSubmenu ? (
            <SubmenuTrigger>
              {item}
              <MenuPopover placement="end top">
                <Menu aria-label="Submenu" size={props.size}>
                  <MenuItem id="sub">Submenu item</MenuItem>
                </Menu>
              </MenuPopover>
            </SubmenuTrigger>
          ) : (
            item
          )}
        </Menu>
      </div>
    );
  },
} satisfies Meta<MenuItemStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Most items. */
export const Neutral: Story = { args: { variant: 'neutral', showIcon: true } };

/** Actions that delete or can’t be undone. */
export const Destructive: Story = { args: { children: 'Delete', variant: 'destructive', showIcon: true, icon: 'delete' } };

/** The chosen option. */
export const Selected: Story = { args: { children: 'Date modified', isSelected: true } };

/** An item that opens a submenu. */
export const Submenu: Story = { args: { children: 'Share', hasSubmenu: true, showIcon: true, icon: 'external-link' } };

/** Every Size × Variant, plain, selected, disabled and with a submenu, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          {variant.values.map((v) => (
            <div key={v} style={{ width: 220 }}>
              <Menu aria-label={`${s} ${v}`} size={s} selectionMode="single" selectedKeys={['selected']}>
                <MenuItem id="plain" variant={v} icon={v === 'destructive' ? 'delete' : 'edit'}>
                  {v === 'destructive' ? 'Delete' : 'Edit'}
                </MenuItem>
                <MenuItem id="selected" variant={v}>Selected</MenuItem>
                <MenuItem id="disabled" variant={v} icon="copy" isDisabled>
                  Disabled
                </MenuItem>
                <SubmenuTrigger>
                  <MenuItem id="submenu" variant={v}>Submenu</MenuItem>
                  <MenuPopover>
                    <Menu aria-label="Submenu" size={s}>
                      <MenuItem id="sub">Submenu item</MenuItem>
                    </Menu>
                  </MenuPopover>
                </SubmenuTrigger>
              </Menu>
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};
