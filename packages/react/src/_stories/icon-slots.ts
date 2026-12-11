// Storybook controls for a component's swappable icon slots, built from its contract's
// "iconSlots", so every component offers icon swapping the same way:
//   - a select named after the Figma instance-swap property (e.g. "Leading icon"), listing every
//     icon name from icons.json, on the real prop, so "Show code" prints leadingIcon="add";
//   - for optional slots, a switch named after the Figma boolean (e.g. "Show leading icon"),
//     a story-only arg (showLeadingIcon); the select only shows while the switch is on.
// pnpm contracts checks that every story file with icon slots uses iconSlotArgs.
import type { IconSlotSpec } from '@total-recall/contracts';
import { iconNames } from '@total-recall/icons';

type ArgType = {
  name: string;
  control: 'boolean' | 'select';
  options?: readonly string[];
  description: string;
  if?: { arg: string };
  table: { type: { summary: string }; defaultValue?: { summary: string } };
};

const toggleArg = (prop: string) => `show${prop.charAt(0).toUpperCase()}${prop.slice(1)}`;

export function iconSlotArgs(contract: { iconSlots?: Readonly<Record<string, IconSlotSpec>> }) {
  const slots = Object.values(contract.iconSlots ?? {});
  const args: Record<string, unknown> = {};
  const argTypes: Record<string, ArgType> = {};
  /** Control names in order, for parameters.controls.include. */
  const include: string[] = [];

  for (const slot of slots) {
    const toggle = slot.toggle ? toggleArg(slot.prop) : undefined;
    if (toggle && slot.toggle) {
      args[toggle] = false;
      argTypes[toggle] = {
        name: slot.toggle,
        control: 'boolean',
        description: `Shows the ${slot.figma.toLowerCase()}. In code, set \`${slot.prop}\` to show it; leave it out to hide it.`,
        table: { type: { summary: 'story switch' } },
      };
      include.push(slot.toggle);
    }
    args[slot.prop] = slot.default;
    argTypes[slot.prop] = {
      name: slot.figma,
      control: 'select',
      options: iconNames,
      description: `${slot.description} Prop: \`${slot.prop}\`.`,
      ...(toggle ? { if: { arg: toggle } } : {}),
      table: { type: { summary: 'IconName | ReactElement' }, defaultValue: { summary: slot.default } },
    };
    include.push(slot.figma);
  }

  /** Story args → component props: drops icons whose switch is off, and the switches. */
  function apply<T extends object>(storyArgs: T): T {
    const props = { ...storyArgs } as Record<string, unknown>;
    for (const slot of slots) {
      if (!slot.toggle) continue;
      const toggle = toggleArg(slot.prop);
      if (!props[toggle]) props[slot.prop] = undefined;
      delete props[toggle];
    }
    return props as unknown as T;
  }

  /** Every slot showing its default icon (anatomy drawings, overview stories). */
  const allOn: Record<string, unknown> = Object.fromEntries(
    slots.flatMap((s) => [[s.prop, s.default], ...(s.toggle ? [[toggleArg(s.prop), true]] : [])]),
  );

  return { args, argTypes, include, apply, allOn };
}
