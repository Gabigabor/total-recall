import type { Meta, StoryObj } from '@storybook/react-vite';
import { Container } from './Container.tsx';
import contract from './Container.contract.json';
import { DemoBox } from '../_stories/layout-demo.tsx';

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Layout/Container',
  component: Container,
  tags: ['autodocs'],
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
    controls: { include: [] },
  },
  render: () => (
    <Container>
      <DemoBox tall>Page content: the page margin on each side, at most 80rem (1280px) wide</DemoBox>
    </Container>
  ),
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** The content column with the page margins of the current breakpoint. */
export const Default: Story = {};
