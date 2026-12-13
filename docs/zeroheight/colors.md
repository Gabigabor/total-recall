# Colors

Every colour in Total Recall is named for its role: a main action, an error, a page background, a line of text. Each one has a Light and a Dark value, so a design changes theme without picking new colours.

## How the colours work

- **Pick by role, not by look.** Use the colour named for what the thing does. The shade behind a role can change, as primary could move from violet to another hue, and every design that uses the role follows.
- **Every background has its text colour.** Text and icons on a colour use its own “on” colour, which is chosen and checked for contrast. You never have to judge contrast by eye.
- **Light and Dark.** These tables show the Light theme. [Storybook](https://gabigabor.github.io/total-recall/?path=/story/foundation-tokens--colors) shows every colour in both themes, side by side.
- **From the code.** The values on this page come from the code’s token files, so they match what’s built.

## Primary colors

Primary is for the main action on a screen: the main button, an active toggle, a selected indicator. It is violet today.

Every colour group (primary, both accents and the four status colours) has the same eight colours:

- **Default:** the main colour.
- **Lighter** and **Darker:** next to Default, for a softer or a stronger fill, line or text. In Dark mode they swap, so hover and pressed still move the same way.
- **Subtle, Subtler** and **Subtlest:** faint tints, from a selected container to a large tinted area. In Dark mode they become dark tints, so they still read as quiet.
- **On primary:** text and icons on Default, Lighter and Darker.
- **On primary subtle:** text and icons on the three tints.

{tokens colors.primary}

## Secondary colors

Two accent colours add emphasis next to primary. Accent 1 (indigo) is for secondary emphasis, such as links, badges and highlights. Accent 2 (rose) is for promotions and decorative highlights. They are ready for designs; no component uses them yet.

### Accent 1

{tokens colors.accent.1}

### Accent 2

{tokens colors.accent.2}

## Status colors

Status colours carry meaning: something went wrong, needs attention, worked, or is worth knowing. Use them only for that meaning, never as decoration, and always with words or an icon, so the message doesn't depend on colour alone.

### Error

For errors and destructive actions, such as deleting. Its Default is one step darker than the other groups, so white text on it stays readable.

{tokens colors.semantic.error}

### Warning

For warnings and anything that needs caution.

{tokens colors.semantic.warning}

### Success

For success and confirmation.

{tokens colors.semantic.success}

### Info

For information and notices.

{tokens colors.semantic.info}

## Neutrals

Neutrals are the backgrounds, text and lines most of a screen is made of.

### Surfaces

Backgrounds, from the page itself to the panels on top of it:

- **Default:** the page and app background.
- **Subtle:** slightly set back: sidebars, section bands, table stripes.
- **Muted:** secondary containers: input fields, code blocks, grouped content.
- **Strong:** the strongest neutral: loading placeholders, slider and progress tracks, selected rows.
- **Inverse:** dark in Light mode and light in Dark mode: tooltips, snackbars, inverse buttons.
- **Overlay:** panels that open over the page: dialogs, side sheets, popovers and menus.

{tokens colors.surface}

### Text and icons

Text and icons on every surface except Inverse:

- **Default:** main text and icons.
- **Subtle:** secondary text: descriptions, captions, details.
- **Muted:** placeholders and helper text.
- **Brand:** brand-coloured text and icons, such as a highlight or a price. Not on primary backgrounds: use On primary there.
- **Inverse:** text and icons on the Inverse surface, and only there.

{tokens colors.surface.on-surface}

### Borders

- **Subtle:** dividers, and card outlines on the page background.
- **Default:** the standard line for inputs, cards and dividers.
- **Strong:** a line that needs more emphasis.
- **Bold:** the strongest neutral line, for checkboxes, radio buttons and selected outlines that must stand out clearly (3:1 contrast).

{tokens colors.border}

### Focus ring

The outline that shows which element has keyboard focus. It is the same colour on every interactive component.

{tokens colors.focus-ring}

## Interaction states

Hover, focus, selected and pressed are not separate colours. They are a see-through layer placed on top of a component’s own colour, so one set works for every colour: black at 5% (hover), 10% (focus and selected) and 20% (pressed) in Light mode, and white in Dark mode. On the Inverse surface the layer is mirrored: white in Light mode, black in Dark mode.

Every disabled element uses the same 25% see-through colour, for its background, its border and its text, so disabled looks the same on any background.

The backdrop behind dialogs and modal side sheets is black at 50%, in both modes.

These see-through colours are left out of the tables above, because zeroheight can’t show transparency yet and would draw them solid. Storybook shows them as they are.

## Accessibility

- **Text on a colour is checked.** Each “on” colour is white or near-black, whichever contrasts better with its group’s Default, and it must reach 4.5:1. The check runs on every change to the code.
- **Text on surfaces is checked.** Default, Subtle and Brand text reach 4.5:1 on the Default, Subtle, Muted and Overlay surfaces, in both modes. This is checked on every change too.
- **Muted text is the exception.** It falls short of 4.5:1 on some surfaces, so keep it for placeholders and helper text, never for anything people must read to get the task done.

- Do: Use a colour’s own “on” colour for text and icons on it.
- Don’t: Put text in a status colour or a brand colour on a coloured background: the contrast isn’t checked there.
- Do: Pair a status colour with words or an icon, so the meaning doesn’t rely on colour.
- Don’t: Use a status colour for decoration: people read meaning into red and green.
