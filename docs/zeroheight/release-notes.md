# Release notes

What changed in Total Recall, newest first. Each release lists what’s new for designers, product owners and stakeholders.

Every change in the code is in the [repository’s pull requests](https://github.com/Gabigabor/total-recall/pulls?q=is%3Apr+is%3Amerged).

## 18 December 2026: Modal

A new component, for a short task or a decision that needs an answer before people go on.

- **[Modal](https://total-recall.zeroheight.com/styleguide/s/121484/p/27c4de):** opens over the page, with a title, the content and the actions, for a short task or a decision such as confirming a delete. When to use it instead of a side sheet or a toast, how to name and order its actions, and how to write its title.
- **Fits the screen:** a modal never gets wider or taller than the screen; long content scrolls inside it while the title and the actions stay in place, and a long word breaks onto the next line.
- **Keyboard and screen readers:** the keyboard stays inside the modal while it’s open, Escape closes it when people may leave, and the focus returns to the button that opened it.

## 18 December 2026: Card

A new component, for the content and actions about one subject.

- **[Card](https://total-recall.zeroheight.com/styleguide/s/121484/p/135944):** for one subject that people scan and act on, such as a report, a project or an order: an optional title and description, the content, and up to two actions. When to use it, how to keep a set of cards alike, and how to write its title and description.
- **Fits its space:** a card fills the width it’s given, a long word breaks onto the next line instead of spilling out, and the actions wrap onto a new row when the card is narrow.

## 18 December 2026: Menu and Menu Item

Two new components, for a short list of actions that opens from a button, and a new Containers group.

- **[Menu](https://total-recall.zeroheight.com/styleguide/s/121484/p/8576f2):** for actions that don’t need to be on screen all the time, such as the actions of a row in a table: how to group them under headings, where to put actions that delete something, and when to use a submenu.
- **[Menu Item](https://total-recall.zeroheight.com/styleguide/s/121484/p/267fef):** one row of a menu, with an optional icon, a check mark for the chosen option and an arrow when it opens a submenu; destructive items are red.
- **A steady width:** a menu is as wide as its longest item, never wider than its size allows; longer item text is cut off with “…”.

## 18 December 2026: Autocomplete

A new component, for one choice from a long list.

- **[Autocomplete](https://total-recall.zeroheight.com/styleguide/s/121484/p/375732):** for one choice from a long list that people know the answer to, such as a country or a city: people type a few letters and pick from the matching options. When to use it instead of a select or a text field, and how to write its label, placeholder and error message.
- **A steady width:** the field stays the same whatever is typed or picked, and helper text and error messages wrap under it, however long they are.
- **Fits its space:** in a narrow space it gets narrower instead of spilling out, and its width can be set to fit the layout.

## 18 December 2026: Select

A new component, for one choice from a list.

- **[Select](https://total-recall.zeroheight.com/styleguide/s/121484/p/483615):** for one choice from about 5 to 15 options, such as a country: when to use it instead of a radio group or an autocomplete, and how to write its label, placeholder and options.
- **A steady width:** the field is as wide as its longest option, so choosing another never moves it.
- **Fields fit their space:** in a narrow space, a text field, a textarea and a select get narrower instead of spilling out, and their width can be set to fit the layout.

## 18 December 2026: Textarea

A new component, for text over several lines.

- **[Textarea](https://total-recall.zeroheight.com/styleguide/s/121484/p/08c6ec):** for a message, a note or a description: when to use it, how many lines to show, and how to write its label, helper text and error message.
- **A visible resize handle:** the anatomy shows the corner people drag to make the field taller.
- **A steady width:** helper text and error messages wrap under the field, however long they are.

## 17 December 2026: Text Field

A new component, for one short line of text.

- **[Text Field](https://total-recall.zeroheight.com/styleguide/s/121484/p/24ed79):** for a name, an email address or a search term: when to use it, and how to write its label, helper text and error message.
- **A steady width:** helper text and error messages wrap under the field, however long they are.

## 17 December 2026: Switch

A new component, for settings that change at once.

- **[Switch](https://total-recall.zeroheight.com/styleguide/s/121484/p/233ecd):** one setting people turn on or off, such as dark mode: when to use it instead of a checkbox or a radio, and how to write its label.
- **No errors and no required switch:** on and off are both valid. For something people must accept to go on, use a checkbox.

## 17 December 2026: Radio and Radio Group

Two new components, for picking exactly one option.

- **[Radio Group](https://total-recall.zeroheight.com/styleguide/s/121484/p/33d7a3):** a few options under one title, with one helper text and one error message for all of them.
- **[Radio](https://total-recall.zeroheight.com/styleguide/s/121484/p/753c94):** one option of the group: when to use it instead of a checkbox or a switch, and how to write its label.
- **The option chosen at the start:** a group starts with none, unless you set one. Never choose a payment method or consent for people.

## 16 December 2026: Checkbox Group, and one name everywhere

A new component, and the same property names in every tool.

- **[Checkbox Group](https://total-recall.zeroheight.com/styleguide/s/121484/p/406bd7):** several checkboxes under one title, with one helper text and one error message for all of them.
- **One name everywhere:** properties and their values have the same names in Figma, in Storybook and in code, such as isDisabled and medium. Designs that use the library keep their settings; only the names change.
- **[Checkbox](https://total-recall.zeroheight.com/styleguide/s/121484/p/2078c9):** shows its own error message, with an icon, so an error never depends on colour alone.

## 15 December 2026: Tokens, Icons, Layout and Checkbox

Three new pages in the Style group, and a new component.

- **[Tokens](https://total-recall.zeroheight.com/styleguide/s/121484/p/779387):** how the token system works: its three levels, how names are built and the rules behind them.
- **[Icons](https://total-recall.zeroheight.com/styleguide/s/121484/p/63106c):** one set of line icons, each named for its meaning, and how to use them accessibly.
- **[Layout](https://total-recall.zeroheight.com/styleguide/s/121484/p/6333cf):** the page grid on every screen size, page widths and the spacing scale.
- **[Checkbox](https://total-recall.zeroheight.com/styleguide/s/121484/p/2078c9):** when to use it instead of a radio or a switch, its options, and how to write its label.
- **Component groups:** components are grouped as in Storybook, starting with Buttons and Inputs.

## 13 December 2026: this documentation site

The first release of this site.

- **New pages:** [Introduction](https://total-recall.zeroheight.com/styleguide/s/121484/p/973eac), [Colors](https://total-recall.zeroheight.com/styleguide/s/121484/p/919449) and [Typography](https://total-recall.zeroheight.com/styleguide/s/121484/p/06a69e), and the first components: [Button](https://total-recall.zeroheight.com/styleguide/s/121484/p/50619a) and [Icon Button](https://total-recall.zeroheight.com/styleguide/s/121484/p/802298).
- **Colors:** every colour is named for its role and has a Light and a Dark value. Violet is the brand colour.
- **Typography:** one typeface, Source Sans Pro, and fifteen text styles in five roles, all in the Figma library.
- **A new logo,** in Storybook and on this site.
- **Built from the code:** the Figma library, the pictures on these pages and the pages themselves are generated from the code, so they always match.
