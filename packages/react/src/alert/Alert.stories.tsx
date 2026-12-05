import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert } from './Alert.tsx';
import contract from './Alert.contract.json';

const { variant, dismissable } = contract.props;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const examples: Record<(typeof variant.values)[number], { heading: string; text: string }> = {
  neutral: { heading: 'Scheduled maintenance', text: 'The service will be unavailable on Sunday from 2:00 to 4:00.' },
  info: { heading: 'A new version is available', text: 'Reload the page to get the latest features.' },
  success: { heading: 'Changes saved', text: 'Your profile is up to date.' },
  warning: { heading: 'Your trial ends in 3 days', text: 'Add a payment method to keep your projects.' },
  error: { heading: 'Payment failed', text: 'Your card was declined. Try another card or contact your bank.' },
};

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Feedback/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: {
    variant: variant.default,
    title: examples.info.heading,
    children: examples.info.text,
    isDismissable: false,
  },
  argTypes: {
    title: { name: 'Title', control: 'text', description: 'What happened, in a few words. Prop: `title`.', table: { type: { summary: 'ReactNode' } } },
    children: { name: 'Description', control: 'text', description: 'More detail, and what to do next. Prop: `children`.', table: { type: { summary: 'ReactNode' } } },
    variant: {
      name: variant.figma,
      control: 'radio',
      options: variant.values,
      description: `${variant.description} Prop: \`variant\`.`,
      table: { type: { summary: union(variant.values) }, defaultValue: { summary: variant.default } },
    },
    isDismissable: {
      name: dismissable.figma,
      control: 'boolean',
      description: `${dismissable.description} Prop: \`isDismissable\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    action: { name: 'Action', control: 'object', description: 'One action, `{ label, onAction }`, drawn as a text Button. Prop: `action`.', table: { type: { summary: '{ label: string; onAction?: () => void }' } } },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Every colour and size comes from the Feedback tokens; the full specification is \`Alert.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: {
      selector: 'div[data-part="container"]',
      anatomy: { isDismissable: true, action: { label: 'Reload' } },
      stackVariants: true,
    },
    controls: { include: ['Title', 'Description', variant.figma, dismissable.figma, 'Action'] },
  },
  render: (args) => (
    <div style={{ maxWidth: 560 }}>
      <Alert {...args} />
    </div>
  ),
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Information. */
export const Info: Story = {};

/** It worked. */
export const Success: Story = { args: { variant: 'success', title: examples.success.heading, children: examples.success.text } };

/** Check before going on. */
export const Warning: Story = { args: { variant: 'warning', title: examples.warning.heading, children: examples.warning.text } };

/** It didn’t work: say how to fix it. With an action and a close button. */
export const ErrorAlert: Story = {
  name: 'Error',
  args: {
    variant: 'error',
    title: examples.error.heading,
    children: examples.error.text,
    isDismissable: true,
    action: { label: 'Try again' },
  },
};

/** Every Variant × Dismissable, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 16, maxWidth: 560 }}>
      {variant.values.map((v) =>
        dismissable.values.map((d) => (
          <Alert key={`${v}-${d}`} variant={v} title={examples[v].heading} isDismissable={d === 'true'}>
            {examples[v].text}
          </Alert>
        )),
      )}
    </div>
  ),
};
