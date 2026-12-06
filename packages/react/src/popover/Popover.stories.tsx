import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dialog, DialogTrigger, Heading } from 'react-aria-components';
import { textStyles } from '@updown/tokens';
import { Popover, PopoverPanel, type PopoverPanelProps } from './Popover.tsx';
import contract from './Popover.contract.json';
import { Button } from '../button/Button.tsx';
import { Switch } from '../switch/Switch.tsx';

const { size } = contract.props;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const content = (
  <div style={{ display: 'grid', gap: 12, width: 240 }}>
    <Heading slot="title" className={textStyles['Title/Small']} style={{ margin: 0 }}>
      Notifications
    </Heading>
    <Switch defaultSelected>Email</Switch>
    <Switch>Push</Switch>
  </div>
);

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Containers/Popover',
  component: PopoverPanel,
  tags: ['autodocs'],
  args: { size: size.default },
  argTypes: {
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Open it with \`<DialogTrigger>\`: a Button, then \`<Popover>\` with a \`<Dialog>\` inside. The examples on this page draw the surface in place (\`PopoverPanel\`); the Open story opens a real one. The full specification is \`Popover.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[data-part="container"]' },
    contract,
    contractDocs: { selector: '[data-part="container"]', anatomy: {} },
    controls: { include: [size.figma] },
  },
  render: (args: PopoverPanelProps) => <PopoverPanel {...args}>{content}</PopoverPanel>,
} satisfies Meta<typeof PopoverPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** The surface, in place. */
export const Surface: Story = {};

/** The real use: a Button opens it next to itself; Escape or a click outside closes it. */
export const Open: Story = {
  parameters: { tokenInspector: { disable: true } },
  render: (args) => (
    <DialogTrigger>
      <Button appearance="outlined" variant="neutral">Notifications</Button>
      <Popover size={args.size} placement="bottom start">
        <Dialog aria-label="Notifications">{content}</Dialog>
      </Popover>
    </DialogTrigger>
  ),
};

/** Every Size, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24, justifyItems: 'start' }}>
      {size.values.map((s) => (
        <PopoverPanel key={s} size={s}>
          {content}
        </PopoverPanel>
      ))}
    </div>
  ),
};
