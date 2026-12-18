# Modal

A modal asks people to finish a short task or make a decision before they go on, such as confirming a delete. It opens over the page, and the page can’t be used until it closes.

## What it does

- Opens in the middle of the screen, over a dimmed backdrop, when people press a button.
- Shows a title, the content and an optional footer with actions.
- Keeps the keyboard inside it while it’s open, and puts the focus back on the button that opened it when it closes.
- Closes with its close button, the Escape key or a click on the backdrop, unless people must answer it first.
- Never gets wider or taller than the screen: on a phone it keeps a margin from the edges, and long content scrolls inside it while the title and the actions stay in place.
- Breaks a long word, such as a link or a name, onto the next line instead of letting it spill out of the dialog.

## Anatomy

- scrim: The dimmed backdrop over the page. It exists only in the app, so it isn’t part of the Figma component.
- container: The box that holds everything else.
- header: The title and the close button, side by side.
- title: The question or the task, in a few words.
- close: The button that closes the modal. It shows only when people may close it without answering.
- content: A short explanation, or a few fields.
- footer: The actions at the bottom. Optional.
- action: One action in the footer, usually a Button.

## Properties

### size

How wide the modal is. It never gets wider than the screen.

- small: A short question with two actions, such as a confirmation.
- medium: Most modals.
- large: A short form or a few lines of content that need more room.

### isDismissable

Whether people may close the modal without answering it.

- true: People can close it with the close button, the Escape key or a click on the backdrop. Use it for a task people may leave.
- false: There’s no close button, and only the actions in the footer close it. Use it for a decision people must make, and always give them a way out, such as Cancel.

## Guidance

### When to use a modal

- For a short task or a decision that must be finished before people go on, such as confirming a delete or renaming a file.
- Not for long forms or content people need to compare with the page: use a side sheet or a page.
- Not for a message that needs no answer: use a toast or an alert.

### Actions

- Name the actions after what they do, such as Delete and Keep, not Yes and No.
- Put the main action last, at the end of the footer, and Cancel before it.
- Give a modal at most two or three actions.

### One at a time

- Don’t open a modal from another modal. Finish or close the first one, or move the task to a page.

## Behavior

### Size on screen

The modal has a fixed width for each size and keeps a margin from the edges of the screen; on a narrow screen it gets narrower. Its height follows its content. When the content is taller than the screen, it scrolls inside the modal, and the title and the actions stay where they are.

### Keyboard and focus

When the modal opens, the focus moves into it, and the Tab key moves only between the controls inside it. The Escape key closes a modal people may close without answering. When it closes, the focus goes back to the button that opened it.

### Screen readers

The title names the modal. A modal for a decision that interrupts, such as confirming a delete, can be set up as an alert, so screen readers announce it at once.

## Content

### Title

- Ask the question or name the task in a few words, in sentence case: “Delete project?”, “Rename file”.
- End a question with a question mark.

### Content

- Say what will happen and whether it can be undone, in one or two short sentences.
- Don’t repeat the title.

### Actions

- Use a verb that matches the title: “Delete project?” is answered with Delete.

## Related

- Button: Opens the modal, and holds its actions in the footer.
- IconButton: The close button.
- SideSheet: When the task is longer or people need to see the page beside it.
- Popover: When the content belongs to one control and doesn’t need to block the page.
- Card: When the content can stay on the page.

## Stories

- example: dismissable
