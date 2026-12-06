import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid, GridItem, type GridProps } from './Grid.tsx';
import contract from './Grid.contract.json';
import { Container } from '../container/Container.tsx';
import { DemoBox } from '../_stories/layout-demo.tsx';

const { gap } = contract.props;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Foundation/Layout/Grid',
  component: Grid,
  tags: ['autodocs'],
  args: { gap: gap.default },
  argTypes: {
    gap: {
      name: gap.figma,
      control: 'select',
      options: gap.values,
      description: `${gap.description} Prop: \`gap\`.`,
      table: { type: { summary: union(gap.values) }, defaultValue: { summary: gap.default } },
    },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `${contract.description} Resize the preview (or pick a breakpoint in the viewport toolbar) to see the columns change. The full specification is \`Grid.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[data-part="container"]' },
    contract,
    contractDocs: { selector: '[data-part="container"]', anatomy: {} },
    controls: { include: [gap.figma] },
  },
  render: (args: GridProps) => (
    <Container>
      <Grid {...args}>
        {Array.from({ length: 12 }, (_, i) => (
          <GridItem key={i} span={1}>
            <DemoBox>{i + 1}</DemoBox>
          </GridItem>
        ))}
      </Grid>
    </Container>
  ),
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** The columns of the current breakpoint: 4, 8 from sm, 12 from lg. */
export const Columns: Story = {};

/**
 * A typical page: the content takes the full row on phones, two thirds next to a one-third
 * sidebar from lg; the cards go from one to two to four per row.
 */
export const ResponsiveSpans: Story = {
  name: 'Responsive spans',
  render: (args) => (
    <Container>
      <Grid {...args}>
        <GridItem span={{ base: 4, sm: 8, lg: 8 }}>
          <DemoBox tall>Content · span 4 / 8 / 8</DemoBox>
        </GridItem>
        <GridItem span={{ base: 4, sm: 8, lg: 4 }}>
          <DemoBox tall>Sidebar · span 4 / 8 / 4</DemoBox>
        </GridItem>
        {Array.from({ length: 4 }, (_, i) => (
          <GridItem key={i} span={{ base: 4, sm: 4, lg: 3 }}>
            <DemoBox>Card {i + 1} · span 4 / 4 / 3</DemoBox>
          </GridItem>
        ))}
      </Grid>
    </Container>
  ),
};
