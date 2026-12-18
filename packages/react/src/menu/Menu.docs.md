# Menu

A menu is a short list of actions, such as Edit, Duplicate or Delete, that opens from a button.

## What it does

- Opens over the page from a button, under it or above it, and closes when people choose an item, click outside or press Escape.
- Lists Menu Items: actions to run, or options to choose from when only one can be chosen at a time.
- Can group items under a heading, and separate groups with a thin line.
- Can let people choose one item: the chosen item shows a check mark.
- Can open a submenu from an item: the item shows an arrow.
- Is as wide as its longest item, at least as wide as its button, and never wider than its size allows: longer item text is cut off with “…”.

## Anatomy

- container: The surface that holds the items. It opens over the page, with a border around it.
- item: One action or option. The Menu Item page describes it.
- section-header: A heading over a group of items. Optional.
- separator: A thin line between groups of items. Optional.

## Properties

### size

How tall the items are and how big their text is, and how wide the menu can get. Use the size of the button that opens it.

- small: Dense layouts: toolbars, tables, compact panels.
- medium: Most menus.
- large: Screens used mainly by touch.

## Guidance

### When to use a menu

- For actions that don’t need to be on screen all the time, such as the actions of a row in a table.
- Not for the one or two main actions on a screen: show them as buttons, so people see them.
- Not for choosing a value in a form: use a Select, which shows the choice in its field.

### Grouping and order

- Put the most used actions first.
- Group related actions under a heading, and separate groups with a line.
- Put actions that delete something or can’t be undone last, after a line.

### Submenus

- Use a submenu only when a group of items belongs under one item, such as the ways to share.
- Never put a submenu inside a submenu: people lose their way.

## Behavior

### Width

The menu is as wide as its longest item, and at least as wide as the button that opens it. It never gets wider than its size allows: small 320 px, medium 384 px, large 480 px. Longer item text is cut off with “…”, so keep items short. Shown in place, on a page, it fills the space it’s given up to that width.

### Position and scrolling

The menu opens under its button, or above it when there’s no room below. A long menu scrolls.

### Keyboard and focus

When the menu opens, the focus moves into it. The up and down arrow keys move between items, Home and End go to the first and last item, and Enter or Space runs the action. Typing a letter jumps to the first item that starts with it. The right arrow key opens a submenu and the left arrow key closes it. Escape closes the menu, and the focus goes back to the button.

## Content

### Items

- Start an action with a verb: “Edit”, “Duplicate”, “Delete”.
- Keep each item to one to three words, in sentence case, without a full stop.

### Headings

- Name what the group is about in one or two words: “Share”, “Sort by”.

## Related

- MenuItem: The rows of the menu.
- Select: When people choose a value for a form field.
- Popover: For other content that opens over the page, such as a short form.

## Stories

- example: with-trigger
