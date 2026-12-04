import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Button } from './Button.tsx';
import contract from './Button.contract.json';
import { iconSlotArgs } from '../_stories/icon-slots.ts';

const { appearance, variant, size } = contract.props;

// Icon controls from the contract's iconSlots: "Show leading icon" + "Leading icon" (which icon),
// the same for the trailing icon.
const slots = iconSlotArgs(contract);

/** Story-only switches that show or hide the optional icons. */
type ButtonStoryArgs = ComponentProps<typeof Button> & {
  showLeadingIcon?: boolean;
  showTrailingIcon?: boolean;
};

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Buttons/Button',
  component: Button,
  // Docs page: the live example with a "Show code" button, then the property table with controls.
  tags: ['autodocs'],
  // Inverse is shown on its dark background, locked to Light mode like the component itself.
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
    children: 'Button',
    appearance: appearance.default,
    variant: variant.default,
    size: size.default,
    ...(slots.args as Partial<ButtonStoryArgs>),
    isDisabled: false,
  },
  // Controls and the property table are listed in this order. Names are the Figma component
  // property names from the contract, so Storybook, code and Figma use the same words.
  argTypes: {
    children: {
      name: 'Label',
      control: 'text',
      description: 'Button text. Every button needs a label. Prop: `children`.',
      table: { type: { summary: 'ReactNode' } },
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
        component: `${contract.description} Every colour and size comes from the Inputs tokens; the full specification is \`Button.contract.json\`.`,
      },
    },
    // Tokens tab next to Controls: which token is behind each property of the button.
    tokenInspector: { selector: 'button[data-appearance]' },
    // Contract section on the Docs page and the Contract tab next to Controls.
    contract,
    contractDocs: {
      selector: 'button[data-appearance]',
      anatomy: { children: 'Button', ...slots.allOn },
    },
    controls: {
      include: ['Label', appearance.figma, variant.figma, size.figma, ...slots.include, 'Disabled'],
    },
  },
  render: (args) => <Button {...slots.apply(args)} />,
} satisfies Meta<ButtonStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Highest emphasis: the main action in a view. Change Variant in Controls for the other colours. */
export const Filled: Story = { args: { appearance: 'filled' } };

/** Medium emphasis: secondary actions next to a filled button. */
export const Outlined: Story = { args: { appearance: 'outlined' } };

/** Lowest emphasis: tertiary actions and actions inside dense layouts. */
export const Text: Story = { args: { appearance: 'text' } };

/** Every Appearance × Variant × Size, like the Figma component set. Inverse sits on the inverse surface. */
export const AllVariants: Story = {
  // Its own sidebar page, but not on the Docs page.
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
              style={{
                display: 'grid', gap: 8, justifyItems: 'start', padding: 8,
                background: v === 'inverse' ? 'var(--ingrid-color-surface-inverse)' : undefined,
              }}
            >
              {size.values.map((s) => (
                <div key={s} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <Button appearance={a} variant={v} size={s} leadingIcon={contract.iconSlots['leading-icon'].default} trailingIcon={contract.iconSlots['trailing-icon'].default}>
                    Button
                  </Button>
                  <Button appearance={a} variant={v} size={s} isDisabled>
                    Disabled
                  </Button>
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};
