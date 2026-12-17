import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormLabel } from './FormLabel.tsx';
import contract from './FormLabel.contract.json';

const { size, isRequired: required } = contract.props;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Form Label',
  component: FormLabel,
  tags: ['autodocs'],
  args: { children: 'Email address', size: size.default, isRequired: false, isDisabled: false },
  argTypes: {
    children: {
      control: 'text',
      description: 'What to enter, in one or two words. Prop: `children`.',
      table: { type: { summary: 'ReactNode' } },
    },
    size: {
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    isRequired: {
      control: 'boolean',
      description: `${required.description} Prop: \`isRequired\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    isDisabled: {
      control: 'boolean',
      description: 'The disabled colour, when the field it labels is disabled. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Every colour comes from the Inputs tokens; the full specification is \`FormLabel.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[data-part="container"]' },
    contract,
    contractDocs: { selector: '[data-part="container"]', anatomy: { children: 'Label', isRequired: true } },
    controls: { include: ['children', 'size', 'isRequired', 'isDisabled'] },
  },
} satisfies Meta<typeof FormLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** For small fields. */
export const Small: Story = { args: { size: 'small' } };

/** The default, for medium fields. */
export const Medium: Story = { args: { size: 'medium' } };

/** For large fields. */
export const Large: Story = { args: { size: 'large' } };

/** Every size × isRequired, enabled and disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {size.values.map((s) =>
        required.values.map((r) => (
          <div key={`${s}-${r}`} style={{ display: 'flex', gap: 32, alignItems: 'baseline' }}>
            <FormLabel size={s} isRequired={r === 'true'}>Email address</FormLabel>
            <FormLabel size={s} isRequired={r === 'true'} isDisabled>
              Email address
            </FormLabel>
          </div>
        )),
      )}
    </div>
  ),
};
