import type { Meta, StoryObj } from '@storybook/react-vite';
import { ControlLabel } from './ControlLabel.tsx';
import contract from './ControlLabel.contract.json';

const { size } = contract.props;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Inputs/Control Label',
  component: ControlLabel,
  tags: ['autodocs'],
  args: { children: 'Remember me', size: size.default, isRequired: false, isDisabled: false },
  argTypes: {
    children: {
      name: 'Label',
      control: 'text',
      description: 'The option or setting, in a few words. Prop: `children`.',
      table: { type: { summary: 'ReactNode' } },
    },
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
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
      description: 'The disabled colour, when the control it names is disabled. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Every colour comes from the Inputs tokens; the full specification is \`ControlLabel.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[data-part="container"]' },
    contract,
    contractDocs: { selector: '[data-part="container"]', anatomy: { children: 'Label', isRequired: true } },
    controls: { include: ['Label', size.figma, contract.props.required.figma, 'Disabled'] },
  },
} satisfies Meta<typeof ControlLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** For small controls. */
export const Small: Story = { args: { size: 'small' } };

/** The default, for medium controls. */
export const Medium: Story = { args: { size: 'medium' } };

/** For large controls. */
export const Large: Story = { args: { size: 'large' } };

/** Every Size, enabled and disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 32, alignItems: 'baseline' }}>
          <ControlLabel size={s}>Remember me</ControlLabel>
          <ControlLabel size={s} isDisabled>
            Remember me
          </ControlLabel>
        </div>
      ))}
    </div>
  ),
};
