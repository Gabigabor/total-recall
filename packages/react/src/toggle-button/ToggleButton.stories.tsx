import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { ToggleButton } from './ToggleButton.tsx';
import contract from './ToggleButton.contract.json';
import { iconSlotArgs } from '../_stories/icon-slots.ts';

const { size, selected } = contract.props;

// "Show icon" + "Icon" (which icon) from the contract's iconSlots.
const slots = iconSlotArgs(contract);

/** Story-only: Selected starts the button on (defaultSelected), and the icon switch. */
type ToggleButtonStoryArgs = ComponentProps<typeof ToggleButton> & { showIcon?: boolean };

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Buttons/Toggle Button',
  component: ToggleButton,
  tags: ['autodocs'],
  args: {
    children: 'Bold',
    size: size.default,
    isSelected: false,
    ...(slots.args as Partial<ToggleButtonStoryArgs>),
    isDisabled: false,
  },
  argTypes: {
    children: {
      name: 'Label',
      control: 'text',
      description: 'The label. Leave it empty for an icon-only toggle, and give it an aria-label. Prop: `children`.',
      table: { type: { summary: 'ReactNode' } },
    },
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    isSelected: {
      name: selected.figma,
      control: 'boolean',
      description: `${selected.description} Props: \`isSelected\` / \`defaultSelected\`, \`onChange\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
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
        component: `${contract.description} Every colour and size comes from the Inputs tokens; the full specification is \`ToggleButton.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'button[data-part]' },
    contract,
    contractDocs: { selector: 'button[data-part]', anatomy: { isSelected: true, ...slots.allOn } },
    controls: { include: ['Label', size.figma, selected.figma, ...slots.include, 'Disabled'] },
  },
  // Selected starts the toggle on; pressing still toggles it. Changing the control remounts it.
  render: (args) => {
    const { isSelected, ...props } = slots.apply(args);
    return <ToggleButton key={String(isSelected)} {...props} defaultSelected={isSelected} aria-label={props['aria-label'] ?? (props.children ? undefined : 'Toggle')} />;
  },
} satisfies Meta<ToggleButtonStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Off: an outlined neutral button. */
export const Off: Story = { args: { isSelected: false } };

/** On: the selected background, border and label. */
export const On: Story = { args: { isSelected: true } };

/** Only an icon; the aria-label says what it turns on. */
export const IconOnly: Story = {
  name: 'Icon only',
  args: { children: '', showIcon: true, icon: 'filter', 'aria-label': 'Show filters' },
};

/** Every Size × Selected, with and without a label, plus disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          {selected.values.map((sel) => (
            <ToggleButton key={sel} size={s} isSelected={sel === 'true'} icon="edit">
              {sel === 'true' ? 'On' : 'Off'}
            </ToggleButton>
          ))}
          {selected.values.map((sel) => (
            <ToggleButton key={`i-${sel}`} size={s} isSelected={sel === 'true'} icon="filter" aria-label="Filters" />
          ))}
          {selected.values.map((sel) => (
            <ToggleButton key={`d-${sel}`} size={s} isSelected={sel === 'true'} isDisabled>
              Disabled
            </ToggleButton>
          ))}
        </div>
      ))}
    </div>
  ),
};
