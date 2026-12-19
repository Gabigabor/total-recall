import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modal, ModalPanel, ModalTrigger, type ModalProps } from './Modal.tsx';
import contract from './Modal.contract.json';
import { Button } from '../button/Button.tsx';

const { size, isDismissable: dismissable } = contract.props;
const { title, content: contentPart, footer: footerPart } = contract.parts;
const [role, closeLabel] = contract.valueProps;

type ModalStoryArgs = ModalProps;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const content = <p>The project and its 24 files will be deleted for everyone. You can’t undo this.</p>;

// The sample actions, as the contract's `components.action.each` gives them to Figma. The anatomy marks
// them as the action part; a Modal can't mark the Buttons it is given.
const footer = (close: () => void, part?: 'action') => (
  <>
    <Button appearance="outlined" variant="neutral" onPress={close} data-part={part}>Cancel</Button>
    <Button appearance="filled" variant="destructive" onPress={close} data-part={part}>Delete</Button>
  </>
);

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Containers/Modal',
  component: Modal,
  tags: ['autodocs'],
  args: { title: 'Delete project?', size: size.default, isDismissable: true, role: 'dialog', closeLabel: 'Close', children: content, footer },
  argTypes: {
    title: {
      control: 'text',
      description: `${title.content.description} Prop: \`${title.content.prop}\`.`,
      table: { type: { summary: 'ReactNode' } },
    },
    children: {
      control: false,
      description: `${contentPart.content.description} Prop: \`${contentPart.content.prop}\`.`,
      table: { type: { summary: 'ReactNode' } },
    },
    footer: {
      control: false,
      description: `${footerPart.content.description} Prop: \`${footerPart.content.prop}\`.`,
      table: { type: { summary: 'ReactNode | ((close: () => void) => ReactNode)' } },
    },
    size: {
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    isDismissable: {
      control: 'boolean',
      description: `${dismissable.description} Prop: \`isDismissable\`.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: dismissable.default } },
    },
    role: {
      control: 'radio',
      options: ['dialog', 'alertdialog'],
      description: `${role.description} Prop: \`${role.prop}\`.`,
      table: { type: { summary: "'dialog' | 'alertdialog'" }, defaultValue: { summary: role.default } },
    },
    closeLabel: {
      control: 'text',
      description: `${closeLabel.description} Prop: \`${closeLabel.prop}\`.`,
      table: { type: { summary: 'string' }, defaultValue: { summary: closeLabel.default } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Open it from a Button inside \`<ModalTrigger>\`. The examples on this page show the dialog box in place (\`ModalPanel\`); the Open story opens the real overlay. The full specification is \`Modal.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[role="dialog"][data-part="container"], [role="alertdialog"][data-part="container"]' },
    contract,
    contractDocs: { selector: '[data-part="container"]', anatomy: { footer: (close: () => void) => footer(close, 'action') }, stackVariants: true },
    controls: { include: ['title', 'children', 'footer', 'size', 'isDismissable', 'role', 'closeLabel'] },
  },
  // Shown in place, without the overlay, so it can be inspected on the page.
  render: (args) => <ModalPanel {...args} />,
} satisfies Meta<ModalStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** The close button, Escape and the backdrop close it. */
export const Dismissable: Story = {};

/** A decision that needs an answer: no close button; only the footer actions close it. */
export const NotDismissable: Story = { name: 'Not dismissable', args: { isDismissable: false, role: 'alertdialog' } };

/** The real use: a Button opens it over the page, with the backdrop. */
export const Open: Story = {
  parameters: { tokenInspector: { disable: true } },
  render: (args) => (
    <ModalTrigger>
      <Button appearance="filled" variant="destructive">Delete project</Button>
      <Modal {...args} />
    </ModalTrigger>
  ),
};

/** Every Size × Dismissable, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: {
    tokenInspector: { disable: true },
    // Several modals side by side repeat their header and footer landmarks, which never happens
    // in use (one modal is open at a time); only these landmark rules are off, the rest still run.
    a11y: { options: { rules: { 'landmark-no-duplicate-banner': { enabled: false }, 'landmark-no-duplicate-contentinfo': { enabled: false }, 'landmark-unique': { enabled: false } } } },
  },
  render: () => (
    <div style={{ display: 'grid', gap: 24, justifyItems: 'start' }}>
      {size.values.map((s) =>
        dismissable.values.map((d) => (
          <ModalPanel key={`${s}-${d}`} size={s} isDismissable={d === 'true'} title={`${s} modal`} footer={footer}>
            {content}
          </ModalPanel>
        )),
      )}
    </div>
  ),
};
