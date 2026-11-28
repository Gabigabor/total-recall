import type { ReactElement, ReactNode } from 'react';
import { Icon } from './Icon.tsx';
import { icons, type IconName } from './generated/icons.ts';

/** Every semantic icon name, in icons.json order. */
export const iconNames = Object.keys(icons) as IconName[];

export const isIconName = (value: unknown): value is IconName => typeof value === 'string' && value in icons;

/**
 * What a component's icon slot accepts: a semantic icon name from icons.json (the usual case,
 * swapped by name, like an instance swap in Figma) or, as an escape hatch, any React element
 * (e.g. a one-off SVG). A plain string must be an icon name, so editors can autocomplete it.
 */
export type IconSlot = IconName | ReactElement;

/** Draws an icon slot's value: a name becomes <Icon name>, anything else is rendered as is. */
export function renderIconSlot(value: IconSlot | null | undefined): ReactNode {
  return isIconName(value) ? <Icon name={value} /> : value;
}
