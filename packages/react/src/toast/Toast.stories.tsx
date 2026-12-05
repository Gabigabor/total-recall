import type { Meta, StoryObj } from '@storybook/react-vite';
import { ToastPanel, ToastRegion, showToast, type ToastPanelProps } from './Toast.tsx';
import contract from './Toast.contract.json';
import { Button } from '../button/Button.tsx';

const { variant } = contract.props;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const examples: Record<(typeof variant.values)[number], string> = {
  neutral: 'Message archived',
  info: 'Sync starts in a minute',
  success: 'Payment received',
  warning: 'You’re offline; changes are saved on this device',
  error: 'Couldn’t send the message',
};

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Feedback/Toast',
  component: ToastPanel,
  tags: ['autodocs'],
  args: { variant: variant.default, title: examples.neutral, description: '', action: { label: 'Undo' } },
  argTypes: {
    title: { name: 'Title', control: 'text', description: 'What happened, in a few words. Field: `title`.', table: { type: { summary: 'ReactNode' } } },
    description: { name: 'Description', control: 'text', description: 'Optional detail. Field: `description`.', table: { type: { summary: 'ReactNode' } } },
    variant: {
      name: variant.figma,
      control: 'radio',
      options: variant.values,
      description: `${variant.description} Field: \`variant\`.`,
      table: { type: { summary: union(variant.values) }, defaultValue: { summary: variant.default } },
    },
    action: { name: 'Action', control: 'object', description: 'One action, `{ label, onAction }`; the toast then stays until closed. Field: `action`.', table: { type: { summary: '{ label: string; onAction?: () => void }' } } },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Render one \`<ToastRegion />\` in the app and call \`showToast({ title, variant, action })\`. The examples on this page draw a toast in place (\`ToastPanel\`); the Live story shows real ones. Every colour and size comes from the Feedback tokens; the full specification is \`Toast.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"]', anatomy: { description: 'It moved to Archive.' } },
    controls: { include: ['Title', 'Description', variant.figma, 'Action'] },
  },
  render: ({ description, ...args }: ToastPanelProps) => <ToastPanel {...args} description={description || undefined} />,
} satisfies Meta<typeof ToastPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** A plain confirmation with Undo. */
export const Neutral: Story = {};

/** It worked. */
export const Success: Story = { args: { variant: 'success', title: examples.success, action: undefined } };

/** It didn’t work, with a retry. */
export const ErrorToast: Story = { name: 'Error', args: { variant: 'error', title: examples.error, action: { label: 'Retry' } } };

/** The real thing: buttons add toasts to the region at the bottom of the screen. */
export const Live: Story = {
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button onPress={() => showToast({ title: examples.neutral, action: { label: 'Undo' } })}>Archive</Button>
      <Button appearance="outlined" onPress={() => showToast({ variant: 'success', title: examples.success })}>Pay</Button>
      <Button appearance="outlined" variant="destructive" onPress={() => showToast({ variant: 'error', title: examples.error, action: { label: 'Retry' } })}>
        Send (fails)
      </Button>
      <ToastRegion />
    </div>
  ),
};

/** Every Variant, with and without an action, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {variant.values.map((v) => (
        <div key={v} style={{ display: 'grid', gap: 8 }}>
          <ToastPanel variant={v} title={examples[v]} />
          <ToastPanel variant={v} title={examples[v]} description="With a description." action={{ label: 'Undo' }} />
        </div>
      ))}
    </div>
  ),
};
