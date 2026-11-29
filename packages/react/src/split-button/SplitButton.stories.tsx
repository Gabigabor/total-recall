import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { SplitButton } from './SplitButton.tsx';
import contract from './SplitButton.contract.json';
import { MenuItem } from '../menu-item/MenuItem.tsx';
import { MenuSeparator } from '../menu/Menu.tsx';

const { appearance, variant, size } = contract.props;

type SplitButtonStoryArgs = ComponentProps<typeof SplitButton>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

/** The related actions in the menu. */
const menu = (
  <>
    <MenuItem id="save-as" icon="copy">Save as…</MenuItem>
    <MenuItem id="save-template" icon="download">Save as template</MenuItem>
    <MenuSeparator />
    <MenuItem id="discard" icon="delete" variant="destructive">Discard changes</MenuItem>
  </>
);

const radio = (name: string, p: { figma: string; values: readonly string[]; default: string; description: string }) => ({
  name: p.figma,
  control: 'radio' as const,
  options: p.values,
  description: `${p.description} Prop: \`${name}\`.`,
  table: { type: { summary: union(p.values) }, defaultValue: { summary: p.default } },
});

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Buttons/Split Button',
  component: SplitButton,
  tags: ['autodocs'],
  args: {
    children: 'Save',
    menu,
    menuLabel: 'More save options',
    appearance: appearance.default,
    variant: variant.default,
    size: size.default,
    isDisabled: false,
  },
  argTypes: {
    children: {
      name: 'Label',
      control: 'text',
      description: 'The main action’s label. Prop: `children`.',
      table: { type: { summary: 'ReactNode' } },
    },
    appearance: radio('appearance', appearance),
    variant: radio('variant', variant),
    size: radio('size', size),
    isDisabled: {
      name: 'Disabled',
      control: 'boolean',
      description: 'Disables both halves. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    menu: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} The menu items are \`MenuItem\` elements passed in \`menu\`; the full specification is \`SplitButton.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"][role="group"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"][role="group"]', anatomy: {} },
    controls: { include: ['Label', appearance.figma, variant.figma, size.figma, 'Disabled'] },
  },
  render: (args) => (
    <div style={{ minHeight: 200 }}>
      <SplitButton {...args} />
    </div>
  ),
} satisfies Meta<SplitButtonStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** The main action of a view. */
export const Filled: Story = { args: { appearance: 'filled' } };

/** A secondary action. */
export const Outlined: Story = { args: { appearance: 'outlined', variant: 'neutral', children: 'Export' } };

/** Every Appearance × Variant × Size, plus disabled. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          {appearance.values.map((a) =>
            variant.values.map((v) => (
              <SplitButton key={`${a}-${v}`} appearance={a} variant={v} size={s} menu={menu}>
                Save
              </SplitButton>
            )),
          )}
          <SplitButton appearance="filled" size={s} menu={menu} isDisabled>
            Save
          </SplitButton>
        </div>
      ))}
    </div>
  ),
};
