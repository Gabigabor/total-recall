import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentProps } from 'react';
import { Tab } from './Tab.tsx';
import contract from './Tab.contract.json';
import { Tabs, TabList, TabPanel } from '../tabs/Tabs.tsx';
import { iconSlotArgs } from '../_stories/icon-slots.ts';

const { size, appearance, isSelected: selected } = contract.props;

// "Show icon" + "Icon" (which icon) from the contract's iconSlots.
const slots = iconSlotArgs(contract);

/** Story-only: Size and Appearance are set on Tabs in code; Selected selects this tab. */
type TabStoryArgs = ComponentProps<typeof Tab> & {
  size?: (typeof size.values)[number];
  appearance?: (typeof appearance.values)[number];
  isSelected?: boolean;
  showIcon?: boolean;
};

const union = (values: readonly string[]) => values.map((v) => `'${v}'`).join(' | ');

const meta = {
  // Storybook needs a string literal here; pnpm contracts checks it equals contract.storybook.title.
  title: 'Navigation/Tab',
  component: Tab,
  tags: ['autodocs'],
  args: {
    children: 'Overview',
    size: size.default,
    appearance: appearance.default,
    isSelected: true,
    ...(slots.args as Partial<TabStoryArgs>),
    isDisabled: false,
  },
  argTypes: {
    children: { control: 'text', description: 'The label. Prop: `children`.', table: { type: { summary: 'ReactNode' } } },
    size: {
      control: 'radio',
      options: size.values,
      description: `${size.description} Prop: \`size\` (on Tabs).`,
      table: { type: { summary: union(size.values) }, defaultValue: { summary: size.default } },
    },
    appearance: {
      control: 'radio',
      options: appearance.values,
      description: `${appearance.description} Prop: \`appearance\` (on Tabs).`,
      table: { type: { summary: union(appearance.values) }, defaultValue: { summary: appearance.default } },
    },
    isSelected: {
      control: 'boolean',
      description: `${selected.description} Props: \`selectedKey\` / \`defaultSelectedKey\` on Tabs.`,
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    ...slots.argTypes,
    isDisabled: {
      control: 'boolean',
      description: 'Uses the shared disabled colours; the tab can’t be selected. Prop: `isDisabled`.',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  parameters: {
    docs: { description: { component: `${contract.description} The full specification is \`Tab.contract.json\`.` } },
    tokenInspector: { selector: '[data-part="item"]' },
    contract,
    contractDocs: { selector: '[data-part="item"]', anatomy: { isSelected: true, ...slots.allOn } },
    controls: { include: ['children', 'size', 'appearance', 'isSelected', ...slots.include, 'isDisabled'] },
  },
  // A Tab lives in a TabList inside Tabs. Selected selects it; otherwise a neighbour is selected.
  // Each Tab has its (empty) TabPanel, as in real use: the selected tab's aria-controls points to it.
  render: (args) => {
    const { size: s, appearance: a, isSelected, ...props } = slots.apply(args) as TabStoryArgs;
    return (
      <Tabs size={s} appearance={a} selectedKey={isSelected ? 'tab' : 'other'}>
        <TabList aria-label="Example">
          <Tab {...props} id="tab" />
          {!isSelected && <Tab id="other">Other</Tab>}
        </TabList>
        <TabPanel id="tab" />
        {!isSelected && <TabPanel id="other" />}
      </Tabs>
    );
  },
} satisfies Meta<TabStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Shown at the top of the Docs page; hidden from the sidebar, because the Docs page replaces it. */
export const Playground: Story = { tags: ['!dev'] };

/** The selected tab: default content colour and the indicator line. */
export const Selected: Story = { args: { isSelected: true } };

/** A tab that isn’t selected: the subtle content colour. */
export const NotSelected: Story = { name: 'Not selected', args: { isSelected: false } };

/** With an icon before the label. */
export const WithIcon: Story = { name: 'With icon', args: { showIcon: true, icon: 'settings' } };

/** Every Size × Appearance × Selected, plus disabled, like the Figma component set. */
export const AllVariants: Story = {
  tags: ['!autodocs'],
  parameters: { tokenInspector: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {size.values.map((s) =>
        appearance.values.map((a) => (
          <Tabs key={`${s}-${a}`} size={s} appearance={a} defaultSelectedKey="selected">
            <TabList aria-label={`${s} ${a}`}>
              <Tab id="selected" icon="settings">Selected</Tab>
              <Tab id="other" icon="settings">Not selected</Tab>
              <Tab id="disabled" isDisabled>Disabled</Tab>
            </TabList>
            <TabPanel id="selected" />
            <TabPanel id="other" />
            <TabPanel id="disabled" />
          </Tabs>
        )),
      )}
    </div>
  ),
};
