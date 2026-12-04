import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps, ComponentType } from 'react';
import { IconButton } from './IconButton.tsx';
import contract from './IconButton.contract.json';
import { iconSlotArgs } from '../_stories/icon-slots.ts';

const { appearance, variant, size } = contract.props;

// The "Icon" control (which icon) from the contract's iconSlots.
const slots = iconSlotArgs(contract);
const defaultIcon = contract.iconSlots.icon.default;

/** Rule examples and other stories may leave the icon out; the default icon is used then. */
type IconButtonStoryArgs = Omit<ComponentProps<typeof IconButton>, 'icon'> & { icon?: ComponentProps<typeof IconButton>['icon'] };

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Buttons/Icon Button',
  // The stories supply the icon, so it is optional in their args.
  component: IconButton as ComponentType<IconButtonStoryArgs>,
  tags: ['autodocs'],
  decorators: [
    (Story, { args }) =>
      args.variant === 'inverse' ? (
        <div data-theme="light" style={{ display: 'inline-block', padding: 16, background: 'var(--ingrid-color-surface-inverse)' }}>
          <Story />
        </div>
      ) : (
        <Story />
      ),
  ],
  args: {
    'aria-label': 'Add',
    ...(slots.args as Partial<IconButtonStoryArgs>),
    appearance: appearance.default,
    variant: variant.default,
    size: size.default,
    isDisabled: false,
  },
  argTypes: {
    'aria-label': {
      name: 'Label',
      control: 'text',
      description: 'The action in words, read by screen readers. Required: the button shows no text. Prop: `aria-label`.',
      table: { type: { summary: 'string' } },
    },
    appearance: {
      name: appearance.figma,
      control: 'radio',
      options: appearance.values,
      description: `${appearance.description} Prop: \`appearance\`.`,
      table: { type: { summary: union(appearance.values) }, defaultValue: { summary: appearance.default } },
    },
    variant: {
      name: variant.figma,
      control: 'radio',
      options: variant.values,
      description: `${variant.description} Prop: \`variant\`.`,
      table: { type: { summary: union(variant.values) }, defaultValue: { summary: variant.default } },
    },
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    ...slots.argTypes,
    isDisabled: {
      name: 'Disabled',
      control: 'boolean',
      description: 'Uses the shared 25% disabled colours and ignores presses. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Every colour and size comes from the Inputs tokens; the full specification is \`IconButton.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'button[data-appearance]' },
    contract,
    contractDocs: { selector: 'button[data-appearance]', anatomy: {} },
    controls: { include: ['Label', appearance.figma, variant.figma, size.figma, ...slots.include, 'Disabled'] },
  },
  render: ({ icon, ...args }) => <IconButton {...args} icon={icon ?? defaultIcon} />,
} satisfies Meta<IconButtonStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Highest emphasis. Change Variant in Controls for the other colours. */
export const Filled: Story = { args: { appearance: 'filled' } };

/** Medium emphasis: next to outlined buttons. */
export const Outlined: Story = { args: { appearance: 'outlined' } };

/** Lowest emphasis: toolbars and dense layouts. */
export const Text: Story = { args: { appearance: 'text' } };

/** Every Appearance × Variant × Size, like the Figma component set. Inverse sits on the inverse surface. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {appearance.values.map((a) => (
        <div key={a} style={{ display: 'grid', gap: 8 }}>
          {variant.values.map((v) => (
            <div
              key={v}
              data-theme={v === 'inverse' ? 'light' : undefined}
              style={{ display: 'grid', gap: 8, justifyItems: 'start', padding: 8, background: v === 'inverse' ? 'var(--ingrid-color-surface-inverse)' : undefined }}
            >
              {size.values.map((s) => (
                <div key={s} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <IconButton aria-label="Add" icon={defaultIcon} appearance={a} variant={v} size={s} />
                  <IconButton aria-label="Add" icon={defaultIcon} appearance={a} variant={v} size={s} isDisabled />
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};
