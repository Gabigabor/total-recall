# Checkbox

Checkboxes let people turn an option on or off, on its own or as one of several in a list. The choice counts when the form is sent.

## What it does

- Turns one option on or off when someone clicks or taps the box or its label, or presses Space while it has keyboard focus.
- Can show a third, in-between look when only some of the options under it are checked.
- Can be required: an asterisk follows the label, and the form can’t be sent until the box is checked.
- Can show an error: a message with an icon appears under the checkbox, and the box turns red.
- Takes its size from a Checkbox Group it sits in, unless it sets its own.

## Anatomy

- container: Everything together: the control and, when there is one, the error message.
- control: The clickable area: the box, its label and the space between them.
- box: The square that shows whether the option is on.
- mark: A check when the option is on, a line when only some of a group is.
- label: Says what the option is. Clicking it works like clicking the box.
- error-message: Only when the checkbox is invalid. An icon and a message that says how to fix it.

## Properties

### size

How big the box and its label are. Use one size for checkboxes that sit together.

- small: Dense layouts: tables, filters, compact panels.
- medium: Most forms.
- large: Screens used mainly by touch, and forms with large fields.

### checked

Whether the option is on.

- unchecked: The option is off. Start here unless there’s a good reason not to.
- checked: The option is on. Start here only for a choice most people want, and never for consent, such as a newsletter or the terms.
- indeterminate: Some, but not all, of the options under this one are checked. Only for a parent checkbox, such as “All notifications”.

### isInvalid

Shows that the choice needs fixing. The red box is only a part of it: a message with an icon always appears under the checkbox.

- false: Nothing is wrong.
- true: The form was checked and this box is the problem, such as a required one left empty. Write a message that says what to do.

### isRequired

Whether the box has to be checked to go on.

- false: People can leave it unchecked.
- true: The form can’t be sent without it, such as accepting the terms. If it’s left empty, a message says so.

## States

- disabled: The option can’t be changed: the box and its label look faded, and clicking does nothing. People can’t tell why from the checkbox alone, so say why next to it.
- interaction: Hovered, pressed and focused aren’t options to choose: the checkbox changes on its own as people use it. The focus ring appears only when people use the keyboard.

## Guidance

### When to use a checkbox

- For one option people can accept or leave, such as “Remember me”.
- For a list where people can pick any number of options, including none. Put them in a Checkbox Group, which adds a title, helper text and an error message.
- For selecting rows in a table.

### Checkbox, radio or switch

- **Checkbox:** any number of options, and the choice counts when the form is sent.
- **Radio:** exactly one option from a list.
- **Switch:** one setting that changes at once, such as dark mode.

### A parent and its options

When a list has a “select all” checkbox above it, show what is selected below: checked when all are, unchecked when none are, and indeterminate when only some are. Indent the options under it, so it’s clear what belongs to it.

### Errors

Colour alone can’t show an error: not everyone sees the red, and it doesn’t say what to do. This is a basic accessibility rule (WCAG success criterion 1.4.1, Use of Color).

- An invalid checkbox always shows an icon and a message under it, and screen readers read the message out.
- In a Checkbox Group the group shows the message, once for all its options. In Figma, switch off `showErrorMessage` on the checkboxes inside a group.
- Write what to do, not only that something is wrong: “Accept the terms to continue”, not “Error”.

## Behavior

### Long labels

A long label wraps onto more lines, and the box stays centred next to it. Keep labels short enough for one or two lines, and put details in helper text.

### Keyboard and focus

People reach each checkbox with the Tab key and turn it on or off with Space. The focus ring shows only for keyboard focus, not for mouse clicks.

### Without a label

In a table row, the box can stand alone. It still needs a name for screen readers, such as “Select Anna Kovács”. Put that name in the handoff.

## Content

### Labels

- Say what happens when the box is checked: “Email me updates”.
- Write it as a positive: “Email me updates”, not “Don’t email me”.
- Use sentence case, and no full stop at the end of a short label.
- In a list, start every label the same way, so they’re easy to compare.

### Consent

- Say exactly what people agree to: “I accept the terms of use”, not “I agree”.
- Ask for one thing per checkbox. Accepting the terms and getting a newsletter are two choices.

## Related

- CheckboxGroup: For a list of checkboxes with a shared title, helper text and error message.
- RadioGroup: When people must pick exactly one option.
- Switch: When a setting changes at once, without sending a form.
- Select: When there are many options to pick one from and little room.

## Stories

- example: checked
