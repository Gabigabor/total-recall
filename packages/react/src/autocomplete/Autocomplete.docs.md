# Autocomplete

An autocomplete lets people pick one option from a long list by typing a few letters, such as a country.

## What it does

- Shows a list under the field as people type, with only the options that contain the typed letters, in any case.
- The arrow button at the end opens the whole list, without typing.
- Puts the chosen option’s text in the field. The chosen option has a check mark in the list.
- Shows a placeholder while the field is empty: what to pick, and that typing narrows the list.
- Has a width of its own, so neither the typed text nor the text under it makes it wider or narrower.
- Can show helper text under the field: what people need to know before they pick.
- Can show an error: a message with an icon appears in place of the helper text, and the field’s border turns red.
- Can be required: an asterisk follows the label, and the form can’t be sent until an option is picked.

## Anatomy

- container: Everything together: the label, the field and the text under it.
- label: Says what to pick. Clicking it moves the focus to the field.
- field: Where people type. It holds the text and the button.
- value: The typed text, or the chosen option. While the field is empty, the placeholder shows in its place.
- button: The arrow that opens the whole list.
- description: Helper text. Optional.
- error-message: Only when the field is invalid, in place of the helper text. An icon and a message that says what to pick.
- menu: The list of matching options. It opens under the field, over the rest of the page.
- option: One option in the list. The chosen one has a check mark.

## Properties

### size

How tall the field and the options are, and how big the label and text are. Use one size for all the fields in a form.

- small: Dense layouts: filters, tables, compact panels.
- medium: Most forms.
- large: Screens used mainly by touch, and short forms with one or two fields.

### isInvalid

Shows that an option is needed. The red border is only a part of it: a message with an icon always appears under the field.

- false: Nothing is wrong.
- true: No option was picked where one is needed, or the pick can’t be used. Write a message that says what to pick.

### isRequired

Whether an option has to be picked to go on.

- false: People can leave it empty.
- true: The form can’t be sent without a pick. If nothing is picked, a message says so.

## States

- disabled: The field can’t be typed in and the list doesn’t open: the label, the field and the text look faded. People can’t tell why from the field alone, so say why next to it.
- interaction: Hovered and focused aren’t options to choose: the field changes on its own as people use it. The focus ring shows while people are typing in the field, whether they reached it with the mouse or the keyboard.

## Guidance

### When to use an autocomplete

- For one choice from a long list that people know the answer to, such as a country or a city.
- Not for about 5 to 15 options: use a Select, so people can see them all.
- Not for two to four options: show them all, as a Radio Group.
- Not for free text that doesn’t come from a list, such as a comment: use a Text Field.

### Label, placeholder and helper text

- **Label:** what to pick. Always show it, unless something next to the field already names it.
- **Placeholder:** what to pick and that typing helps, such as “Start typing a country”. Never the only place for something people need: it’s gone once they type.
- **Helper text:** what helps before picking: why you ask, or what the pick changes.

### Options

- Use the names people would type: “Czechia”, not a code.
- Keep each option short and start it with the word that tells it apart.

### Errors

Colour alone can’t show an error: not everyone sees the red, and it doesn’t say what to do. This is a basic accessibility rule (WCAG success criterion 1.4.1, Use of Color).

- An invalid field always shows an icon and a message under it, and screen readers read the message out.
- The message takes the place of the helper text. If people still need the hint, say it in the message too.

## Behavior

### Width

The field has a width of its own, so it stays the same whatever is typed or picked; a longer text scrolls inside it. The text under it never makes the field wider: long text wraps onto more lines. In a narrower space, such as a table cell, the field gets narrower. Its width can also be set to fit the layout.

### The list

The list opens under the field as people type, or above it when there’s no room below, and is at least as wide as the field. It shows only the options that contain the typed letters; when none match, the list closes. A long list scrolls. Picking an option closes the list and puts its text in the field. Only an option from the list can be picked: if people leave the field after typing something else, it goes back to the chosen option, or empties.

### Keyboard and focus

People reach the field with the Tab key. Typing opens the list and narrows it; the Down and Up arrow keys open the whole list and move through it, Enter picks an option, and Escape closes the list and puts back the chosen option’s text.

## Content

### Labels

- Name what to pick in one or two words: “Country”, “City”.
- Use sentence case, and no colon or full stop at the end.

### Placeholder

- Say what to pick and that typing helps: “Start typing a country”, not “Search…”.

### Options

- Write options in sentence case, without a full stop.
- Make every option distinct: two that look alike lead to the wrong pick.

### Error messages

- Say what to pick: “Pick the country you live in from the list”, not “Invalid input”.
- Be polite and don’t blame people: name what’s missing, not what they did wrong.

## Related

- Select: For about 5 to 15 options, all shown in the list.
- RadioGroup: For two to four options, all shown at once.
- TextField: For free text that doesn’t come from a list.

## Stories

- example: default
