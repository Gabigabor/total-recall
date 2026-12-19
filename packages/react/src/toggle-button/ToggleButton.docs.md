# ToggleButton

Toggle buttons turn something on or off and stay that way: a text format such as Bold, a filter, or one view of several in a Toggle Button Group.

## What it does

- Switches between on and off each time someone clicks or taps it, or presses Enter or Space while it has keyboard focus.
- Stays on until someone presses it again. Off, it looks like an outlined neutral button; on, like a filled primary button.
- Shows clearly when it is hovered, pressed or reached with the keyboard.
- Can be disabled when the choice isn’t available.
- Can show an icon before its label, or only an icon.
- Takes its size from a Toggle Button Group it sits in, unless it sets its own.

## Anatomy

- container: The clickable area. Its colour shows whether the button is on or off.
- icon: Optional. An icon before the label, or the only content of an icon-only toggle.
- label: Optional. One or two words that name what is turned on.

## Properties

### size

How tall the button is. Pick one size for toggle buttons that sit together.

- small: Dense layouts: toolbars, tables, filters.
- medium: Most places. The default.
- large: Prominent choices, and screens used mainly by touch.

### isSelected

Whether the button is on.

- false: Off. The thing the button controls isn’t active.
- true: On. The thing the button controls is active, for example bold text or a filter that’s applied.

## Icons

- icon: Use it when a familiar icon names the choice, such as the filter icon for Show filters. Without a label the button shows only the icon, so give it an aria-label.

## States

- disabled: The choice isn’t available: the button looks faded and can’t be pressed, and it keeps showing whether it is on or off. Say why next to it.
- interaction: Hovered, pressed and focused aren’t options to choose: the button changes on its own as people use it. The focus ring appears only when people use the keyboard.

## Guidance

### Toggle button or button

Use a toggle button for a state that stays: a format, a filter, a view mode. To run an action once, such as Save or Delete, use a Button.

### Toggle button or switch

Use a toggle button inside toolbars and next to the content it changes. For a setting in a form or a settings list, use a Switch.

### Several toggle buttons together

Put related toggle buttons in a Toggle Button Group. It can allow one choice, like a segmented control, or several, like text formats.

## Behavior

### Width

A toggle button is as wide as its label and icon, and never narrower than it is tall. Without a label it is square.

### Long labels

The label stays on one line and doesn’t wrap. Keep labels short, and check layouts with the longest language you support.

### In a Toggle Button Group

In a Toggle Button Group the group sets the size of its buttons. A toggle button that sets its own keeps it.

### Keyboard and focus

People can reach every toggle button with the Tab key and switch it with Enter or Space. The focus ring shows only for keyboard focus, not for mouse clicks.

## Content

### Labels

- Name the thing that is turned on, not the action: “Bold”, “Grid view”, “Show filters”.
- Keep the same label when the button is on and when it is off: the look already shows the state.
- Keep it to one or two words, and use sentence case.

### The aria-label

- An icon-only toggle button needs an aria-label: the words a screen reader says instead of the icon.
- Name the state it turns on: “Show filters”, not “Filter button”.

## Related

- Button: To run an action once, such as Save or Delete, rather than turn something on and off.
- ToggleButtonGroup: To group related toggle buttons for one choice or several.
- Switch: To turn a setting on or off in a form or a settings list.

## Stories

- example: on
