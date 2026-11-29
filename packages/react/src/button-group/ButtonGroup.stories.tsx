import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { ButtonGroup } from './ButtonGroup.tsx';
import contract from './ButtonGroup.contract.json';
import { Button } from '../button/Button.tsx';
import { IconButton } from '../icon-button/IconButton.tsx';

const { size, appearance, variant, attached, orientation } = contract.props;

type ButtonGroupStoryArgs = ComponentProps<typeof ButtonGroup>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

/** Calendar navigation: three buttons that act on the same view. */
const buttons = (
  <>
    <Button leadingIcon="chevron-left">Previous</Button>
    <Button>Today</Button>
    <Button trailingIcon="chevron-right">Next</Button>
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
  title: 'Buttons/Button Group',
  component: ButtonGroup,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Calendar navigation',
    size: size.default,
    appearance: appearance.default,
    variant: variant.default,
    isAttached: false,
    orientation: 'horizontal',
  },
  argTypes: {
    size: radio('size', size),
    appearance: radio('appearance', appearance),
    variant: radio('variant', variant),
    isAttached: {
      name: attached.figma,
      control: 'boolean',
      description: `${attached.description} Prop: \`isAttached\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    orientation: radio('orientation', orientation),
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} The full specification is \`ButtonGroup.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"][role="group"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"][role="group"]', anatomy: {} },
    controls: { include: [size.figma, appearance.figma, variant.figma, attached.figma, orientation.figma] },
  },
  render: (args) => <ButtonGroup {...args}>{buttons}</ButtonGroup>,
} satisfies Meta<ButtonGroupStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Spaced by the group gap: the default. */
export const Spaced: Story = {};

/** Joined into one bar. */
export const Attached: Story = { args: { isAttached: true } };

/** Icon Buttons work too. */
export const IconButtons: Story = {
  name: 'Icon buttons',
  args: { isAttached: true, 'aria-label': 'Edit' },
  render: (args) => (
    <ButtonGroup {...args}>
      <IconButton icon="edit" aria-label="Edit" />
      <IconButton icon="copy" aria-label="Duplicate" />
      <IconButton icon="delete" aria-label="Delete" />
    </ButtonGroup>
  ),
};

/** Every Appearance × Attached, in each Size. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          {appearance.values.map((a) =>
            attached.values.map((at) => (
              <ButtonGroup key={`${a}-${at}`} aria-label="Calendar navigation" size={s} appearance={a} isAttached={at === 'true'}>
                {buttons}
              </ButtonGroup>
            )),
          )}
          <ButtonGroup aria-label="Calendar navigation" size={s} isAttached orientation="vertical">
            {buttons}
          </ButtonGroup>
        </div>
      ))}
    </div>
  ),
};
