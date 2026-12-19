import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { SideSheet, SideSheetTrigger, type SideSheetProps } from './SideSheet.tsx';
import contract from './SideSheet.contract.json';
import { Button } from '../button/Button.tsx';
import { TextField } from '../text-field/TextField.tsx';

const { size, side, isModal: modal } = contract.props;

type SideSheetStoryArgs = SideSheetProps;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const content = (
  <div style={{ display: 'grid', gap: 16 }}>
    <p style={{ margin: 0 }}>Change the details of this customer. Changes are saved when you press Save.</p>
    <TextField label="Name" defaultValue="Anna Kovács" />
    <TextField label="Email" defaultValue="anna@example.com" />
  </div>
);

const footer = (close: () => void) => (
  <>
    <Button appearance="filled" variant="primary" onPress={close}>Save</Button>
    <Button appearance="outlined" variant="neutral" onPress={close}>Cancel</Button>
  </>
);

/** A box the non-modal sheet can sit in: transform makes it the containing block of position: fixed. */
const Frame = ({ children }: { children: ReactNode }) => (
  <div style={{ position: 'relative', height: 420, transform: 'translateZ(0)', overflow: 'hidden', border: '1px dashed color-mix(in srgb, currentColor 25%, transparent)' }}>
    {children}
  </div>
);

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Containers/Side Sheet',
  component: SideSheet,
  tags: ['autodocs'],
  args: { title: 'Edit customer', size: size.default, side: 'end', isModal: false, children: content, footer },
  argTypes: {
    title: { control: 'text', description: 'The heading; it also names the dialog. Prop: `title`.', table: { type: { summary: 'ReactNode' } } },
    size: {
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    side: {
      control: 'radio',
      options: side.values,
      description: `${side.description} Prop: \`side\`.`,
      table: { type: { summary: union(side.values) }, defaultValue: { summary: side.default } },
    },
    isModal: {
      control: 'boolean',
      description: `${modal.description} Prop: \`isModal\` (default true). Here it previews the backdrop in the box; the Modal story opens the real overlay.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'true' } },
    },
    children: { table: { disable: true } },
    footer: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Open it from a Button inside \`<SideSheetTrigger>\`. The examples on this page show the sheet in a box (Modal adds the backdrop to the box); the Modal story opens the real overlay. The full specification is \`SideSheet.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'section[data-part="container"], [role="dialog"][data-part="container"]' },
    contract,
    contractDocs: { selector: '[role="dialog"][data-part="container"]', anatomy: {} },
    controls: { include: ['title', 'size', 'side', 'isModal'] },
  },
  // Shown open in a box, so it can be inspected in place. A real modal sheet would cover the whole
  // Docs page (and couldn't be closed there), so Modal is previewed: the sheet stays in the box
  // and the box gets the backdrop (the Containers scrim tokens). The Modal story opens the real one.
  render: ({ isModal, ...args }) => (
    <Frame>
      {isModal && (
        <div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, background: 'var(--tr-container-scrim)', opacity: 'var(--tr-container-opacity-scrim)' }}
        />
      )}
      <SideSheet {...args} isModal={false} isOpen />
    </Frame>
  ),
} satisfies Meta<SideSheetStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** Non-modal, from the end edge. */
export const NonModal: Story = { name: 'Non-modal' };

/** From the start edge. */
export const Start: Story = { args: { side: 'start' } };

/** The usual modal use: a Button opens it over the page, with the backdrop. */
export const Modal: Story = {
  parameters: { tokenInspector: { disable: true } },
  args: { isModal: true },
  render: (args) => (
    <SideSheetTrigger>
      <Button appearance="outlined" variant="neutral">Edit customer</Button>
      <SideSheet {...args} />
    </SideSheetTrigger>
  ),
};

/** Every Size, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: {
    tokenInspector: { disable: true },
    // Several sheets side by side repeat their header and footer landmarks, which never happens
    // in use (one sheet is open at a time); only these landmark rules are off, the rest still run.
    a11y: { options: { rules: { 'landmark-no-duplicate-banner': { enabled: false }, 'landmark-no-duplicate-contentinfo': { enabled: false }, 'landmark-unique': { enabled: false } } } },
  },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {size.values.map((s) => (
        <Frame key={s}>
          <SideSheet size={s} isModal={false} isOpen title={`${s} sheet`} footer={footer}>
            {content}
          </SideSheet>
        </Frame>
      ))}
    </div>
  ),
};
