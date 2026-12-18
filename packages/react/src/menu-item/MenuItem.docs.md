# MenuItem

A menu item is one row of a Menu: an action to run, or an option to choose.

## What it does

- Shows a short text, and can show an icon before it.
- Runs its action, or chooses its option, when people click it or press Enter or Space.
- Can be destructive: red text and icon, for actions that delete something or can’t be undone.
- Shows a check mark when it is the chosen option.
- Shows an arrow when it opens a submenu.
- Cuts off text that doesn’t fit with “…”.

## Anatomy

- container: The whole row. People can click anywhere on it.
- state-overlay: A light layer over the row while people hover, press or move the focus to it.
- icon: An icon before the text. Optional.
- label: The text of the action or option.
- check: The check mark of the chosen option. Only when the item is selected.
- submenu-icon: The arrow that shows the item opens a submenu. Only when it has one.

## Properties

### size

How tall the row is and how big its text is. Inside a Menu it follows the Menu’s size.

- small: Dense layouts: toolbars, tables, compact panels.
- medium: Most menus.
- large: Screens used mainly by touch.

### variant

Whether the action is a risky one.

- neutral: Most items.
- destructive: Actions that delete something or can’t be undone, such as Delete. Put them last in the menu.

### isSelected

Whether the item is the chosen option. The menu sets it when people choose an item.

- false: Not chosen.
- true: The chosen option: a tinted row and a check mark.

### hasSubmenu

Whether the item opens a submenu.

- false: The item runs its action or chooses its option.
- true: The item opens a submenu next to it, and shows an arrow.

## Icons

- icon: An icon that helps people find the action quickly. Give every item of a menu an icon, or none.

## States

- disabled: The item can’t be chosen and looks faded. People can’t tell why from the item alone, so say why nearby, or leave the item out.
- interaction: Hovered, pressed and focused aren’t options to choose: the row changes on its own as people use it.

## Guidance

### Text and icons

- Start an action with a verb, and keep it to a few words.
- Use icons for every item of a menu or for none, so the text lines up.

### Destructive actions

- Use destructive only for actions that delete something or can’t be undone, never to draw attention.

## Behavior

### Long text

The text stays on one line. When it doesn’t fit, it is cut off with “…”, so keep items short.

### Keyboard

The arrow keys move between items. Enter or Space runs the action or chooses the option. On an item with a submenu, the right arrow key opens it and the left arrow key closes it.

## Content

### Item text

- Actions: a verb, such as “Edit” or “Copy link”.
- Options: a noun, such as “Name” or “Date modified”.
- Sentence case, without a full stop.

## Related

- Menu: The list that holds the items.

## Stories

- example: neutral
