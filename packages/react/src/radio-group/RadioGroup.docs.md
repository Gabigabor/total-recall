# RadioGroup

A radio group puts a few options under one title, so people can see them all and pick exactly one.

## What it does

- Shows a list of options under a title. People can choose only one of them.
- Starts with no option chosen, or with any one of them if you set it.
- Can show a short helper text under the options.
- Can show an error: one message with an icon appears under the options in place of the helper text, and every circle turns red.
- Can be required: an asterisk follows the title, and the form can’t be sent until an option is chosen.
- Gives its size to the radios inside, so they always match.

## Anatomy

- container: Everything together: the title, the options and the text under them.
- label: The title. It says what people are choosing. Optional.
- items: The list of options. It takes any number of them.
- item: One option: a Radio.
- description: Helper text that applies to the whole group. Optional.
- error-message: Only when the group is invalid, in place of the helper text. An icon and a message that says how to fix it.

## Properties

### size

How big the title, the radios and the space between them are. The radios take it from the group.

- small: Dense layouts: filters, compact panels.
- medium: Most forms.
- large: Screens used mainly by touch, and forms with large fields.

### orientation

Whether the options are under or next to each other.

- vertical: Almost always. A list is easier to read and compare.
- horizontal: Only for two or three short options, when there is little height.

### isInvalid

Shows that the choice needs fixing. The red circles are only a part of it: a message with an icon always appears under the options.

- false: Nothing is wrong.
- true: The form was checked and this group is the problem, such as a required one with nothing chosen. Write a message that says what to do.

### isRequired

Whether an option has to be chosen to go on.

- false: People can leave the question unanswered, as long as nothing is chosen at the start.
- true: The form can’t be sent without a choice. If nothing is chosen, a message says so.

## States

- disabled: No option can be changed: the title, the options and the text look faded. To disable one option only, disable that radio. People can’t tell why from the group alone, so say why next to it.

## Guidance

### When to use a radio group

- For two to about seven options when people must pick exactly one.
- When it helps to see and compare every option before choosing, such as delivery methods.
- For more options, or when there is little room, use a Select.

### A chosen option at the start

No option is chosen at the start, unless `defaultValue` names one. Any option can be the one, not only the first.

- **Choose one** when it’s safe and suits most people, such as the most common delivery method.
- **Never choose one** for a payment method or for consent: people have to decide that themselves. Make the group required, so the form can’t be sent without an answer.
- A choice can be changed but not cleared. If it’s fine not to answer, add an option such as “No preference”.

### Title and helper text

- Give the group a title unless something next to it already names it, such as a heading. Without a title, put a name for screen readers in the handoff.
- Use the helper text for what applies to every option. Put what applies to one option in its label.

### Errors

- The group shows one message for all its options, with an icon, and screen readers read it out.
- Write what to do: “Choose a delivery option”, not “Error”.

## Behavior

### Horizontal options

Options that don’t fit in one row continue in the next one.

### Keyboard and focus

The Tab key moves into the group once, to the chosen option. The arrow keys move between the options and choose the one they reach.

## Content

### Title

- Name what people are choosing: “Delivery”, “Payment method”.
- Use sentence case, and no colon or full stop at the end.

### Options

- Write every label the same way, so they’re easy to compare.
- Make sure the options don’t overlap, so only one can be right.
- Put them in an order people expect: the most common first, or by time, size or price.

## Related

- Radio: One option of the group.
- CheckboxGroup: When people can pick any number of options.
- Checkbox: For a single option to accept or leave.
- Select: When there are many options to pick one from and little room.

## Stories

- example: vertical
