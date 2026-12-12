# Button

Buttons let people take an action: save a form, send a message, confirm a choice or move to the next step.

## Principles

### Says what happens

The label names the action, so people know what will happen before they press it: “Save changes”, not “OK”.

### One clear next step

Each view has one main action that stands out. Everything else steps back, so the next step is easy to find.

### Calm by default

Strong colour is kept for the actions that need it. Most buttons are quieter, so the important ones are noticed.

## What it does

- Starts an action when someone clicks or taps it, or presses Enter or Space while it has keyboard focus.
- Shows clearly when it is hovered, pressed or reached with the keyboard.
- Can be disabled when the action isn’t available yet.
- Can show an icon before or after its label to make the action easier to recognise.

## Anatomy

- container: The clickable area. Its colour shows the button’s emphasis and meaning.
- leading-icon: Optional. An icon before the label that makes the action easier to recognise.
- label: Required. One to three words that name the action.
- trailing-icon: Optional. An icon after the label that hints at what happens next, for example that a menu opens.

## Properties

### appearance

How much the button stands out.

- filled: The main action in a view. Use one per view or section.
- outlined: Secondary actions next to a filled button, such as Cancel next to Save.
- text: Minor or repeated actions, and actions inside other content such as cards or table rows.

### variant

The colour, and what it tells people about the action.

- primary: The main, positive action: save, continue, create.
- neutral: Everyday secondary actions that shouldn’t compete with the primary one.
- destructive: Deleting, or anything that can’t be undone.
- inverse: Only on dark backgrounds, such as banners or dark panels.

### size

How tall the button is. Pick one size for buttons that sit together.

- small: Dense layouts: tables, toolbars, filters.
- medium: Most places. The default.
- large: Prominent actions, and screens used mainly by touch.

## Icons

- leading-icon: Use it when a familiar icon helps people recognise the action, such as a plus for Add. Keep the label: an icon alone is easy to misread.
- trailing-icon: Use it to show what happens next: a chevron when a menu opens, an arrow when the action takes people elsewhere.

## States

- disabled: The action isn’t available: the button looks faded and can’t be pressed. People can’t tell why from the button alone, so say why next to it.
- interaction: Hovered, pressed and focused aren’t options to choose: the button changes on its own as people use it. The focus ring appears only when people use the keyboard.

## Guidance

### The main action

Give each view one filled primary button, for the action most people will take next. When a screen has several independent panels, each panel can have its own.

Put secondary actions next to it as outlined or text buttons, so the main action stays easy to spot.

### Actions that can’t be undone

Use the destructive variant only when something is deleted or can’t be undone. Logging out or cancelling a draft isn’t destructive.

Add a step before anything permanent:

- Start with an outlined or text destructive button where the action lives.
- Ask for confirmation in a dialog that says exactly what will be removed.
- Put the final, filled destructive button in that dialog, next to a neutral way out.

### When an action isn’t available

Prefer to keep the button enabled and explain what’s missing when people press it, for example by highlighting the empty field. A disabled button doesn’t say what to fix.

If the button has to be disabled, say why next to it, in supporting text or a helper message.

### Dark backgrounds

On a dark background, such as a banner or a dark panel, use the inverse variant. It keeps its look in both light and dark mode. Never use inverse buttons on normal, light surfaces.

## Behavior

### Width

A button is as wide as its label and icons, and never narrower than it is tall. It doesn’t stretch to fill its container.

### Long labels

The label stays on one line and doesn’t wrap. Keep labels short; translations can be much longer than the English text, so check layouts with the longest language you support.

### Keyboard and focus

People can reach every button with the Tab key and press it with Enter or Space. The focus ring shows only for keyboard focus, not for mouse clicks.

## Content

### Labels

- Start with a verb that says what happens: Save, Send, Add member, Delete project.
- Keep it to one to three words, and use sentence case: “Add member”, not “Add Member”.
- Be specific when it helps: “Delete project” is clearer than “Delete” in a confirmation dialog.
- Avoid vague words such as OK, Yes or Submit when a specific verb fits.

### Pairs of buttons

- Use matching labels for related actions, such as Save and Cancel, or Keep and Delete.
- Put the main action last, after the secondary one.

## Related

- IconButton: When the action needs only an icon and there’s no room for a label. It always needs an accessible name.
- ButtonGroup: To group related buttons in a row, with the right spacing.
- SplitButton: When there’s one main action and a menu of related ones.
- ToggleButton: To switch something on and off, rather than start an action.
- NavLink: To take people to another page or place. Use a link, not a button, for navigation.

## Stories

- example: filled
- all: all-variants
