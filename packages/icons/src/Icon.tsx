import { createElement, type SVGProps } from 'react';
import { icons, iconSet, type IconName } from './generated/icons.ts';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name' | 'children' | 'role'> {
  /** Semantic name from icons.json, e.g. 'chevron-down'. Never the icon set's own name. */
  name: IconName;
  /**
   * Accessible name. Leave it out when the icon is decorative or sits next to text that says
   * the same (the icon is then hidden from assistive technology).
   */
  label?: string;
}

/**
 * One icon of the active set, drawn in currentColor.
 *
 * It is 1em square, so on its own it follows the surrounding text size. Inside a component,
 * the component's icon slot sets the size from its icon-size token (e.g. `.icon > svg`).
 */
export function Icon({ name, label, ...rest }: IconProps) {
  const icon = icons[name];
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true as const };
  return (
    <svg
      width="1em"
      height="1em"
      viewBox={iconSet.viewBox}
      focusable="false"
      data-icon={name}
      {...icon.style}
      {...a11y}
      {...rest}
    >
      {icon.shapes.map((shape, i) => createElement(shape.tag, { key: i, ...shape.props }))}
    </svg>
  );
}
