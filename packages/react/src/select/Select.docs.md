# Select

A select lets people pick one option from a list that opens under the field, such as a country.

## What it does

- Shows the chosen option in the field. A list of every option opens under it when people click the field or press Enter, Space or an arrow key.
- The chosen option has a check mark in the list.
- Shows a placeholder while nothing is chosen: what to choose.
- Is as wide as its longest option, so choosing another never makes it wider or narrower.
- Can show helper text under the field: what people need to know before they choose.
- Can show an error: a message with an icon appears in place of the helper text, and the field’s border turns red.
- Can be required: an asterisk follows the label, and the form can’t be sent until something is chosen.

## Anatomy

- container: Everything together: the label, the field and the text under it.
- label: Says what to choose. Clicking it moves the focus to the field.
- field: The button that opens the list.
- value: The chosen option. While nothing is chosen, the placeholder shows in its place.
- icon: The arrow that shows the field opens a list.
- description: Helper text. Optional.
- error-message: Only when the field is invalid, in place of the helper text. An icon and a message that says what to choose.
- menu: The list of options. It opens under the field, over the rest of the page.
- option: One option in the list. The chosen one has a check mark.

## Properties

### size

How tall the field and the options are, and how big the label and text are. Use one size for all the fields in a form.

- small: Dense layouts: filters, tables, compact panels.
- medium: Most forms.
- large: Screens used mainly by touch, and short forms with one or two fields.

### isInvalid

Shows that a choice is needed. The red border is only a part of it: a message with an icon always appears under the field.

- false: Nothing is wrong.
- true: Nothing was chosen where a choice is needed, or the choice can’t be used. Write a message that says what to choose.

### isRequired

Whether something has to be chosen to go on.

- false: People can leave it empty.
- true: The form can’t be sent without a choice. If nothing is chosen, a message says so.

## States

- disabled: The choice can’t be changed and the list doesn’t open: the label, the field and the text look faded. People can’t tell why from the field alone, so say why next to it.
- interaction: Hovered, pressed and focused aren’t options to choose: the field changes on its own as people use it. The focus ring shows when people reach the field with the keyboard; a click opens the list instead.

## Guidance

### When to use a select

- For one choice from about 5 to 15 options that people know, such as a country or a month.
- Not for two to four options: show them all, as a Radio Group, so people can compare them at a glance.
- Not for a long list, such as every city: use an Autocomplete, where people type to find the option.
- Not when people can choose more than one: use a Checkbox Group.

### Label, placeholder and helper text

- **Label:** what to choose. Always show it, unless something next to the field already names it.
- **Placeholder:** what to choose, such as “Choose a country”. Never the only place for something people need: it’s gone once they choose.
- **Helper text:** what helps before choosing: why you ask, or what the choice changes.

### Options

- Put the options in an order people expect: alphabetical for countries, by time for months.
- Keep each option short and start it with the word that tells it apart.

### Errors

Colour alone can’t show an error: not everyone sees the red, and it doesn’t say what to do. This is a basic accessibility rule (WCAG success criterion 1.4.1, Use of Color).

- An invalid field always shows an icon and a message under it, and screen readers read the message out.
- The message takes the place of the helper text. If people still need the hint, say it in the message too.

## Behavior

### Width

The field is as wide as its longest option, so it stays the same whichever option is chosen. The text under it never makes the field wider: long text wraps onto more lines. In a narrower space, such as a table cell, the field gets narrower and cuts off an option that doesn’t fit with “…”. Its width can also be set to fit the layout.

### The list

The list opens under the field, or above it when there’s no room below, and is at least as wide as the field. A long list scrolls. Choosing an option closes the list and puts the option in the field.

### Keyboard and focus

People reach the field with the Tab key. Enter, Space or the arrow keys open the list; the arrow keys move through the options, Enter chooses one, and Escape closes the list without a change. Typing the first letters jumps to a matching option.

## Content

### Labels

- Name what to choose in one or two words: “Country”, “Delivery time”.
- Use sentence case, and no colon or full stop at the end.

### Placeholder

- Say what to choose: “Choose a country”, not “Select…”.

### Options

- Write options in sentence case, without a full stop.
- Make every option distinct: two that look alike lead to the wrong choice.

### Error messages

- Say what to choose: “Choose the country you live in”, not “Invalid selection”.
- Be polite and don’t blame people: name what’s missing, not what they did wrong.

## Related

- RadioGroup: For two to four options, all shown at once.
- Autocomplete: For a long list that people search by typing.
- CheckboxGroup: When people can choose more than one option.
- TextField: When people type their own answer instead of choosing one.

## Stories

- example: default
