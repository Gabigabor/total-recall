# CheckboxGroup

A checkbox group puts related checkboxes under one title, so people can pick any number of them, including none.

## What it does

- Shows a list of options under a title. People can check any number of them.
- Can show a short helper text under the options.
- Can show an error: one message with an icon appears under the options in place of the helper text, and every box turns red.
- Can be required: an asterisk follows the title, and the form can’t be sent until at least one option is checked.
- Gives its size to the checkboxes inside, so they always match.

## Anatomy

- container: Everything together: the title, the options and the text under them.
- label: The title. It says what the options have in common. Optional.
- items: The list of options. Add as many as you need.
- item: One option: a Checkbox.
- description: Helper text that applies to the whole group. Optional.
- error-message: Only when the group is invalid, in place of the helper text. An icon and a message that says how to fix it.

## Properties

### size

How big the title, the checkboxes and the space between them are. The checkboxes take it from the group.

- small: Dense layouts: filters, compact panels.
- medium: Most forms.
- large: Screens used mainly by touch, and forms with large fields.

### orientation

Whether the options are under or next to each other.

- vertical: Almost always. A list is easier to read and compare.
- horizontal: Only for two or three short options, when there is little height.

### isInvalid

Shows that the choice needs fixing. The red boxes are only a part of it: a message with an icon always appears under the options.

- false: Nothing is wrong.
- true: The form was checked and this group is the problem, such as a required one with nothing checked. Write a message that says what to do.

### isRequired

Whether at least one option has to be checked to go on.

- false: People can leave every option unchecked.
- true: The form can’t be sent without a choice. Say so in the helper text too, such as “Choose at least one.”

## States

- disabled: No option can be changed: the title, the options and the text look faded, and clicking does nothing. People can’t tell why from the group alone, so say why next to it. To turn off only some options, disable those checkboxes.

## Guidance

### When to use a checkbox group

- For a list where any combination of the options is fine, including none.
- For two or more checkboxes that answer the same question, so they share a title and an error message.
- Not for a single checkbox: use a Checkbox on its own.

### Title and helper text

- Give the group a title unless something next to it already names it, such as a heading. Without a title, put a name for screen readers in the handoff.
- Use the helper text for what applies to every option. Put what applies to one option in its label.

### Errors

- The group shows one message for all its options, with an icon, and screen readers read it out.
- Write what to do: “Choose at least one way to be notified”, not “Error”.

### In Figma

- The options are in a slot, `children`. Add, remove or reorder checkboxes there.
- Until you change the slot, its checkboxes follow the group’s `size`, `isInvalid` and `isDisabled`. After that, set these on the checkboxes too, so the design matches the code, where they always follow the group.
- A checkbox you add shows its own error message when it is invalid. Switch off `showErrorMessage` on it: the group already shows one.

## Behavior

### Horizontal options

Options that don’t fit in one row continue in the next one.

### Keyboard and focus

People move between the checkboxes with the Tab key and turn each one on or off with Space.

## Content

### Title

- Name what the options are about: “Notifications”, “Days you can work”.
- Use sentence case, and no colon or full stop at the end.

### Options

- Start every label the same way, so they’re easy to compare.
- Put them in an order people expect: by time, by size or by how often they’re chosen.

## Related

- Checkbox: For a single option to accept or leave.
- RadioGroup: When people must pick exactly one option.
- Select: When there are many options to pick one from and little room.

## Stories

- example: vertical
