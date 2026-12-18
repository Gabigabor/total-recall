# Card

A card groups the content and actions about one subject, such as a report, a project or an order, so people can take it in at a glance.

## What it does

- Holds one subject in a box with a border: an optional title and description, the content, and an optional footer with actions.
- Shows the title as a heading, so people who use a screen reader can jump between cards.
- Fills the width of the space it’s given; set its width from outside, for example with a grid.
- Breaks a long word, such as a link or a name, onto the next line instead of letting it spill out of the card.
- Lets the actions in its footer wrap onto a new row when the card is narrow.

## Anatomy

- container: The box with a border that holds everything else.
- header: The title and the description, one under the other. It is left out when the card has neither.
- title: What the card is about, in a few words. Optional.
- description: A short line under the title, such as a date or a status. Optional.
- content: The main content: text, a list, a picture or other components.
- footer: The actions at the bottom. Optional.
- action: One action in the footer, usually a Button.

## Properties

### size

How much room there is around and between the parts, and how big the text is. Use the same size for every card in a set, and for the buttons in its footer.

- small: Dense layouts with many cards, such as a dashboard.
- medium: Most cards.
- large: A few important cards with room around them, such as a landing page.

## Guidance

### When to use a card

- For one subject that people can scan and act on, in a set of similar subjects: reports, projects, orders.
- Not for a single block of text on a page: a section with a heading is enough.
- Not for a whole form or a long article: the box adds nothing and narrows the content.

### Actions

- Give a card at most two actions, the most important one first.
- Use a filled button for the main action and a text button for the other one.
- Don’t make the whole card a link and also put buttons in it: people can’t tell what a click does.

### Sets of cards

- Keep the cards in a set the same size, so they line up in a grid.
- Use the same parts in every card of a set: if one has a description, give each of them one.

## Behavior

### Width

The card fills the width of the space it’s given and never gets wider. Its height follows its content. A long word, such as a link or a name, breaks onto the next line, and the actions in the footer wrap onto a new row when there isn’t room for them side by side.

### Keyboard and focus

The card itself can’t be focused. People reach the buttons and links inside it with the Tab key, as anywhere else on the page.

## Content

### Title

- Name the subject in one to five words, in sentence case, without a full stop: “Monthly report”.
- Put the most important word first, so people can scan a set of cards.

### Description

- Keep it to one short line: a date, a status or an owner, such as “Updated 2 hours ago”.

## Related

- Button: The actions in the footer.
- Accordion: When people should open only the subjects they need.
- Modal: When the content needs people’s full attention before they go on.

## Stories

- example: with-actions
