# TextField

A text field lets people type one short line, such as a name or an email address.

## What it does

- Takes one line of text. When the text is longer than the field, it scrolls inside it.
- Can show helper text under the field: what people need to know before they type.
- Can show an example value while the field is empty. It disappears as soon as people type.
- Can show an error: a message with an icon appears in place of the helper text, and the field’s border turns red.
- Can be required: an asterisk follows the label, and the form can’t be sent until the field is filled in.

## Anatomy

- container: Everything together: the label, the field and the text under it.
- label: Says what to enter. Clicking it puts the cursor in the field.
- field: The box people type in.
- value: The text in the field. While it’s empty, the placeholder shows in its place.
- description: Helper text. Optional.
- error-message: Only when the field is invalid, in place of the helper text. An icon and a message that says how to fix the value.

## Properties

### size

How tall the field is, and how big its label and text are. Use one size for all the fields in a form.

- small: Dense layouts: filters, tables, compact panels.
- medium: Most forms.
- large: Screens used mainly by touch, and short forms with one or two fields, such as signing in.

### isInvalid

Shows that the value needs fixing. The red border is only a part of it: a message with an icon always appears under the field.

- false: Nothing is wrong.
- true: The value was checked and can’t be used, such as an email address with a part missing. Write a message that says what to do.

### isRequired

Whether the field has to be filled in to go on.

- false: People can leave it empty.
- true: The form can’t be sent without it. If it’s left empty, a message says so.

## States

- disabled: The value can’t be changed: the label, the field and the text look faded. People can’t tell why from the field alone, so say why next to it.
- interaction: Hovered and focused aren’t options to choose: the field changes on its own as people use it. The focus ring shows while people type in the field, however they got there.

## Guidance

### When to use a text field

- For a short answer people type themselves: a name, an email address, a search term.
- Not for more than one line, such as a message: use a Textarea.
- Not when people choose from answers you already know: use a Select or a Radio Group.

### Label, placeholder and helper text

- **Label:** what to enter. Always show it, unless something next to the field already names it.
- **Placeholder:** an example value, such as “name@example.com”. Never the only place for something people need: it’s gone once they type.
- **Helper text:** what helps before typing: the format, a limit, or why you ask.

### Errors

Colour alone can’t show an error: not everyone sees the red, and it doesn’t say what to do. This is a basic accessibility rule (WCAG success criterion 1.4.1, Use of Color).

- An invalid field always shows an icon and a message under it, and screen readers read the message out.
- The message takes the place of the helper text. If people still need the hint to fix the value, say it in the message too.

## Behavior

### Width

In a form laid out as a column, the field fills the column. The text under it never makes the field wider: long text wraps onto more lines. In a narrower space, such as a table cell, the field gets narrower, and a value that doesn’t fit scrolls inside it. Its width can also be set to fit the layout.

### Keyboard and focus

People reach the field with the Tab key and can type at once. The focus ring shows after a click too, so it’s always clear where the text goes.

## Content

### Labels

- Name what to enter in one or two words: “Email”, “Delivery address”.
- Use sentence case, and no colon or full stop at the end.

### Helper text

- Say only what people can’t tell from the label: “We’ll only use it to send your receipt”.
- Don’t repeat the label: “Enter your email address” adds nothing.
- Keep it to one sentence.

### Error messages

- Say how to fix the value: “Add the part after @, e.g. name@example.com”, not “Invalid input”.
- Be polite and don’t blame people: name what’s missing, not what they did wrong.

## Related

- Textarea: For more than one line, such as a message or a note.
- Select: When people pick one answer from a list.
- Autocomplete: When the list of answers is long and people search it by typing.
- DateField: For a date.

## Stories

- example: default
