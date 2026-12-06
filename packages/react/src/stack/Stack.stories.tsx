import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack, type StackProps } from './Stack.tsx';
import contract from './Stack.contract.json';
import { DemoBox } from '../_stories/layout-demo.tsx';

const { direction, gap } = contract.props;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Foundation/Layout/Stack',
  component: Stack,
  tags: ['autodocs'],
  args: { direction: direction.default, gap: gap.default, wrap: false },
  argTypes: {
    direction: {
      name: direction.figma,
      control: 'radio',
      options: direction.values,
      description: `${direction.description} Prop: \`direction\`.`,
      table: { type: { summary: union(direction.values) }, defaultValue: { summary: direction.default } },
    },
    gap: {
      name: gap.figma,
      control: 'select',
      options: gap.values,
      description: `${gap.description} Prop: \`gap\`.`,
      table: { type: { summary: union(gap.values) }, defaultValue: { summary: gap.default } },
    },
    align: {
      name: 'Align',
      control: 'select',
      options: [undefined, 'start', 'center', 'end', 'stretch', 'baseline'],
      description: 'Alignment across the stack. Prop: `align`.',
      table: { type: { summary: "'start' | 'center' | 'end' | 'stretch' | 'baseline'" } },
    },
    justify: {
      name: 'Justify',
      control: 'select',
      options: [undefined, 'start', 'center', 'end', 'between'],
      description: 'Distribution along the stack. Prop: `justify`.',
      table: { type: { summary: "'start' | 'center' | 'end' | 'between'" } },
    },
    wrap: {
      name: 'Wrap',
      control: 'boolean',
      description: 'Horizontal items wrap onto more lines. Prop: `wrap`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} The full specification is \`Stack.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[data-part="container"]' },
    contract,
    contractDocs: { selector: '[data-part="container"]', anatomy: {}, stackVariants: true },
    controls: { include: [direction.figma, gap.figma, 'Align', 'Justify', 'Wrap'] },
  },
  render: (args: StackProps) => (
    <div style={{ maxWidth: 480 }}>
      <Stack {...args}>
        <DemoBox>One</DemoBox>
        <DemoBox>Two</DemoBox>
        <DemoBox>Three</DemoBox>
      </Stack>
    </div>
  ),
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** One under the other. */
export const Vertical: Story = {};

/** Side by side. */
export const Horizontal: Story = { args: { direction: 'horizontal' } };
