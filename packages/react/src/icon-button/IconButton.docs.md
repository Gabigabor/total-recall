# IconButton

Icon buttons let people take an action with a single icon, where there’s no room for a label: in toolbars, table rows, cards and inside fields.

## What it does

- Starts an action when someone clicks or taps it, or presses Enter or Space while it has keyboard focus.
- Shows only an icon. Its name, read out by screen readers, comes from its aria-label.
- Shows clearly when it is hovered, pressed or reached with the keyboard.
- Can be disabled when the action isn’t available yet.
- Takes its appearance, variant and size from a Button Group it sits in, unless it sets its own.

## Anatomy

- container: The clickable, square area. Its colour shows the button’s emphasis and meaning.
- icon: Required. The icon that shows the action.

## Properties

### appearance

How much the button stands out.

- filled: An important action that has to be found quickly. Use it sparingly.
- outlined: Actions next to outlined buttons, or where a text button would be too easy to miss.
- text: Most icon buttons: toolbars, table rows, cards and inside fields.

### variant

The colour, and what it tells people about the action.

- primary: A positive action that stands out, such as Add.
- neutral: Everyday actions that shouldn’t compete with the rest of the view. The usual choice for toolbars.
- destructive: Deleting, or anything that can’t be undone.
- inverse: Only on dark backgrounds, such as banners or dark panels.

### size

How big the square button is. Pick one size for buttons that sit together.

- xsmall: Inside small fields only.
- small: Dense layouts: tables, toolbars, filters, and inside medium fields.
- medium: Most places.
- large: Prominent actions, and screens used mainly by touch.

## Icons

- icon: Pick an icon people already know for the action, such as a plus for Add or a bin for Delete. If no icon says it clearly, use a Button with a label instead.

## States

- disabled: The action isn’t available: the button looks faded and can’t be pressed. People can’t tell why from the button alone, so say why next to it.
- interaction: Hovered, pressed and focused aren’t options to choose: the button changes on its own as people use it. The focus ring appears only when people use the keyboard.

## Guidance

### When to use an icon button

Use it for frequent, well-known actions where space is tight, and where the same action repeats, such as in every row of a table.

Use a Button with a label instead for the main action of a view, and for actions people don’t already recognise by their icon.

### Inside fields

A button inside a field, such as a clear or show-password button, is always one size smaller than the field: extra small in a small field, small in a medium field.

### On dark backgrounds

On a dark background, such as a banner or a dark panel, use the inverse variant. It keeps its look in both light and dark mode. Never use inverse buttons on normal, light surfaces.

## Behavior

### Shape

An icon button is always square: as wide as it is tall. The icon sits in the middle and grows with the size.

### In a Button Group

In a Button Group the group sets the appearance, variant and size of its buttons. An icon button that sets its own keeps it.

### Keyboard and focus

People can reach every icon button with the Tab key and press it with Enter or Space. The focus ring shows only for keyboard focus, not for mouse clicks.

## Content

### The aria-label

- Every icon button needs an aria-label: the words a screen reader says instead of the icon.
- Name the action with a verb, as on a Button: “Add item”, “Delete row”, “Clear search”.
- Use sentence case, and keep it short.
- Say what it acts on when the same icon appears several times on a screen: “Delete invoice 1024”, not only “Delete”.

## Related

- Button: For the main action of a view, and whenever the action needs words to be clear.
- ButtonGroup: To group related buttons in a row, with the right spacing.
- ToggleButton: To switch something on and off, rather than start an action.

## Stories

- example: filled
