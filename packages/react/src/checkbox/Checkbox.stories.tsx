import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps, ComponentType } from 'react';
import { Checkbox } from './Checkbox.tsx';
import { CheckboxGroupContext } from '../checkbox-group/CheckboxGroup.tsx';
import contract from './Checkbox.contract.json';

const { size, checked, invalid } = contract.props;
const message = contract.components['error-message'].content;
type Checked = (typeof checked.values)[number];

/**
 * Story args: the component props, plus `checked` (the contract's Checked) as one control. errorMessage false draws
 * an error without its message, which the component doesn’t allow: only for the contract's Don’t example.
 */
type CheckboxStoryArgs = Omit<ComponentProps<typeof Checkbox>, 'isInvalid' | 'errorMessage'> & {
  isInvalid?: boolean;
  checked?: Checked;
  invalid?: string;
  errorMessage?: string | false;
};

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Checkbox',
  component: Checkbox as unknown as ComponentType<CheckboxStoryArgs>,
  tags: ['autodocs'],
  args: {
    children: 'Accept the terms',
    size: size.default,
    checked: checked.default,
    isInvalid: false,
    errorMessage: 'Accept the terms to continue.',
    isRequired: false, isDisabled: false,
  },
  argTypes: {
    children: {
      name: 'Label',
      control: 'text',
      description: 'The label, next to the box. Without one, give the checkbox an aria-label. Prop: `children`.',
      table: { type: { summary: 'ReactNode' } },
    },
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    checked: {
      name: checked.figma,
      control: 'radio',
      options: checked.values,
      description: `${checked.description} Props: \`isSelected\` / \`defaultSelected\`, \`isIndeterminate\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: checked.default } },
    },
    errorMessage: {
      name: 'Error message',
      control: 'text',
      description: `${message.description} Prop: \`${message.prop}\`.`,
      table: { type: { summary: 'ReactNode | (validation) => ReactNode' } },
    },
    isInvalid: {
      name: invalid.figma,
      control: 'boolean',
      description: `${invalid.description} Prop: \`isInvalid\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isRequired: {
      name: contract.props.required.figma,
      control: 'boolean',
      description: `${contract.props.required.description} Prop: \`isRequired\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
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
        component: `${contract.description} Every colour and size comes from the Inputs tokens; the full specification is \`Checkbox.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"]', anatomy: { checked: 'checked', children: 'Label' } },
    controls: { include: ['Label', 'Error message', size.figma, checked.figma, invalid.figma, contract.props.required.figma, 'Disabled'] },
  },
  // Checked starts the box in that state; clicking still toggles it. Changing the control remounts it.
  render: ({ checked: value = 'unchecked', invalid: _invalid, isInvalid, errorMessage, ...args }) => {
    const map = checked.args[value] as { isSelected?: boolean; isIndeterminate?: boolean };
    const props = { ...args, defaultSelected: map.isSelected, isIndeterminate: map.isIndeterminate ?? false };
    if (!isInvalid) return <Checkbox key={value} {...props} />;
    const box = <Checkbox key={value} {...props} isInvalid errorMessage={errorMessage || 'Accept the terms to continue.'} />;
    // Only a checkbox that believes a group shows its message leaves it out.
    if (errorMessage === false) return <CheckboxGroupContext.Provider value={{ size: args.size ?? size.default }}>{box}</CheckboxGroupContext.Provider>;
    return box;
  },
} satisfies Meta<CheckboxStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** The default: nothing chosen yet. */
export const Unchecked: Story = { args: { checked: 'unchecked' } };

/** The option is on. */
export const Checked: Story = { args: { checked: 'checked' } };

/** Part of a group is checked; used on a parent checkbox. */
export const Indeterminate: Story = { args: { checked: 'indeterminate', children: 'All notifications' } };

/** An error always comes with a message and its icon, so it doesn’t rely on colour. */
export const Invalid: Story = { args: { isInvalid: true, children: 'I accept the terms' } };

/** Every Size × Checked, valid and invalid, plus disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {invalid.values.map((inv) =>
        size.values.map((s) => (
          <div key={`${inv}-${s}`} style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            {checked.values.map((c) => {
              const map = checked.args[c] as { isSelected?: boolean; isIndeterminate?: boolean };
              return (
                <Checkbox key={c} size={s} isSelected={map.isSelected ?? false} isIndeterminate={map.isIndeterminate ?? false} isInvalid={inv === 'true'} errorMessage="Say how to fix it.">
                  {inv === 'true' ? `${c}, invalid` : c}
                </Checkbox>
              );
            })}
            {checked.values.map((c) => {
              const map = checked.args[c] as { isSelected?: boolean; isIndeterminate?: boolean };
              return (
                <Checkbox key={`d-${c}`} size={s} isSelected={map.isSelected ?? false} isIndeterminate={map.isIndeterminate ?? false} isDisabled>
                  Disabled
                </Checkbox>
              );
            })}
          </div>
        )),
      )}
    </div>
  ),
};
