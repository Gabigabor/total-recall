# Colors

Every colour in Total Recall is named for its role: a main action, an error, a page background, a line of text. Each one has a Light and a Dark value, so a design changes theme without picking new colours.

{tab Overview}

## How the colours work

- **Pick by role, not by look.** Use the colour named for what the thing does. The shade behind a role can change, as primary could move from violet to another hue, and every design that uses the role follows.
- **Every background has its text colour.** Text and icons on a colour use the text colour made for it, which is chosen and checked for contrast. You never have to judge contrast by eye.
- **Light and Dark.** Every swatch on this page shows both themes. The “Aa” on a swatch is drawn in the text colour that belongs on it.
- **From the code.** The swatches are built in Figma from the code’s colour values, so they match what’s built.

## The colour scale

All colour scales share the same eight steps. Each step has the same job in every scale, so once you know one scale, you know them all.

### Default

The group’s main colour, and the one to reach for first: a fill, an icon or a border. It stays the same shade in Light and Dark mode. Text and icons on it use the group’s On colour.

### Lighter and Darker

Close neighbours of Default, for a fill, line or text that needs to be a little softer (Lighter) or stronger (Darker) next to it. In Dark mode the two swap shades, so Darker still stands out more from the dark page and Lighter less. Text and icons on them use the group’s On colour, like on Default.

### Subtle, Subtler and Subtlest

Faint tints of the group, for backgrounds only, never for text:

- **Subtle:** the strongest tint, for a selected or emphasised container.
- **Subtler:** for banners, alerts and tags.
- **Subtlest:** the faintest, for large tinted areas.

In Dark mode they turn into dark tints, so they stay quiet on a dark page. Text and icons on them use the group’s On subtle colour.

### On colour (On primary, On error…)

The text and icon colour for the group’s Default, Lighter and Darker, and only for those. It is white or near-black, whichever contrasts better with Default, and it must reach a contrast of 4.5:1. The code checks this on every change: if a group’s Default changes, the check fails until its On colour follows. Never use it on page backgrounds or on another group’s colour.

### On subtle colour (On primary subtle, On error subtle…)

The text and icon colour for the group’s three tints, and only for those. It is a dark shade of the group in Light mode and a light shade in Dark mode, so text on a tint keeps the group’s colour while staying readable.

## Primary colors

Primary is the main colour of the system, violet today. It marks the most important action on a screen and shows what is on or selected: the main button, an active toggle, a selected indicator. Keep it for those, so the main action stands out.

Brand-coloured text on page backgrounds, such as a highlight or a price, uses the Brand text colour (under Neutrals), not a primary shade. It comes from the same palette as primary, in the shade that stays readable on every background.

{design Colors / Primary}

## Secondary colors

Two accent colours add emphasis next to primary, never in its place: the main action is always primary. Both follow the colour scale above.

### Accent 1

Indigo, for secondary emphasis: links, badges and highlights that should stand out, but less than primary.

{design Colors / Accent 1}

### Accent 2

Rose, for promotions, sale badges and decorative highlights. It is not a semantic colour: for an error use Error, even where the two look alike.

{design Colors / Accent 2}

## Semantic colors

Semantic colours carry meaning: something went wrong, needs attention, worked, or is worth knowing. Use them only for that meaning, never as decoration, and always with words or an icon, so the message doesn’t depend on colour alone. Each follows the colour scale above.

### Error

For errors, and for actions that destroy something, such as deleting. Its Default is one shade darker than the other groups’, so white text on it stays readable.

{design Colors / Error}

### Warning

For warnings: something needs attention or care before going on.

{design Colors / Warning}

### Success

For success: something is done or confirmed.

{design Colors / Success}

### Info

For neutral information and notices. The focus ring is blue too, but it has its own colour: never use Info to show focus.

{design Colors / Info}

## Neutrals

Neutrals are the backgrounds, text and lines most of a screen is made of. They have no colour scale: each one has its own job.

### Surfaces

Backgrounds, from the page itself to the panels on top of it. Text and icons on them use the text colours below.

- **Default:** the page and app background.
- **Subtle:** slightly set back: sidebars, section bands, table stripes.
- **Muted:** secondary containers: input fields, code blocks, grouped content.
- **Strong:** the strongest neutral: loading placeholders, slider and progress tracks, selected rows.
- **Overlay:** panels that open over the page: dialogs, side sheets, popovers and menus.
- **Inverse:** dark in Light mode and light in Dark mode, for tooltips, snackbars and inverse buttons. It has its own text colour (Inverse) and its own mirrored interaction states.

{design Colors / Surfaces}

### Text and icons

Text and icon colours for the surfaces above:

- **Default:** main text and icons.
- **Subtle:** secondary text: descriptions, captions, details.
- **Muted:** placeholders and helper text only (see Accessibility).
- **Brand:** brand-coloured text and icons, such as a highlight or a price. Not on primary colours: use On primary there.
- **Disabled:** text and icons of anything disabled. See-through, so it looks the same on any background.
- **Inverse:** text and icons on the Inverse surface, and only there.

{design Colors / Text}

### Borders

Lines around and between things, from quiet to strong. The swatches draw them thicker than they are, so they’re easy to see.

- **Subtle:** dividers, and card outlines on the page background.
- **Default:** the standard line for inputs, cards and dividers.
- **Strong:** a line that needs more contrast than Default.
- **Bold:** the strongest neutral line, for checkboxes, radio buttons and selected outlines that must stand out clearly (3:1 contrast).
- **Disabled:** the outline of anything disabled. See-through, like the disabled text colour.
- **Focus ring:** the outline that shows which element has keyboard focus. It is one colour for every interactive component, drawn just outside it.

{design Colors / Borders}

## Interaction states

Hover, focus, selected and pressed are not separate colours. They are a see-through layer placed on top of a component’s own colour, so one set works for every colour: black at 5% (hover), 10% (focus and selected) and 20% (pressed) in Light mode, and white in Dark mode. On the Inverse surface the layer is mirrored: white in Light mode, black in Dark mode.

Disabled works differently: it replaces the component’s colour instead of covering it. Every disabled element uses the same 25% see-through colour for its background, its outline and its text, so disabled looks the same everywhere.

The backdrop behind dialogs and modal side sheets is black at 50%, in both modes.

{design Colors / States}

## Do’s and don’ts

- Do: Use a colour’s own On colour for text and icons on it. {design Colors / Do 1}
- Don’t: Put text in a semantic colour or a brand colour on a coloured background: the contrast isn’t checked there. {design Colors / Don't 1}
- Do: Pair a semantic colour with words or an icon, so the meaning doesn’t rely on colour. {design Colors / Do 2}
- Don’t: Use a semantic colour for decoration: people read meaning into red and green. {design Colors / Don't 2}

{tab Accessibility}

## Never rely on colour alone

Colour can support a message, but it can never be the only way to tell it. About 1 in 12 men and 1 in 200 women see some colours differently, and anyone can miss a colour on a dim screen, in bright sunlight or on a black and white print. If the meaning disappears when the colour does, people miss it.

Whenever colour means something, say it a second way too:

- **Words:** a message, a label or a status name, such as “Failed” next to a red dot.
- **An icon or a shape:** an error icon next to an error message, a check mark for done.
- **Position or weight:** the selected tab is underlined, not only recoloured; a link in running text is underlined.

Check a design by looking at it in greyscale: everything it says should still be clear.

- Do: Show an error with a message and an icon, not only a red outline. {design Colors / Do 3}
- Don’t: Mark an error with a red outline alone: people who don’t see the red miss the error. {design Colors / Don't 3}
- Do: Give every status a name, such as Paid, Pending or Failed, next to its colour. {design Colors / Do 4}
- Don’t: Show a status with a coloured dot alone: green, amber and red can look the same. {design Colors / Don't 4}

## Contrast

Text and the parts of a control people need to see must stand out from what is behind them. The levels follow WCAG, the web accessibility guidelines:

- **Text:** at least 4.5:1 against its background. Large text (24 px and up, or 19 px and up in bold) needs 3:1.
- **Controls, their states and meaningful icons:** at least 3:1 against what is next to them, such as a checkbox’s outline against the page. Use the Bold border where an outline is the only thing that shows a control.
- **Disabled elements** don’t need to reach these levels, but they must still look disabled, and the reason they are disabled should be clear from the words around them.

## Focus

People who use a keyboard need to see where they are. Every interactive component shows the focus ring when it is reached with the keyboard. Never hide it, and never replace it with a colour change alone.

## What the system checks for you

- **Text on a colour is checked.** Each On colour is white or near-black, whichever contrasts better with its group’s Default, and it must reach 4.5:1. The check runs on every change to the code.
- **Text on surfaces is checked.** Default, Subtle and Brand text reach 4.5:1 on the Default, Subtle, Muted and Overlay surfaces, in both modes. This is checked on every change too.
- **Muted text is the exception.** It falls short of 4.5:1 on some surfaces, so keep it for placeholders and helper text, never for anything people must read to get the task done.
- **Everything else is yours to check:** how colours are combined in a design, and whether each message also comes across without colour.
