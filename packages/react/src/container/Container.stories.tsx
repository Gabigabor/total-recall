import type { Meta, StoryObj } from '@storybook/react-vite';
import { Container, type ContainerProps } from './Container.tsx';
import contract from './Container.contract.json';
import { DemoBox } from '../_stories/layout-demo.tsx';

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Foundation/Layout/Container',
  component: Container,
  tags: ['autodocs'],
  args: { width: contract.props.width.default },
  argTypes: {
    width: {
      name: contract.props.width.figma,
      control: 'radio',
      options: contract.props.width.values,
      description: `${contract.props.width.description} Prop: \`width\`.`,
      table: { type: { summary: contract.props.width.values.map((v) => `'${v}'`).join(' | ') }, defaultValue: { summary: contract.props.width.default } },
    },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `${contract.description} Resize the preview (or pick a breakpoint in the viewport toolbar) to see the margins change. The full specification is \`Container.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[data-part="container"]' },
    contract,
    contractDocs: { selector: '[data-part="container"]', anatomy: {} },
    controls: { include: [contract.props.width.figma] },
  },
  render: (args: ContainerProps) => (
    <Container {...args}>
      <DemoBox tall>
        {args.width === 'bleed' ? 'Bleed: edge to edge' : args.width === 'full' ? 'Full: the page margins, no max width' : 'Contained: the page margins, at most 80rem (1280px) wide'}
      </DemoBox>
    </Container>
  ),
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** The content column with the page margins of the current breakpoint. */
export const Default: Story = {};

/** The page margins, no max width: for wide tools and dashboards. */
export const Full: Story = { args: { width: 'full' } };

/** Edge to edge: a full-width band (an image, a map) with contained text inside. */
export const Bleed: Story = {
  args: { width: 'bleed' },
  render: (args) => (
    <Container {...args}>
      <div style={{ padding: '48px 0', background: 'color-mix(in srgb, var(--ingrid-color-primary-default) 18%, transparent)' }}>
        <Container>
          <DemoBox>A full-width band; the text inside sits in a contained Container</DemoBox>
        </Container>
      </div>
    </Container>
  ),
};
