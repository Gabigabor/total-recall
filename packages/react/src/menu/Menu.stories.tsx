import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps, ComponentType } from 'react';
import { Menu, MenuPopover, MenuSection, MenuSeparator, MenuTrigger, SubmenuTrigger } from './Menu.tsx';
import contract from './Menu.contract.json';
import { MenuItem } from '../menu-item/MenuItem.tsx';
import { Button } from '../button/Button.tsx';

const { size } = contract.props;

/** The options of the Selection story; the zeroheight Code tab shows them as the Menu's items. */
const OPTIONS = 'Name, Date modified, Size';
const options = OPTIONS.split(', ');
const kebab = (s: string) => s.toLowerCase().replace(/ /g, '-');

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

type MenuStoryArgs = Omit<ComponentProps<typeof Menu<object>>, 'children'>;

/** The example menu: two headed sections, a separator, and a destructive action last. */
const items = (
  <>
    <MenuSection title="Edit">
      <MenuItem id="edit" icon="edit">Edit</MenuItem>
      <MenuItem id="duplicate" icon="copy">Duplicate</MenuItem>
      <MenuItem id="download" icon="download">Download</MenuItem>
    </MenuSection>
    <MenuSection title="Share">
      <MenuItem id="link" icon="external-link">Copy link</MenuItem>
      <MenuItem id="settings" icon="settings" isDisabled>Sharing settings</MenuItem>
    </MenuSection>
    <MenuSeparator />
    <MenuItem id="delete" icon="delete" variant="destructive">Delete</MenuItem>
  </>
);

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Containers/Menu',
  component: Menu as unknown as ComponentType<MenuStoryArgs>,
  tags: ['autodocs'],
  args: { size: size.default, 'aria-label': 'Actions' },
  argTypes: {
    size: {
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Usually it opens as an overlay: \`<MenuTrigger>\`, a Button, then \`<MenuPopover><Menu>…</Menu></MenuPopover>\`. A Select opens the same surface (\`MenuListBox\`). The full specification is \`Menu.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[role="menu"][data-part="container"]' },
    contract,
    contractDocs: { selector: '[role="menu"][data-part="container"]', anatomy: {} },
    controls: { include: ['size'] },
  },
  // Shown in place so it can be inspected; WithTrigger shows it as an overlay.
  render: (args) => (
    <div style={{ width: 240 }}>
      <Menu {...args}>{items}</Menu>
    </div>
  ),
} satisfies Meta<MenuStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** A menu of actions, grouped in sections. */
export const Actions: Story = {};

/** The usual use: the menu opens as an overlay from a button. */
export const WithTrigger: Story = {
  name: 'With trigger',
  parameters: { tokenInspector: { disable: true } },
  render: (args) => (
    <div style={{ minHeight: 320 }}>
      <MenuTrigger>
        <Button appearance="outlined" variant="neutral" trailingIcon="chevron-down">
          Actions
        </Button>
        <MenuPopover placement="bottom start">
          <Menu {...args}>
            {items}
          </Menu>
        </MenuPopover>
      </MenuTrigger>
    </div>
  ),
};

/** Choosing one option: the selected item shows the selected background and a check mark. */
export const Selection: Story = {
  render: (args) => (
    <div style={{ width: 240 }}>
      <Menu {...args} aria-label="Sort by" selectionMode="single" defaultSelectedKeys={['date-modified']}>
        <MenuSection title="Sort by">
          {options.map((o) => (
            <MenuItem key={o} id={kebab(o)}>
              {o}
            </MenuItem>
          ))}
        </MenuSection>
      </Menu>
    </div>
  ),
};

/** An item that opens a submenu shows a chevron; Arrow Right opens the submenu, Arrow Left closes it. */
export const Submenu: Story = {
  parameters: { tokenInspector: { disable: true } },
  render: (args) => (
    <div style={{ width: 240, minHeight: 200 }}>
      <Menu {...args}>
        <MenuItem id="edit" icon="edit">Edit</MenuItem>
        <SubmenuTrigger>
          <MenuItem id="share" icon="external-link">Share</MenuItem>
          <MenuPopover placement="end top">
            <Menu size={args.size} aria-label="Share">
              <MenuItem id="link">Copy link</MenuItem>
              <MenuItem id="email">Email</MenuItem>
            </Menu>
          </MenuPopover>
        </SubmenuTrigger>
      </Menu>
    </div>
  ),
};

/** Long item text is cut with an ellipsis: the menu is never wider than its size’s panel width. */
export const LongItems: Story = {
  name: 'Long items',
  render: (args) => (
    <Menu {...args}>
      <MenuItem id="short">Edit</MenuItem>
      <MenuItem id="long">Copy a link to this document that anyone in the organisation can open</MenuItem>
    </Menu>
  ),
};

/** Every Size, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {size.values.map((s) => (
        <div key={s} style={{ width: 240 }}>
          <Menu size={s} aria-label={`${s} menu`}>
            {items}
          </Menu>
        </div>
      ))}
    </div>
  ),
};
