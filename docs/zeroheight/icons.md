# Icons

Total Recall uses one set of line icons. Each icon is named for what it does, such as delete, search or close. Pick an icon by its meaning, and it looks and works the same wherever it’s used.

{tab Overview}

## How the icons work

- **Pick by meaning, not by look.** Every icon has a name for its job. Designs and components use that name, so the whole set could be swapped for another one later without changing a single design.
- **The component sets the size.** An icon has no size of its own: the component it sits in decides. Small components draw their icons at 16 px, medium ones at 20 px and large ones at 24 px.
- **The label’s colour.** An icon takes the colour of the text it sits with, its disabled colour included. It never gets a colour of its own.
- **The same names everywhere.** In Figma each icon is a component named Icon, then its name, such as Icon/delete. The code uses the same names.
- **From the code.** The icons on this page are the components of the Figma library, built from the code’s icon set, so they match what’s built.

## The icons

Each icon is made for one job, the one its name says. Use it for that job only, so people learn what it means.

### Navigation

{icons Navigation}

### Actions

{icons Actions}

### Status

{icons Status}

### Form fields

{icons Form fields}

## When an icon is missing

Ask for it. A new icon gets a name for its meaning and is added to the code, the Figma library and this page at the same time. Don’t draw your own, and don’t bring one in from another set: it won’t match the others, and it won’t follow when the set changes.

## Where the icons come from

The set is [Remix Icon](https://remixicon.com), under the Remix Icon License. Using the icons in products and in this design system is allowed. Selling them on their own, or using one as a logo, is not.

## Do’s and don’ts

- Do: Use the icon made for the job: the bin deletes. {design Icons / Do 1}
- Don’t: Pick an icon for its look: a cross closes, it doesn’t delete. {design Icons / Don't 1}
- Do: Draw an icon in the colour of its label. {design Icons / Do 2}
- Don’t: Give an icon a colour of its own: it pulls the eye away from the label, and people read meaning into colour. {design Icons / Don't 2}

{tab Accessibility}

## Icons need words

Not everyone recognises an icon, and a screen reader can’t describe a picture. So every icon that means something comes with words:

- **Next to text,** an icon says the same thing as its label, so screen readers skip it and read the label.
- **On its own,** in an Icon Button, the button always has a name that screen readers read out, such as “Delete”. Put that name in the handoff.
- **For a status,** an error, warning or success icon always comes with a message that says what happened and what to do.

- Do: Show an error with a message next to its icon. {design Icons / Do 3}
- Don’t: Show an error with an icon alone: people have to guess what went wrong, and screen readers say nothing. {design Icons / Don't 3}

## Icons that only decorate

An icon is decorative when it says nothing the words next to it don’t already say, such as the download icon in a Download button. Under WCAG (success criterion 1.1.1, Non-text Content), screen readers and other assistive technology must be able to skip a decorative image, so people hear the words once, without noise.

- **Total Recall does this for you.** An icon without a name is hidden from screen readers, and buttons always hide their icons, because the label says the same.
- **Don’t give a decorative icon a name.** Screen readers would read it as well as the label: “Download, Download”. In the handoff, mark it as decorative.
- **Decorative means it adds nothing.** If an icon is the only place something is said, such as a status or an icon-only action, it isn’t decorative: it needs words (see above).
- **No contrast minimum.** WCAG’s 3:1 for icons doesn’t apply to decorative ones, but in Total Recall they take their label’s colour anyway.

## Big enough to tap

A bare icon is a small target, easy to miss with a finger. Put every icon people click or tap in an Icon Button: it gives the icon a target of its own, hover and pressed states, and a focus ring for keyboard users. Medium (32 px) and Large (44 px) Icon Buttons are the easiest to tap on a touch screen.

- Do: Put icons people tap in Icon Buttons, with space between them. {design Icons / Do 4}
- Don’t: Make bare icons clickable: they are small, close together and easy to miss. {design Icons / Don't 4}

## Contrast

Icons that carry meaning must stand out from what is behind them: at least 3:1, under WCAG, the web accessibility guidelines. Icons take their label’s colour, and label colours are checked for 4.5:1, so an icon in a component passes too.

## What the system checks for you

- **Label colours are checked,** in both modes, so icons that follow them are always readable.
- **Every name has an icon.** If the icon set is ever swapped, the check on every change fails for any name the new set can’t draw.
- **Everything else is yours to check:** that each icon is used for its job, and that every icon that means something comes with words.
