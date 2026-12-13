# Typography

Total Recall uses one typeface and fifteen text styles, in five roles: Display, Headline, Title, Body and Label. Each role comes in three sizes. Pick a style by what the text does, and its size, weight and line height come with it.

{tab Overview}

## How the type works

- **Pick by role, not by size.** A page heading uses a Headline style, a paragraph a Body style, a button a Label style. If the sizes change one day, every design that uses the role follows.
- **A text style is all or nothing.** It sets the font, size, line height, weight and letter spacing together. Apply the whole style, and never change its size or weight on its own. If no style fits, ask for a new one.
- **The same names everywhere.** In Figma the styles sit in one folder per role (Headline, then Large, Medium and Small), and the code uses the same names.
- **Colour comes separately.** A text style has no colour of its own: text takes its colour from the text colours on the [Colors](https://total-recall.zeroheight.com/styleguide/s/121484/p/919449) page.
- **From the code.** The text styles on this page are the ones in the Figma library, built from the code’s values, so they match what’s built.

## Typeface

Source Sans Pro, an open-source sans serif with clear, open letters that stay readable at small sizes. It covers the accented letters of Hungarian and other European languages.

Total Recall uses two weights: Regular for running text and large display lines, Semibold for headings, titles and labels.

## The type scale

Every role has a Large, a Medium and a Small size. Each style below is drawn live, with its size, line height and weight.

The sizes are px in Figma. In the product they follow the text size people set in their browser, so the whole scale grows when someone needs larger text (see Accessibility).

### Display

The largest text, for short hero and marketing lines. Use it sparingly: at most once on a screen, and never inside a component.

{text-styles Display: Remember everything}

### Headline

Page and section headings. Each page has one Headline Large, its main heading. Headline Medium and Small are for the sections below it.

{text-styles Headline: Account settings}

### Title

Headings inside components and smaller areas: cards, dialogs, side sheets, alerts and list groups. Components set their own title style: a dialog uses Title Large, an alert Title Small, and a card matches its title to its Size.

{text-styles Title: Billing details}

### Body

Running text and the text people read or type: paragraphs, descriptions, the value in a field, helper text. Use Body Medium for most text, Body Large for long reading and Body Small for secondary text and hints.

Fields and pickers match their Body style to their own Size: a medium text field shows its value in Body Medium.

{text-styles Body: Your plan renews on 1 March. We’ll email you a reminder a week before.}

### Label

Short, emphasised text on controls: buttons, tabs, navigation links and the labels above fields. Keep it to a few words, as Label styles aren’t made for text that wraps. Controls match it to their own Size: a medium button uses Label Medium.

{text-styles Label: Save changes}

## Using the styles together

A screen reads from the top down, from large to small. The page heading is the largest text, sections come next, then the text in them, and the controls have their own Label style.

{design Typography / Hierarchy}

- **Go down the scale in order.** One Headline Large per page, then smaller headlines and titles for what sits inside. Don’t skip a level or pick a style because it looks right.
- **Body Medium for most text.** Secondary details, such as a note under a price, use Body Small with the Subtle text colour.
- **Keep Label styles on controls.** Don’t use them for headings or paragraphs.
- **Write in sentence case.** Capitalise only the first word and names, in headings, labels and buttons alike.

## Do’s and don’ts

- Do: Go down the scale in order: the page heading is the largest, then sections, then their text. {design Typography / Do 1}
- Don’t: Pick a heading style for its look: a section heading larger than the page heading breaks the order people read in. {design Typography / Don't 1}
- Do: Write headings, labels and buttons in sentence case. {design Typography / Do 2}
- Don’t: Set text in capitals: it is harder to read, and screen readers can spell short words out letter by letter. {design Typography / Don't 2}

{tab Accessibility}

## Text that can grow

People with low vision make text larger: in their browser settings, by zooming in, or with their phone’s text size. In the product, every text style follows the text size people set, so the whole scale grows with it. The web accessibility guidelines (WCAG) ask that a page still works with text at twice its size.

A design has to leave room for that:

- **Let text wrap, and let the boxes around it grow.** Never fix the height of something that holds text.
- **Don’t cut text off** with “…” where people need all of it to understand or decide.
- **Leave space for longer text.** Larger sizes and translations can make text much longer than in the design.

- Do: Let a box grow with its text, so larger text still fits. {design Typography / Do 3}
- Don’t: Fix the height of a box with text in it: when people enlarge the text, it gets cut off. {design Typography / Don't 3}

## Easy to read

- **Keep each style’s line height.** Body styles leave about one and a half times their size between lines, so the eye finds the next line easily. Don’t tighten it.
- **Leave room for more spacing.** Some people add space between lines, letters, words and paragraphs with their own settings. WCAG asks that nothing is cut off or overlaps when they do.
- **Keep lines short.** Lines of body text read best at about 60 to 80 characters.
- **Align running text to the left.** Justified text leaves uneven gaps between words, which makes it harder to read, especially for people with dyslexia.
- **Emphasise with Semibold.** Avoid italics for whole sentences, and keep underlines for links.
- **Keep the smallest sizes for extras.** Body Small and Label Small (12 px) are for secondary text and compact controls, never for what people must read to get the task done.

- Do: Align running text to the left. {design Typography / Do 4}
- Don’t: Justify running text: the uneven gaps between words make it harder to read. {design Typography / Don't 4}

## Headings people can find

People who use a screen reader often move through a page by its headings, to find the part they need. For that, each heading has to be marked as a heading, with a level: one main heading for the page, then sections and their subsections in order.

How a heading looks and its level are separate choices. A Title can be a section heading in a dialog, and the page’s main heading is a Headline Large. In a handoff, mark each heading’s level, so the order people hear matches the order they see.

## Contrast

Text must stand out from what is behind it: at least 4.5:1, or 3:1 for large text (24 px and up, or 19 px and up in bold). Among these styles, Display, Headline Large and Headline Medium count as large text: treat everything smaller as normal text.

The text colours on the [Colors](https://total-recall.zeroheight.com/styleguide/s/121484/p/919449) page are checked for contrast on every change: use them, and see that page’s Accessibility tab for where each one may go.

## What the system checks for you

- **Every component’s text comes from these styles.** A component can’t set its own font size, weight or line height: the check on every change to the code fails if it tries.
- **Components match their text to their Size.** A medium button, field or tab always uses the medium style of its role.
- **Everything else is yours to check:** the order of headings in a design, room for text to grow, and text that stays readable without its styling.
