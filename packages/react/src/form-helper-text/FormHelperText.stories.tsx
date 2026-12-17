import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { FormHelperText } from './FormHelperText.tsx';
import contract from './FormHelperText.contract.json';

const { isInvalid: invalid } = contract.props;

type FormHelperTextStoryArgs = ComponentProps<typeof FormHelperText>;

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Form Helper Text',
  component: FormHelperText,
  tags: ['autodocs'],
  args: { children: 'At least 8 characters, with a number.', isInvalid: false, isDisabled: false },
  argTypes: {
    children: {
      control: 'text',
      description: 'The hint, or the validation message while invalid. Prop: `children`.',
      table: { type: { summary: 'ReactNode' } },
    },
    isInvalid: {
      control: 'boolean',
      description: `${invalid.description} Prop: \`isInvalid\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isDisabled: {
      control: 'boolean',
      description: 'The disabled colour, when its field is disabled. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Every colour comes from the Inputs tokens; the full specification is \`FormHelperText.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[data-part="container"]' },
    contract,
    contractDocs: { selector: '[data-part="container"]', anatomy: { children: 'Add the part after @, e.g. name@example.com.', isInvalid: true } },
    controls: { include: ['children', 'isInvalid', 'isDisabled'] },
  },
  render: (args) => <FormHelperText {...args} />,
} satisfies Meta<FormHelperTextStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** A hint: what helps before typing. */
export const Hint: Story = { args: { isInvalid: false } };

/** An error message, with its icon: says how to fix the value. */
export const Invalid: Story = { args: { isInvalid: true, children: 'Add the part after @, e.g. name@example.com.' } };

/** Hint and error, enabled and disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {invalid.values.map((v) => (
        <div key={v} style={{ display: 'flex', gap: 32 }}>
          <FormHelperText isInvalid={v === 'true'}>{v === 'true' ? 'Add the part after @.' : 'At least 8 characters.'}</FormHelperText>
          <FormHelperText isInvalid={v === 'true'} isDisabled>
            {v === 'true' ? 'Add the part after @.' : 'At least 8 characters.'}
          </FormHelperText>
        </div>
      ))}
    </div>
  ),
};
