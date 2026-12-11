import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dialog, DialogTrigger, Heading } from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import { POPOVER_PLACEMENTS, Popover, PopoverPanel, type PopoverPanelProps, type PopoverPlacement } from './Popover.tsx';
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

/** Story-only: the positioning props of the real Popover. */
type OpenArgs = PopoverPanelProps & { placement?: PopoverPlacement; offset?: number; crossOffset?: number; shouldFlip?: boolean };

/**
 * The real use: a Button opens it next to itself; Escape or a click outside closes it. Placement
 * says where it opens relative to the Button; it flips to the other side when there isn’t room.
 */
export const Open: StoryObj<OpenArgs> = {
  args: { placement: 'bottom start', offset: 4, crossOffset: 0, shouldFlip: true },
  argTypes: {
    placement: {
      name: 'Placement',
      control: 'select',
      options: POPOVER_PLACEMENTS,
      description: 'Where it opens relative to its trigger: the side, then the alignment along it (centred when left out). start and end follow the reading direction. Prop: `placement` (default `bottom`).',
      table: { type: { summary: 'PopoverPlacement' }, defaultValue: { summary: 'bottom' } },
    },
    offset: {
      name: 'Offset',
      control: { type: 'number', min: 0, max: 48, step: 2 },
      description: 'Gap between the trigger and the popover, in px. Prop: `offset` (default 4).',
      table: { type: { summary: 'number' }, defaultValue: { summary: '4' } },
    },
    crossOffset: {
      name: 'Cross offset',
      control: { type: 'number', min: -48, max: 48, step: 2 },
      description: 'Shift along the trigger’s edge, in px. Prop: `crossOffset` (default 0).',
      table: { type: { summary: 'number' }, defaultValue: { summary: '0' } },
    },
    shouldFlip: {
      name: 'Flip',
      control: 'boolean',
      description: 'Opens on the other side when there isn’t room on this one. Prop: `shouldFlip` (default true).',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
    },
  },
  parameters: { tokenInspector: { disable: true }, controls: { include: [size.figma, 'Placement', 'Offset', 'Cross offset', 'Flip'] } },
  render: ({ size: s, placement, offset, crossOffset, shouldFlip }) => (
    // Room around the trigger, so every placement has space to open.
    <div style={{ display: 'grid', placeItems: 'center', minHeight: 360 }}>
      <DialogTrigger>
        <Button appearance="outlined" variant="neutral">Notifications</Button>
        <Popover size={s} placement={placement} offset={offset} crossOffset={crossOffset} shouldFlip={shouldFlip}>
          <Dialog aria-label="Notifications">{content}</Dialog>
        </Popover>
      </DialogTrigger>
    </div>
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
