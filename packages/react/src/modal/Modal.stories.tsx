import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modal, ModalPanel, ModalTrigger, type ModalProps } from './Modal.tsx';
import contract from './Modal.contract.json';
import { Button } from '../button/Button.tsx';

const { size, dismissable } = contract.props;

type ModalStoryArgs = ModalProps;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const content = <p>The project and its 24 files will be deleted for everyone. You can’t undo this.</p>;

const footer = (close: () => void) => (
  <>
    <Button appearance="outlined" variant="neutral" onPress={close}>Cancel</Button>
    <Button appearance="filled" variant="destructive" onPress={close}>Delete</Button>
  </>
);

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Containers/Modal',
  component: Modal,
  tags: ['autodocs'],
  args: { title: 'Delete project?', size: size.default, isDismissable: true, children: content, footer },
  argTypes: {
    title: { name: 'Title', control: 'text', description: 'The heading; it also names the dialog. Prop: `title`.', table: { type: { summary: 'ReactNode' } } },
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    isDismissable: {
      name: dismissable.figma,
      control: 'boolean',
      description: `${dismissable.description} Prop: \`isDismissable\` (default true).`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
    },
    children: { table: { disable: true } },
    footer: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Open it from a Button inside \`<ModalTrigger>\`. The examples on this page show the dialog box in place (\`ModalPanel\`); the Open story opens the real overlay. The full specification is \`Modal.contract.json\`.`,
      },
    },
    tokenInspector: { selector: '[role="dialog"][data-part="container"], [role="alertdialog"][data-part="container"]' },
    contract,
    contractDocs: { selector: '[data-part="container"]', anatomy: {}, stackVariants: true },
    controls: { include: ['Title', size.figma, dismissable.figma] },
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
  parameters: { tokenInspector: { disable: true } },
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
