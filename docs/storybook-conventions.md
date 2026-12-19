# Storybook, Docs page and contract conventions

Every component's stories, Docs page and contract follow these rules. `packages/react/src/button/`
is the reference implementation: when in doubt, do what Button does. The `ds-new-component`
skill follows this file; `pnpm contracts` enforces the rules marked **(checked)**.

## 1. Contract (`<Name>.contract.json`)

- JSON, starting with `"$schema": "../../../contracts/contract.schema.json"`.
- Layout: run `pnpm contracts:format`. Short lists, each token binding and each rule example sit
  on one line, so the file reads like a table.
- `pnpm contracts` validates it **(checked)** and generates `<Name>.contract.d.json.ts`, which
  gives the component exact prop types. Commit the generated file; never edit it.
- **Status** says how far a component can be relied on. It is a decision, not a default: each
  step up is made on purpose, in a pull request. The checked parts fail `pnpm contracts`.

  | Status | Means | Needs |
  | --- | --- | --- |
  | `alpha` | Being built. Not for products. | A contract and code; stories or the Figma set may be missing. |
  | `beta` | Complete and usable; props and options can still change. | Everything a contract needs: stories, the Figma set, tokens, rules **(checked)**. |
  | `stable` | Safe to build on. A prop, value or variant is removed or renamed only after a deprecation period. | Beta, plus `<Name>.docs.md` reviewed by design **(file checked)** and a zeroheight page in `scripts/zeroheight/config.json` → `pages` **(checked)**; no breaking change in the last release. |
  | `deprecated` | Don't use it in new work. | `"deprecation": {"reason", "removal", "replacedBy"?}`: why, when it goes (a version or a date), and the contract to use instead **(checked)**. Only deprecated contracts have it **(checked)**. |

  A new component starts at `alpha` or `beta`. Design's review of the docs text and the
  "no breaking change" condition can't be checked: say in the pull request that they hold.
  zeroheight and Storybook show the status; a deprecated page also shows the reason, the
  replacement and the removal.
- **Props** use Total Recall's names where they fit: `appearance` (filled, outlined, text), `variant`
  (primary, neutral, destructive, inverse), `size` (small, medium, large). `description` is one sentence; write values as in code and sizes as rem with px:
  `small 1.5rem (24px)`.
- **States**: `default` first **(checked)**, then hovered, pressed, focused, disabled. States come
  from React Aria, not from props, except disabled (`isDisabled`).
- **One name everywhere**: a property is called exactly what the code calls it, in the contract, in Storybook and in
  Figma, and so are its values: `isInvalid`, `isDisabled`, `leadingIcon`, `size=medium` **(checked)**. A component's
  own text is `children` in Figma too, and so is a slot that takes its items. Two exceptions, because the code has
  no prop for them: Figma's `State` property (Default, Hovered, Pressed, Focused) and the `show…` booleans that show
  an optional part, always show + the prop (`showLeadingIcon`, `showLabel`). Ask before making any other.
  A contract key that stands for several props at once lists them in `args`, and Figma and Storybook show those:
  a checkbox's `checked` is `isSelected` and `isIndeterminate`.
  An item that always sits in a group keeps the names React Aria gives its state, though the group sets them: a
  Radio's `isSelected` (the group's `value`) and `isInvalid`, a Menu Item's `isSelected` (the Menu's `selectedKeys`)
  and `hasSubmenu` (a `SubmenuTrigger` around it). The description says where each one is set.
- **Anatomy**: every layer the Figma component will have, including `state-overlay` and
  `focus-ring`. Each one is a real element marked `data-part="<name>"` in `<Name>.tsx`
  **(checked)**; the root is `container`. A part the browser draws (`figma.native`) is marked by an
  empty `aria-hidden` span where it appears.
- **Tokens**: only the category collection, text styles and the shared semantic tokens
  **(checked)**: the focus ring (`colors/focus-ring`, `sizes/focus-ring/width`,
  `sizes/focus-ring/offset`), the state overlays (`colors/state/{state}`,
  `colors/state/inverse/{state}`) and the disabled colours (below). The list lives in the
  token JSON under `$extensions["io.total-recall"].sharedTokens`; category collections never repeat
  these roles. Each binding says with
  `when` which combinations it applies to; every combination resolves to one token per
  part/property **(checked)**, and the CSS Module uses exactly these tokens **(checked)**.
- **Rules**: objects, `{"text": "…", "example": [{…props, "children": "Label"}]}`.
  - Give every rule a live example unless it can't be shown (e.g. "don't use opacity").
  - A do usually shows the right pairing (filled primary + outlined neutral); a don't shows the
    mistake itself (two filled primaries).
  - Example props must use valid values **(checked)**.
  - Locked combinations (inverse) sit on `surface/inverse` automatically; use
    `"background": "surface"` to show one on the wrong surface in a don't.
- **Building blocks**: a part that is another component is listed in `components`
  (`{"label": "FormLabel"}`). It has no token bindings in this contract (they live in the
  building block's contract) **(checked)**, and the component passes `data-part="<part>"` to it.
  In Figma it is a nested instance. The Docs page links to it.
  When the component sets the building block's props (a close button that is always `text` /
  `neutral`, a label that follows the parent's size), use the object form, so Figma picks the
  same variant: `{"close": {"component": "IconButton", "props": {"appearance": "text", "size":
  "{size}", "icon": "close"}}}`. A value is a literal, the parent's value (`"{size}"`) or a map
  from one parent prop (`{"size": {"small": "xsmall", "medium": "small"}}`); keys are the
  building block's props, its icon-slot props, `children` (its label) or `state` (default: disabled
  when the parent is). `corners: "start" | "end"` keeps only those corners rounded (joined
  controls, like a split button); `"joined"` is for the `count` instances of an attached group: they
  touch along the holder's direction, so only the outer corners of the first and last stay rounded.
  It can follow one parent prop, with `"none"` for every corner rounded
  (`{"isAttached": {"true": "joined", "false": "none"}}`); `overlay: true` marks a part that opens over the page (a menu)
  and isn't drawn in the Figma component. Every value is checked against the building block's
  contract for every combination **(checked)**.
  `count: 3` draws that many instances in Figma (menu items, tabs, a group's items); `when`
  (like a token binding's) shows the part only in some combinations, e.g. a field's error
  message only when invalid and its description only when valid. `toggle` names a Figma boolean (on by
  default) that hides the part: an optional one (a group’s helper text), or one a parent shows instead (a
  checkbox’s error message in a group); the parent’s `hide: ["error-message"]` switches it off on its instances **(checked)**. `content` names the
  component prop whose text the part shows (`errorMessage`), what applies without it and its description:
  the zeroheight props table lists it, and the story’s control takes its description from it.
  `each` gives the instances of a `count` their own props in turn, over `props`, one entry per instance (a card's
  sample actions: a filled primary and a text neutral Button, each with its `children`) **(checked: as many entries as
  `count`, every value checked like `props`)**.
- **Plain optional parts**: a part that isn't another component but shows a prop's content (a card's title,
  description, footer and content) is listed under `parts`, keyed by the part, with the same `toggle` and `content` as a
  building block: `{"title": {"toggle": "showTitle", "content": {"prop": "title", "default": "none", "description":
  "…"}}}`. `toggle` is show + the content's prop and only for a part code leaves out when its prop is missing; `content`
  is required **(checked: an anatomy part, not under `components`, the prop declared in `<Name>.tsx`)**. In Figma a text
  part gets a text property named after the prop and the `show…` boolean (on by default); a part that is a slot (`layout`
  → `slot`) gets only the boolean, its slot is the prop. The zeroheight props table lists the prop, and the story's
  control takes its description from it.
- **Content you don't own**: a part that only holds what the user passes in (a card's actions, the Buttons in its footer)
  can't be marked in code. When such a part is a building block inside a slot and nothing else, it is sample content for
  Figma and the Docs images, and needs no `data-part` **(checked)**.
- **Structure**: when parts sit inside other parts or stack (a checkbox's box holds its overlay,
  mark and ring; a field stacks label, field and helper text), describe it in `layout`, keyed by
  each part that holds others: `children` (in order), `direction` (`horizontal`, `vertical`,
  `stack`), `align`, `justify` (literal, `"{prop}"` or a map from one prop, like a switch track's
  `justify` from `selected`) and `width` (`hug`, `fill`). `slot: "children"` makes a part a Figma slot named after the prop: for a part that
  takes any number of the same component (a group’s checkboxes), so designers add, remove and reorder them;
  it starts with that component’s `count` instances. On `container` (a menu, whose items code puts straight into its
  root, with no element around them) the slot is a Figma-only frame that fills the variant; its children are sample
  content, so plain parts and a part listed twice are allowed there (a heading, items, a separator, more items), as
  long as it holds at least one other component. A slot on another part may instead hold only `"text"`, the part's own
  text as sample content (a card's content: anything can go in, a line of body text shows where): the part's
  `textStyle` and `color` style that text layer. `wrap: true` lets a horizontal part's children wrap onto more
  rows, as `flex-wrap: wrap` does in code (a card's footer), with the same gap between rows. `grow` names the child that takes the room left along the main axis
  (a menu item's label, so the check mark and the submenu arrow sit at the end; the variant then gets a sample width of
  240px). Parts no entry lists are children of
  `container`, in anatomy order, so a one-row component needs no `layout` **(checked: parts exist,
  one parent each (a slot's sample content aside), no loops, values valid for every combination, `grow` one of the
  entry's own children)**. The Figma generator builds the
  frames from it. In `container`'s entry, `"text"` places the container's own text when the
  container is itself text (a helper text's icon goes before it: `["icon", "text"]`).
- **Figma extras**: `figma.text` gives the sample text of a text part (`{"required-indicator":
  " *"}`, with the no-break space the code puts before it; `"container"` for a container that is itself text); `figma.icons` picks which of a part's `icons` Figma shows when it depends on the props
  (`{"mark": {"checked": {"checked": "check", "indeterminate": "remove", "unchecked": "check"}}}`)
  **(checked)**.
  `figma.native` lists parts the browser draws itself, unstyled, that the anatomy still shows (a textarea's
  resize grip): `{"resize-handle": {"shape": "resize-grip", "when": {"state": ["default", "hovered", "focused"]}}}`.
  Such a part has no tokens **(checked)**; in code it is an empty `aria-hidden` marker span with `data-part` where the
  browser draws it (so the Docs anatomy can point at it), and in Figma a fixed vector of that `shape` (only
  `resize-grip`: two diagonal lines in the bottom-right corner of its holder), drawn where `when` allows. It only
  shows that the feature exists: it binds no variable, so the Figma audit skips it.
  `figma.codeOnly` lists what only exists in code, around the component, and isn't drawn in the Figma component: a whole
  anatomy part (`"scrim"`, a modal's backdrop over the page) or one binding of a part (`"container.margin"`, the modal's
  distance from the screen edges). The Figma component is then what designers place (the dialog box); its tokens and
  variables leave those out, so nothing lands in `skipped`. Each entry is an anatomy part with token bindings, or
  `part.property` naming a binding **(checked)**; a part in it is neither a building block nor in `layout`.
- **Value props**: a prop that takes the component's own value (a Radio's `value`, the option a Radio Group starts with:
  `defaultValue`) has no fixed list of values, so it isn't a variant. List it under `valueProps`:
  `prop`, `default` (what applies without it, in words) and `description`; `<Name>.tsx` declares it **(checked)**. The
  zeroheight props table lists it, and the story's control takes its description from it. It has a Figma property only when
  `figma.textProps` draws it: a field's `value` and `placeholder`, which share one part in code, are two text layers in Figma,
  each with a text property named after the prop and a `show…` boolean (`{"placeholder": {"part": "value", "color":
  "placeholder-color", "text": "Placeholder", "shown": false}}`) **(checked)**. A multi-line field adds `lines` (a textarea's
  `rows` default): in a part laid out `vertical` / `stretch` the text layer fills the width, wraps, and is at least that many
  lines of its text style tall **(checked: a whole number of at least 1)**.
- **Icon slots**: an icon the user can swap (an instance swap in Figma) is listed under
  `iconSlots`, keyed by its part: `prop` (e.g. `leadingIcon`, also the instance-swap
  property in Figma), `toggle` for optional slots (the boolean, `showLeadingIcon`), `default` (an icon name) and `description`. The prop's type is `IconSlot`
  from `@total-recall/icons`: an icon name, or a React element as an escape hatch; render it with
  `renderIconSlot()`. The default must exist, the prop must be in `<Name>.tsx`, and a part is
  either fixed (`icons`) or swappable (`iconSlots`), not both **(checked)**. Swappable: icons
  that depend on the use (Button, Icon Button). Fixed: icons that are part of what the
  component means (Select chevron, Checkbox mark).
- **Icons**: a part that always draws an icon lists it by semantic name under `icons`
  (`{"icon": ["chevron-down"]}`, `{"mark": ["check", "remove"]}`). Every name exists in
  `packages/icons/icons.json` and `<Name>.tsx` draws it with `<Icon name="…">` **(checked)**.
  Icon slots the user fills (a Button's leading icon) are not listed. The Docs page shows the
  icons next to their part in the anatomy.
- `storybook.title` is `<Group>/<Name>`, e.g. `Buttons/Button`. The group is the navigation
  group (Storybook sidebar, later Figma pages), not the token collection (`category`):
  - **Buttons**: actions and toggles (Button, Icon Button, Toggle Button, Button Group,
    Toggle Button Group, Split Button).
  - **Inputs**: form controls and their building blocks (Text Field, Textarea, Date Field, Time Field, Date Picker, Date Range Picker, Select, Autocomplete, Calendar, Range Calendar, Checkbox, Checkbox
    Group, Radio, Radio Group, Switch,
    Form Label, Form Helper Text, Control Label, Menu Item).
  - **Containers**: elements that hold other content (Card, Accordion, Accordion Item, Side
    Sheet, Modal, Popover, Menu). They use the Containers token collection (`category: containers`).
  - **Navigation**: elements that move between views or places (Tabs, Tab). They use the
    Navigation token collection (`category: navigation`, `--tr-nav-…`).
  - **Feedback**: status marks and messages (Badge, Alert, Toast), with the variants neutral,
    info, success, warning, error. They use the Feedback collection (`category: feedback`,
    `--tr-feedback-…`): `color/{variant}/subtle/*` (alerts), `color/{variant}/inverse/*`
    (toasts: an alert turned inside out, locked to Light mode so the inverse text Button and
    Icon Button read on it) and `color/{variant}/bold/*` (badges).
  - **Data Display**: components that show data (Tag, Tag Group, Table; later Avatar). They
    use the Data Display collection (`category: data-display`, `--tr-data-…`).
  - **Layout** (in the sidebar under Foundation / Layout, next to the Overview page): page layout
    (Container, Grid, Stack). They use the Layout collection
    (`category: layout`, `--tr-layout-…`) and are the only components with media queries.
    Their per-breakpoint token bindings name the breakpoint in the property (`gap@md`).
  A new group also goes into `storySort` in `.storybook/preview.tsx`.

## 2. Component and CSS

- Prop types and defaults come from the contract:
  `import contract from './<Name>.contract.json'`, `PropValue<typeof contract, 'size'>`,
  `contract.props.size.default`.
- Props reach CSS as `data-*` attributes; React Aria adds `data-hovered`, `data-pressed`,
  `data-focus-visible`, `data-disabled`. Inverse variants set `data-theme="light"`.
- The state overlay and the focus ring are their own layers (spans), as in Figma: the overlay
  covers the container, the focus ring sits outside the border and shows on
  `[data-focus-visible]`.
- **Disabled** looks the same on every component, from the shared disabled tokens (Button is
  the reference), never from opacity:

  | What | Token | Examples |
  | --- | --- | --- |
  | Fills | `colors/state/disabled` | filled button, checked checkbox, on switch track |
  | Outlines | `colors/border/disabled` | outlined button, unchecked checkbox, off switch, field border |
  | Text, icons and marks | `colors/surface/on-surface/disabled` | labels, values, helper text, button icons, check and dash, switch thumb, select chevron |

  Fills always use `colors/state/disabled` (never `colors/surface/disabled`). Inverse variants
  use `colors/state/inverse/disabled` for all of them. Unfilled surfaces (an
  empty field, an unchecked box) keep their normal background. A colour that applies only when
  disabled must be one of these tokens **(checked)**.
  Disabled text is low contrast on purpose; WCAG exempts it. Storybook's accessibility check
  skips the contrast rule on anything with `data-disabled` or inside it, so a disabled
  component, and its label and helper text building blocks, must carry `data-disabled`.
- **Buttons inside fields** (open a calendar or a list, clear, show a password…) are always the
  Icon Button (text, neutral), one size smaller than the field: large field → medium, medium →
  small, small → xsmall. Never a custom button or a bare icon. The contract lists it under
  `components`.
- **Field width** (every field: text field, textarea, select, autocomplete, date and time fields): the
  field has a natural width that never depends on what is typed or chosen (a select is as wide as its
  longest option, so choosing another never moves it), and the text under it never widens it
  (`contain: inline-size` on `description` and `error-message`). It is never wider than its parent:
  the root has `max-width: 100%` and `min-width: 0`, so in a narrow space the field gets narrower and
  its value is cut off (a select's with "…"; a text field's scrolls; a textarea's wraps). Its width can
  also be set from outside, through `className`; the field then fills it.
- **Required**: every control that takes a value people may have to give (fields, selects,
  autocompletes, a single checkbox, checkbox and radio groups) has a `required` prop in its
  contract (Figma property **Required**, React `isRequired`) and a Required control in its
  stories. The component passes `isRequired` to React Aria (required state and validation) and
  to its FormLabel or ControlLabel, which adds an asterisk in the label’s colour, hidden from
  assistive technology. Switches, toggles, buttons and single radios have no Required setting.
- CSS uses only `var(--tr-…)` category tokens, text-style classes and the shared tokens;
  no raw values **(checked by `pnpm lint:css`)**. Sizes come out of the tokens as rem.

- **Icons** come from `@total-recall/icons` only: `<Icon name="chevron-down" />`, by semantic name,
  never by the icon set's own name. A component never draws its own `<svg>` **(checked)**.
  Put the icon in a part span (`data-part="icon"`) whose CSS sets the size from the
  component's icon-size token (`width`/`height` on the span, `.icon > svg { width: 100%;
  height: 100% }`); the colour follows the label through `currentColor`, and disabled sets
  `colors/surface/on-surface/disabled`. Decorative icons need nothing else (they are `aria-hidden`); an icon
  that is the only content gets an accessible name on its control (Icon Button's `aria-label`)
  or `label` on the Icon. A missing name is added to `icons.json` (ask first, like a token),
  then `pnpm icons:sync`.

### Building blocks to reuse

| Building block | Use it for | Notes |
| --- | --- | --- |
| `FormLabel` | the label of every form control | `size` matches the field; `isDisabled` from the field |
| `ControlLabel` | the text next to a selection control (Checkbox, Switch, Radio) | `size` matches the control; `isDisabled` from the control's render props; Body/* text style (Form Label is Label/*) |
| `Menu` + `MenuItem` | any list that opens over the page: action menus (`MenuTrigger`, `MenuPopover`, `Menu`, `MenuItem`) and option lists (`MenuListBox`, `MenuOption`, as in Select) | the surface is the Menu element itself (renders in place too); `MenuPopover` only positions it; items take their size from the Menu; sections and separators via `MenuSection`, `MenuSeparator` |
| Group context | items that sit in a group (Radio in Radio Group, Checkbox in Checkbox Group, Toggle Button in Toggle Button Group, Button / Icon Button in Button Group) | the group gives `size` (and Button Group appearance and variant) through React context; the item's own prop wins; a group marks its items `'data-part': 'item'` when they are its anatomy part |
| `FormHelperText` | the hint under a field **and** its validation message | `isInvalid` switches to the error colour and the field's errorMessage slot; show the hint while valid, the message while invalid |
| `Icon` (`@total-recall/icons`) | every icon, by semantic name | 1em square, `currentColor`; the slot sets the size |

New fields (Text Area, Combo Box, Radio Group…) and selection controls (Radio) use these instead
of their own label or helper markup. Read `isInvalid` and `isDisabled` from React Aria's render props; while invalid, render
`FormValidationMessage` (a FormHelperText that reads the field's validation result), so
built-in validation (`isRequired`, `validate`) shows its messages when no `errorMessage` is given.
An error is never colour alone (WCAG 1.4.1): `isInvalid` set by hand needs an `errorMessage`, typed with
`ErrorMessage` as in Checkbox and Checkbox Group.

## 3. Stories (`<Name>.stories.tsx`)

Lay the file out like `Button.stories.tsx`:

- **Meta**
  - `title`: a string literal equal to `contract.storybook.title` **(checked)**.
  - `tags: ['autodocs']`: the Docs page is the component's main page.
  - `args`: the contract defaults (`appearance.default` …), the label, and every optional part
    (icons) and `isDisabled` switched off.
  - `argTypes` and `parameters.controls.include`, in this order: the text (`children`, `label`…), the
    contract props, the icon slots (`showLeadingIcon`, `leadingIcon`, …), `isDisabled`. Controls have no `name`:
    Storybook shows the prop's own **(checked)**.
    Each description is the contract's description followed by ``Prop: `name`.``; each
    `table` gives the type union and the default.
  - `parameters.tokenInspector.selector`: the component root, e.g. `button[data-appearance]`, the
    same element as `contractDocs.selector`. The Tokens tab reads the root and every part inside it
    (and an open menu), so never point it at an inner part.
  - `parameters.contract`: the imported contract JSON.
  - `parameters.contractDocs`: `selector` (the root) and `anatomy` (props for the anatomy
    drawing, every optional part switched on). The anatomy always shows the component at its
    real size (never scaled). In Variants, the sizes always show one under the other, left-aligned; for
    large components whose other variants don't fit side by side either (a modal), add
    `stackVariants: true`.
  - A decorator that puts inverse variants on `surface/inverse` with `data-theme="light"`.
  - **Icon slots** come from `iconSlotArgs(contract)` (`packages/react/src/_stories/icon-slots.ts`)
    **(checked)**: spread its `args` and `argTypes` into the meta, `include` into
    `controls.include`, `allOn` into `contractDocs.anatomy`, and render with
    `slots.apply(args)`. Each slot gets a select of every icon name on its real prop (so
    "Show code" prints `leadingIcon="add"`), and an optional slot also a **Show …** switch; the
    select only shows while the switch is on.
- **Stories**
  - `Playground` with `tags: ['!dev']`: shown at the top of the Docs page only (it must exist
    **(checked)**).
  - One story per value of the main visual prop (Button: `Filled`, `Outlined`, `Text`), each a
    single component set only through `args`, so it starts from the meta defaults (primary) and
    works with Controls.
  - `AllVariants`: every combination of the variant props plus disabled, laid out like the
    Figma component set, inverse rows on `surface/inverse`; `tags: ['!autodocs']`, token
    inspector disabled. **Sizes go one under the other**, one row per size (never side by side),
    so every size shows at its real width.
  - No `AllStates` story: states are shown live (hover, press, tab) and in the Contract tab.

## 4. Docs page

Nothing to write per component: `.storybook/preview.tsx` builds every Docs page from the default
blocks (title, description, primary story, controls), then the **Contract section** from
`parameters.contract`, then the other stories. The Contract section shows, from the contract:

- header: status, combinations, token count, a Light/Dark switch for the examples;
- **Usage**: do / don't cards with the live examples;
- **Anatomy**: the real component with numbered callouts on each `data-part`, except `state-overlay`
  and `focus-ring` (they only show in a state; their tokens are listed unnumbered). As in the Figma
  Docs frames, every leader is straight, vertical (badge above or below) or horizontal (badge right
  beside the component), drawn at 50% opacity. Each part is marked from a side where its leader
  crosses no other part except the ones that hold it, the shortest such side first (a field's label
  from above, its hint from below, an icon inside the field from beside);
- **Variants**: every value of every prop, rendered, the default marked;
- **States** and **Accessibility**;
- **Tokens**: grouped by part, numbered like the anatomy, conditions in plain words.

The section pins Light mode (the Docs page around it is light); only the example stages follow
its switch. So: a component looks right on its Docs page as soon as its contract, `data-part`
markers and story parameters are right.

## 5. Showing token values

Everywhere a token value is shown (Tokens pages, Tokens tab, Contract tab):

- **Alias on top**, as its Figma variable name (`Colors` · **`primary/default`**); colour +
  opacity as both (`color/black` + `opacity/5`).
- **Raw value under it**, following every alias, in that mode (`#7f22fe`, `#000000 at 5%`).
  Primitives show the raw value only.
- **Sizes as rem with px**: `1.5rem (24px)`.

What each tab covers:

- **Tokens tab**: every token the rendered component uses right now, on the root and on each
  part, grouped by part. A private property set on the root (`--_border`) is listed under the
  part that uses it (the field). Properties no token sets (`transparent`, `0`) are not listed.
- **Contract tab**: every binding the contract lists for the current combination, each checked
  against the CSS, followed by the tokens of its building blocks (Form Label, Form Helper
  Text), read from their own contracts for the combination their element is in.

Use the shared pieces, never a local copy: `aliasRefs` and `rawValue` from
`.storybook/tokens-css.ts`, `TokenValueView` from `.storybook/token-value.tsx`, `withPx` from
`.storybook/units.ts`.

## 6. Storybook add-on code

- Files the add-on panels import (`manager.tsx`, `*/Panel.tsx`, `token-value.tsx`) are compiled
  with the classic JSX transform: each needs `import React from 'react'`.
- Panels can't import token files (`?raw` CSS); the story side (decorators) works out values and
  sends them over the channel.
- The theme toolbar sets `data-theme` on `<html>` on story pages, so Dark mode is dark edge to
  edge; Docs pages keep the theme on the example boxes only.

## 7. Before you hand off

```sh
pnpm check           # icons, tokens, taxonomy, contracts, component CSS
pnpm typecheck
pnpm test-storybook  # every story renders, its play function passes, no a11y violation
pnpm storybook       # Docs page in Light and Dark; each story; Tokens and Contract tabs; Icons page
```

Every story is a test (`@storybook/addon-vitest`), and the CI runs them all. A `play` function
is the place for an interaction check (keyboard, open and close, selection): what it asserts
must hold, and `parameters.a11y.test: 'error'` makes an accessibility violation fail the story.

Then commit on a branch and ask whether to open a pull request.
