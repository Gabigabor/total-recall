# Textarea

A textarea lets people type several lines of text, such as a message, a note or a delivery instruction.

## What it does

- Takes text over several lines. Enter starts a new line, and long lines wrap.
- Shows three lines unless set otherwise. When the text is longer, it scrolls inside the field.
- People can make it taller by dragging its bottom-right corner.
- Can show helper text under the field: what to write, and any limit.
- Can show an example while the field is empty. It disappears as soon as people type.
- Can show an error: a message with an icon appears in place of the helper text, and the field’s border turns red.
- Can be required: an asterisk follows the label, and the form can’t be sent until the field is filled in.

## Anatomy

- container: Everything together: the label, the field and the text under it.
- label: Says what to write. Clicking it puts the cursor in the field.
- field: The box people type in.
- value: The text in the field. While it’s empty, the placeholder shows in its place.
- resize-handle: The corner people drag to make the field taller. The browser draws it, so it looks a little different in each browser. It’s hidden while the field is disabled.
- description: Helper text. Optional.
- error-message: Only when the field is invalid, in place of the helper text. An icon and a message that says how to fix the value.

## Properties

### size

How much room there is around the text, and how big the label and text are. Use one size for all the fields in a form.

- small: Dense layouts: filters, tables, compact panels.
- medium: Most forms.
- large: Screens used mainly by touch, and short forms with only a few fields.

### isInvalid

Shows that the text needs fixing. The red border is only a part of it: a message with an icon always appears under the field.

- false: Nothing is wrong.
- true: The text was checked and can’t be used, such as a message that is too short. Write a message that says what to do.

### isRequired

Whether the field has to be filled in to go on.

- false: People can leave it empty.
- true: The form can’t be sent without it. If it’s left empty, a message says so.

## States

- disabled: The text can’t be changed, and the field can’t be made taller: the label, the field and the text look faded. People can’t tell why from the field alone, so say why next to it.
- interaction: Hovered and focused aren’t options to choose: the field changes on its own as people use it. The focus ring shows while people type in the field, however they got there.

## Guidance

### When to use a textarea

- For an answer that can take more than one line: a message, a comment, a description.
- Not for a short, single value, such as a name or an email address: use a Text Field.
- Not when people choose from answers you already know: use a Select or a Radio Group.

### Size it for the answer

- Show about as many lines as a typical answer needs: a few for a note, more for a message. A field that is too small hints that a short answer is expected.
- People can still drag it taller, so there’s no need to fit the longest possible answer.

### Label, placeholder and helper text

- **Label:** what to write. Always show it, unless something next to the field already names it.
- **Placeholder:** an example, such as “Tell us what happened”. Never the only place for something people need: it’s gone once they type.
- **Helper text:** what helps before typing: what to include, a length limit, or why you ask.

### Errors

Colour alone can’t show an error: not everyone sees the red, and it doesn’t say what to do. This is a basic accessibility rule (WCAG success criterion 1.4.1, Use of Color).

- An invalid field always shows an icon and a message under it, and screen readers read the message out.
- The message takes the place of the helper text. If people still need the hint to fix the text, say it in the message too.

## Behavior

### Width and height

In a form laid out as a column, the field fills the column. The text under it never makes the field wider: long text wraps onto more lines. In a narrower space, the field gets narrower and its text wraps onto more lines; its width can also be set to fit the layout. The field’s height follows its number of lines, and people can drag it taller; it never gets narrower or wider by dragging.

### Keyboard and focus

People reach the field with the Tab key and can type at once. Enter starts a new line instead of sending the form, and Tab moves on to the next field. The focus ring shows after a click too, so it’s always clear where the text goes.

## Content

### Labels

- Name what to write in one or two words: “Message”, “Delivery note”.
- Use sentence case, and no colon or full stop at the end.

### Helper text

- Say only what people can’t tell from the label: “For the courier, up to 200 characters”.
- Don’t repeat the label: “Enter your message” adds nothing.
- Keep it to one sentence.

### Error messages

- Say how to fix the text: “Write at least one sentence, so we can help”, not “Invalid input”.
- Be polite and don’t blame people: name what’s missing, not what they did wrong.

## Related

- TextField: For one short line, such as a name or an email address.
- Select: When people pick one answer from a list.

## Stories

- example: default
