# Switch

Switches let people turn one setting on or off. The change counts at once, without saving or sending anything.

## What it does

- Turns a setting on or off when someone clicks or taps the track or its label, or presses Space while it has keyboard focus.
- Shows the setting by position as well as colour: the thumb sits at the start of the track when it’s off, and at the end when it’s on.

## Anatomy

- container: The clickable area: the track, its label and the space between them.
- track: The rounded bar the thumb moves in. It’s filled with colour when the setting is on.
- thumb: The round knob that shows which way the setting is.
- label: Names the setting. Clicking it works like clicking the track.

## Properties

### size

How big the track and its label are. Use one size for switches that sit together.

- small: Dense layouts: compact panels and menus of settings.
- medium: Most settings pages.
- large: Screens used mainly by touch.

### isSelected

Whether the setting is on.

- false: The setting is off.
- true: The setting is on. Start here only when it suits most people, and never for something that needs their consent, such as sharing data.

## States

- disabled: The setting can’t be changed: the track and its label look faded, and clicking does nothing. It still shows whether the setting is on or off. People can’t tell why from the switch alone, so say why next to it.
- interaction: Hovered, pressed and focused aren’t options to choose: the switch changes on its own as people use it. The focus ring appears only when people use the keyboard.

## Guidance

### When to use a switch

- For one setting with two opposite sides, on and off, such as notifications or dark mode.
- When the change counts at once. If people have to press Save or Send afterwards, use a checkbox.
- For a few settings in a list, each with its own switch: changing one leaves the others as they are.

### Switch, checkbox or radio

- **Switch:** one setting that changes at once, such as dark mode.
- **Checkbox:** any number of options, or one option to accept or leave, and the choice counts when the form is sent.
- **Radio:** exactly one option from a list.

### No errors and no required switch

A switch is always either on or off, and both are valid, so it has no error look and can’t be required. For something people must accept to go on, such as the terms, use a checkbox.

## Behavior

### Long labels

A long label wraps onto more lines, and the track stays centred next to it. Keep labels short enough for one or two lines.

### Keyboard and focus

People reach each switch with the Tab key and turn it on or off with Space. The focus ring shows only for keyboard focus, not for mouse clicks.

### Without a label

A switch can stand alone when the text around it already names the setting. It still needs a name for screen readers, such as “Dark mode”. Put that name in the handoff.

## Content

### Labels

- Name the setting: “Notifications”, not “Turn on notifications”.
- Keep the label the same whether the setting is on or off. Don’t write “On” or “Off”: the switch already shows it.
- Write it as a positive: “Show previews”, not “Hide previews”, so that on always means yes.
- Use sentence case, and no full stop at the end.

## Related

- Checkbox: For an option that counts when the form is sent, or one to accept or leave.
- CheckboxGroup: When people can pick any number of options from a list.
- RadioGroup: When people must pick exactly one option.
- ToggleButton: For turning something on and off in a toolbar, as a button.

## Stories

- example: selected
