import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Tabs, TabList, TabPanel } from './Tabs.tsx';
import contract from './Tabs.contract.json';
import { Tab } from '../tab/Tab.tsx';

const { size, appearance, orientation } = contract.props;

type TabsStoryArgs = ComponentProps<typeof Tabs>;

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const panelText = { color: 'var(--ingrid-color-surface-on-surface-default)', margin: 0 } as const;

/** The sections of an account’s settings page. */
const settings = (props: { disabledLast?: boolean } = {}) => (
  <>
    <TabList aria-label="Account settings">
      <Tab id="profile">Profile</Tab>
      <Tab id="security">Security</Tab>
      <Tab id="notifications">Notifications</Tab>
      <Tab id="billing" isDisabled={props.disabledLast}>
        Billing
      </Tab>
    </TabList>
    <TabPanel id="profile"><p style={panelText}>Your name, photo and contact details.</p></TabPanel>
    <TabPanel id="security"><p style={panelText}>Password, two-step sign-in and active sessions.</p></TabPanel>
    <TabPanel id="notifications"><p style={panelText}>Which emails and alerts you get.</p></TabPanel>
    <TabPanel id="billing"><p style={panelText}>Your plan, invoices and payment method.</p></TabPanel>
  </>
);

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Navigation/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: {
    size: size.default,
    appearance: appearance.default,
    orientation: orientation.default,
    isDisabled: false,
  },
  argTypes: {
    size: {
      name: size.figma,
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\`.`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    appearance: {
      name: appearance.figma,
      control: 'radio',
      options: appearance.values,
      description: `${appearance.description} Prop: \`appearance\`.`,
      table: { type: { summary: union(appearance.values) }, defaultValue: { summary: appearance.default } },
    },
    orientation: {
      name: orientation.figma,
      control: 'radio',
      options: orientation.values,
      description: `${orientation.description} Prop: \`orientation\`.`,
      table: { type: { summary: union(orientation.values) }, defaultValue: { summary: orientation.default } },
    },
    isDisabled: {
      name: 'Disabled',
      control: 'boolean',
      description: 'Disables every tab. Prop: `isDisabled` (or `disabledKeys`, or `isDisabled` on one Tab).',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `${contract.description} Every colour and size comes from the Navigation tokens; the full specification is \`Tabs.contract.json\`.`,
      },
    },
    tokenInspector: { selector: 'div[data-part="container"]' },
    contract,
    contractDocs: { selector: 'div[data-part="container"]', anatomy: {} },
    controls: { include: [size.figma, appearance.figma, orientation.figma, 'Disabled'] },
  },
  render: (args) => <Tabs {...args} defaultSelectedKey="profile">{settings()}</Tabs>,
} satisfies Meta<TabsStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** A divider along the list and a primary line on the selected tab: the default. */
export const Underline: Story = { args: { appearance: 'underline' } };

/** No divider; the selected tab gets a tinted background. */
export const Contained: Story = { args: { appearance: 'contained' } };

/** The tab list beside the panel. */
export const Vertical: Story = { args: { orientation: 'vertical' } };

/** Every Size × Appearance × Orientation, with a disabled tab. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 32 }}>
      {size.values.map((s) => (
        <div key={s} style={{ display: 'flex', gap: 48, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {appearance.values.map((a) =>
            orientation.values.map((o) => (
              <Tabs key={`${a}-${o}`} size={s} appearance={a} orientation={o} defaultSelectedKey="security">
                {settings({ disabledLast: true })}
              </Tabs>
            )),
          )}
        </div>
      ))}
    </div>
  ),
};
