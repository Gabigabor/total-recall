# Layout

Every Total Recall page sits on one layout grid that adapts to the screen, and everything on it is spaced from one scale. Components don’t follow the screen: they adapt to the space they’re given.

{tab Overview}

## How layout works

- **Smallest screen first.** A layout is designed for a phone first, then changes from a breakpoint up as the screen gets wider. Anything that doesn’t change carries on to the larger screens.
- **One grid.** 4 columns on small screens, 8 on tablets and 12 on desktops, with a gutter between the columns and a margin on each side of the page. The Grid tab shows it at each size.
- **Components fit their space, not the screen.** A card in a narrow sidebar and the same card in the main column each lay out for the width they get, so a component works wherever you put it.
- **One spacing scale.** The gaps between things come from seven steps, from none to 32 px, the same on every screen.
- **From the code.** The tables and pictures on this page are built from the code’s values, so they match what’s built.

## Spacing

Inside a section, a Stack puts items in a row or a column with an even gap: a form’s fields, a row of buttons, the content of a card. Space items with the Stack’s gap, not with space around each item, so the gaps stay even. The gaps are the same on every screen size: they don’t change at the breakpoints.

{layout spacing}

Use small gaps for things that belong together and larger ones between groups, so the spacing shows what goes with what.

## Do’s and don’ts

- Do: Space a group of items with one gap from the scale. {design Layout / Do 2}
- Don’t: Pick each gap by eye: uneven gaps make items look grouped when they aren’t. {design Layout / Don't 2}

{tab Grid}

## Breakpoints and the grid

Each row starts at a screen width and holds until the next one. The margins and gutters change in steps, at each breakpoint, and stay the same between two. Only the columns get wider as the window grows.

{layout breakpoints}

{design Layout / Grid}

A page’s content is never wider than 1280 px. On wider screens it stays in the middle, and the space on both sides grows.

## Page width

The Container sets how wide a page’s content is:

- **Contained,** the default: the page margins, at most 1280 px wide, centred. For most pages.
- **Full:** the page margins, but no maximum width. For wide tools, tables and dashboards.
- **Bleed:** edge to edge, without margins. For a large image, a map or a coloured band. Put a contained Container inside it for any text, so the text still lines up with the rest of the page.

{design Layout / Page width}

## Columns

Content sits on the grid’s columns. Each block spans a number of columns, and the span can change at each breakpoint: a card can take all 4 columns on a phone, 4 of 8 on a tablet and 3 of 12 on a desktop. The gaps between the blocks are the grid’s gutters.

{design Layout / Spans}

## Do’s and don’ts

- Do: Place content on the grid’s columns. {design Layout / Do 1}
- Don’t: Place content by eye: edges that almost line up look like a mistake. {design Layout / Don't 1}

{tab Accessibility}

## Content that reflows

Under WCAG (success criterion 1.4.10, Reflow), a page must work at a width of 320 px without scrolling sideways. Only content that needs both directions, such as a data table or a map, may scroll. That width is not only phones: a desktop browser zoomed to 400% shows the same width.

- **Total Recall layouts start from the smallest screen,** so they already work at 320 px: on small screens, columns stack one under the other.
- **Breakpoints follow the text size people set.** When someone makes their text larger, the page switches to the layout that fits it.
- **Design every page for the smallest screen too,** not only for a desktop.

- Do: Stack columns on a small screen, in the order people read them. {design Layout / Do 3}
- Don’t: Keep columns side by side on a small screen: they run off the edge and need scrolling sideways. {design Layout / Don't 3}

## Reading order

Screen readers and keyboards move through a page in the order it is built, not the order it looks. Under WCAG (success criteria 1.3.2, Meaningful Sequence, and 2.4.3, Focus Order), the two must tell the same story. Keep the visual order the same as the reading order at every breakpoint: when columns stack on a small screen, they stack in the order people read them. Where the order isn’t obvious, number it in the handoff.

## Line length

Lines of body text are easiest to read at about 60 to 80 characters (see [Typography](https://total-recall.zeroheight.com/styleguide/s/121484/p/06a69e)). WCAG’s enhanced level (success criterion 1.4.8) asks for no more than 80. On wide screens, let text span part of the grid, not all 12 columns.

- Do: On a wide screen, let text span part of the grid. {design Layout / Do 4}
- Don’t: Run text across all 12 columns: long lines are hard to follow from one to the next. {design Layout / Don't 4}

## Room to grow

People make text larger, translations make it longer, and some people add space between lines and letters. Let every area grow in height with its content, and use the grid and the gaps to place things, not fixed heights.

## What the system checks for you

- **Only the layout’s breakpoints.** Pages switch layout only at the breakpoints above, and components only at their own set of widths. The check on every change to the code fails on any other width.
- **Components follow their space.** Only the layout components may look at the screen size. Every other component adapts to its space, and the check fails if one doesn’t.
- **Everything else is yours to check:** the reading order, a small-screen design for every page, and how wide text runs.
