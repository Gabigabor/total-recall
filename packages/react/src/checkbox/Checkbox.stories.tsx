import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Checkbox } from './Checkbox.tsx';
import { CheckboxGroup } from '../checkbox-group/CheckboxGroup.tsx';
import contract from './Checkbox.contract.json';

const { size, checked, invalid } = contract.props;
type Checked = (typeof checked.values)[number];

/**
 * Story args: the component props, plus `checked` (the contract's Checked) as one control, and the message of the
 * Checkbox Group an invalid checkbox is shown in (false: no group, only for the contract's Don’t example).
 */
type CheckboxStoryArgs = ComponentProps<typeof Checkbox> & { checked?: Checked; invalid?: string; errorMessage?: string | false };

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: {
    children: 'Accept the terms',
    size: size.default,
    checked: checked.default,
    isInvalid: false,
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
    tokenInspector: { selector: 'label[data-part="container"]' },
    contract,
    contractDocs: { selector: 'label[data-part="container"]', anatomy: { checked: 'checked', children: 'Label' } },
    controls: { include: ['Label', size.figma, checked.figma, invalid.figma, contract.props.required.figma, 'Disabled'] },
  },
  // Checked starts the box in that state; clicking still toggles it. Changing the control remounts it.
  // An invalid checkbox is drawn as it must be used: in a Checkbox Group, with the error message and its icon.
  render: ({ checked: value = 'unchecked', invalid: _invalid, errorMessage = 'Accept the terms to continue.', ...args }) => {
    const map = checked.args[value] as { isSelected?: boolean; isIndeterminate?: boolean };
    if (args.isInvalid && errorMessage !== false) {
      const { isInvalid: _isInvalid, ...rest } = args;
      return (
        <CheckboxGroup key={`${value}-invalid`} aria-label="Terms" size={args.size} isInvalid errorMessage={errorMessage} defaultValue={map.isSelected ? ['option'] : []}>
          <Checkbox {...rest} value="option" isIndeterminate={map.isIndeterminate ?? false} />
        </CheckboxGroup>
      );
    }
    return <Checkbox key={value} {...args} defaultSelected={map.isSelected} isIndeterminate={map.isIndeterminate ?? false} />;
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

/** An error: in a Checkbox Group, which adds the message and its icon, so it doesn’t rely on colour. */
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
                <Checkbox key={c} size={s} isSelected={map.isSelected ?? false} isIndeterminate={map.isIndeterminate ?? false} isInvalid={inv === 'true'}>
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
