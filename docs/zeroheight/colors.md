# Colors

Every colour in Total Recall is named for its role: a main action, an error, a page background, a line of text. Each one has a Light and a Dark value, so a design changes theme without picking new colours.

## How the colours work

- **Pick by role, not by look.** Use the colour named for what the thing does. The shade behind a role can change, as primary could move from violet to another hue, and every design that uses the role follows.
- **Every background has its text colour.** Text and icons on a colour use the text colour made for it, which is chosen and checked for contrast. You never have to judge contrast by eye.
- **Light and Dark.** Every swatch on this page shows both themes. The “Aa” on a swatch is drawn in the text colour that belongs on it.
- **From the code.** The swatches are drawn from the code’s colour values, so they match what’s built.

## The colour scale

Primary, both accents and the four status colours share one scale of eight colours. Each step has the same job in every group, so once you know the scale, you know every group.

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

![Primary colours, Light and Dark](docs/zeroheight/images/colors-primary.svg){full}

## Secondary colors

Two accent colours add emphasis next to primary, never in its place: the main action is always primary. Both follow the colour scale above.

### Accent 1

Indigo, for secondary emphasis: links, badges and highlights that should stand out, but less than primary.

![Accent 1 colours, Light and Dark](docs/zeroheight/images/colors-accent-1.svg){full}

### Accent 2

Rose, for promotions, sale badges and decorative highlights. It is not a status colour: for an error use Error, even where the two look alike.

![Accent 2 colours, Light and Dark](docs/zeroheight/images/colors-accent-2.svg){full}

## Status colors

Status colours carry meaning: something went wrong, needs attention, worked, or is worth knowing. Use them only for that meaning, never as decoration, and always with words or an icon, so the message doesn’t depend on colour alone. Each follows the colour scale above.

### Error

For errors, and for actions that destroy something, such as deleting. Its Default is one shade darker than the other groups’, so white text on it stays readable.

![Error colours, Light and Dark](docs/zeroheight/images/colors-error.svg){full}

### Warning

For warnings: something needs attention or care before going on.

![Warning colours, Light and Dark](docs/zeroheight/images/colors-warning.svg){full}

### Success

For success: something is done or confirmed.

![Success colours, Light and Dark](docs/zeroheight/images/colors-success.svg){full}

### Info

For neutral information and notices. The focus ring is blue too, but it has its own colour: never use Info to show focus.

![Info colours, Light and Dark](docs/zeroheight/images/colors-info.svg){full}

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

![Surface colours, Light and Dark](docs/zeroheight/images/colors-surfaces.svg){full}

### Text and icons

Text and icon colours for the surfaces above:

- **Default:** main text and icons.
- **Subtle:** secondary text: descriptions, captions, details.
- **Muted:** placeholders and helper text only (see Accessibility).
- **Brand:** brand-coloured text and icons, such as a highlight or a price. Not on primary colours: use On primary there.
- **Disabled:** text and icons of anything disabled. See-through, so it looks the same on any background.
- **Inverse:** text and icons on the Inverse surface, and only there.

![Text and icon colours, Light and Dark](docs/zeroheight/images/colors-text.svg){full}

### Borders

Lines around and between things, from quiet to strong. The swatches draw them thicker than they are, so they’re easy to see.

- **Subtle:** dividers, and card outlines on the page background.
- **Default:** the standard line for inputs, cards and dividers.
- **Strong:** a line that needs more contrast than Default.
- **Bold:** the strongest neutral line, for checkboxes, radio buttons and selected outlines that must stand out clearly (3:1 contrast).
- **Disabled:** the outline of anything disabled. See-through, like the disabled text colour.
- **Focus ring:** the outline that shows which element has keyboard focus. It is one colour for every interactive component, drawn just outside it.

![Border colours, Light and Dark](docs/zeroheight/images/colors-borders.svg){full}

## Interaction states

Hover, focus, selected and pressed are not separate colours. They are a see-through layer placed on top of a component’s own colour, so one set works for every colour: black at 5% (hover), 10% (focus and selected) and 20% (pressed) in Light mode, and white in Dark mode. On the Inverse surface the layer is mirrored: white in Light mode, black in Dark mode.

Disabled works differently: it replaces the component’s colour instead of covering it. Every disabled element uses the same 25% see-through colour for its background, its outline and its text, so disabled looks the same everywhere.

The backdrop behind dialogs and modal side sheets is black at 50%, in both modes.

![Interaction states on the primary colour, Light and Dark](docs/zeroheight/images/colors-states.svg){full}

## Accessibility

- **Text on a colour is checked.** Each On colour is white or near-black, whichever contrasts better with its group’s Default, and it must reach 4.5:1. The check runs on every change to the code.
- **Text on surfaces is checked.** Default, Subtle and Brand text reach 4.5:1 on the Default, Subtle, Muted and Overlay surfaces, in both modes. This is checked on every change too.
- **Muted text is the exception.** It falls short of 4.5:1 on some surfaces, so keep it for placeholders and helper text, never for anything people must read to get the task done.

- Do: Use a colour’s own On colour for text and icons on it.
- Don’t: Put text in a status colour or a brand colour on a coloured background: the contrast isn’t checked there.
- Do: Pair a status colour with words or an icon, so the meaning doesn’t rely on colour.
- Don’t: Use a status colour for decoration: people read meaning into red and green.
