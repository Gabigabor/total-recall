# Radio

Radios let people pick exactly one option from a short list. A radio is one of those options, and always sits in a Radio Group. The choice counts when the form is sent.

## What it does

- Chooses one option when someone clicks or taps the circle or its label. The option chosen before it is cleared.
- Stays chosen until people pick another option: clicking it again doesn’t clear it.
- Takes its size from the Radio Group it sits in, unless it sets its own.
- Turns red when its group has an error. The group shows the message, once for all its options.

## Anatomy

- container: The clickable area: the circle, its label and the space between them.
- circle: Shows whether the option is chosen: an empty circle, or a thick ring around a dot.
- label: Says what the option is. Clicking it works like clicking the circle.

## Properties

### size

How big the circle and its label are. Set it on the Radio Group, so every option has the same size.

- small: Dense layouts: filters, compact panels.
- medium: Most forms.
- large: Screens used mainly by touch, and forms with large fields.

### isSelected

Whether this is the chosen option. The Radio Group decides it: only one of its radios is chosen at a time.

- false: Another option is chosen, or none is yet.
- true: This is the chosen option. Start here only when the choice is safe and suits most people, and never for a payment method or for consent.

### isInvalid

Shows that the choice needs fixing. It comes from the Radio Group, so every option turns red together, and the group shows a message with an icon under them.

- false: Nothing is wrong.
- true: The form was checked and the group is the problem, such as a required one with nothing chosen.

## States

- disabled: The option can’t be chosen: the circle and its label look faded, and clicking does nothing. One option can be disabled, or the whole group. People can’t tell why from the radio alone, so say why next to it.
- interaction: Hovered, pressed and focused aren’t options to choose: the radio changes on its own as people use it. The focus ring appears only when people use the keyboard.

## Guidance

### When to use radios

- For two or more options when people must pick exactly one, and it helps to see them all at once.
- Always in a Radio Group, never on its own: people can’t clear a single radio once they have chosen it.

### Radio, checkbox or switch

- **Radio:** exactly one option from a list.
- **Checkbox:** any number of options, or one option to accept or leave.
- **Switch:** one setting that changes at once, such as dark mode.

### When people may skip the question

A chosen radio can’t be cleared. If it’s fine not to answer, add an option that says so, such as “No preference”.

## Behavior

### Long labels

A long label wraps onto more lines, and the circle stays centred next to it. Keep labels short enough for one or two lines.

### Keyboard and focus

The Tab key moves to the group, not to each radio. Inside it the arrow keys move to the next option and choose it at once. If nothing is chosen yet, Space chooses the option in focus.

## Content

### Labels

- Name the option in a few words: “Express delivery”.
- Start with the words that make the options different, so they’re easy to tell apart.
- Use sentence case, and no full stop at the end.

## Related

- RadioGroup: The list a radio sits in, with a title, helper text and an error message.
- Checkbox: For one option to accept or leave.
- CheckboxGroup: When people can pick any number of options.
- Switch: When a setting changes at once, without sending a form.
- Select: When there are many options to pick one from and little room.

## Stories

- example: selected
