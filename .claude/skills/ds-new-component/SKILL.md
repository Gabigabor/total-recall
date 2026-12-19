---
name: ds-new-component
description: Use when creating a new component in packages/react. Writes the contract first, then the React Aria component, its CSS Module (tokens only) and its stories, and runs every check.
---

# Create a component

Code is the source of truth, and the contract is the component's specification. Write it
first; the component, CSS, stories and later the Figma component set all follow from it.
Use `packages/react/src/button/` as the reference for every file.

**Read `docs/storybook-conventions.md` first, every time.** It is the rulebook for the contract,
the stories, the Docs page and how token values are shown; where this skill and that file
disagree, the file wins.

## 1. Agree the definition (ask, don't guess)

1. **Category collection.** List the category collections in `packages/tokens/src/total-recall.tokens.json`
   (today: `inputs`, `containers`, `navigation`, `feedback`, `data-display`) and ask which one
   the component belongs to, and which sidebar group (Buttons, Inputs, Containers, Navigation,
   Feedback, Data Display) its `storybook.title` goes in, or whether it needs a new one.
2. **Anatomy:** named parts (container, label, icons, indicator, helper text, state overlay, focus ring…).
   These become Figma layer names, and each is a real element marked `data-part="<name>"`.
3. **Variant props.** Reuse Total Recall's names where they fit: `appearance` (filled, outlined, text),
   `variant` (primary, neutral, destructive, inverse), `size` (small, medium, large).
4. **States:** default, hovered, pressed, focused, disabled (plus selected, invalid… if needed).
5. **The React Aria component** it builds on (Button, Checkbox, Switch, TextField, Select…).

## 2. Token plan

Write a table: part · property · token template · exists? Cover every colour (background,
border, label, icon), every size (height, padding, gap, icon size, radius, border width),
the text style, state overlays, disabled and the focus ring (these last three are the shared
semantic tokens: never add them to a category collection). Reuse tokens wherever the role
fits. Missing ones go through the `ds-add-token` skill. Show the plan and wait for approval.

## 3. Files (in this order)

`packages/react/src/<kebab-name>/`:

1. **`<Name>.contract.json`**: start with
   `"$schema": "../../../contracts/contract.schema.json"` so the editor checks it, and keep the
   layout of `Button.contract.json` (short lists and each token binding on one line). Every
   binding uses `when` to say which combinations it applies to. Only category tokens, text styles and the shared semantic tokens
   are allowed: the focus ring, the state overlays (`colors/state/{state}`,
   `colors/state/inverse/{state}`) and the disabled colours (see below). Write the usage rules
   as objects: `{"text": "…", "example": [{…props, "children": "Label"}]}`; the example is
   drawn live on the Docs page (a rule may have no example; `"background": "surface"` keeps a
   locked combination, e.g. inverse, off its dark background for a Don't). Run `pnpm contracts`:
   it validates the file and generates `<Name>.contract.d.json.ts` (commit it, never edit it).
2. **`<Name>.tsx`**: wraps the React Aria component. Labels, hints and validation messages
   are the `FormLabel`, `FormHelperText` and `ControlLabel` (text next to a checkbox, switch or radio) building blocks; a button inside a field is an Icon Button (text, neutral) one size smaller than the field; a component that changes layout with its width uses container queries (never media queries) with the container size tokens, written in rem; a control that takes a value gets a `required` contract prop and passes `isRequired` to React Aria and to its label (and a list that opens over the page is `Menu` / `MenuListBox` with `MenuItem` / `MenuOption`) (list them in the contract's
   `components` and pass `data-part="<part>"`), never new markup. Icons are `<Icon name="…">` from `@total-recall/icons` by semantic name (list the ones a part always draws in the contract's `icons`), never an inline `<svg>`; if a name is missing from `packages/icons/icons.json`, ask before adding it. An icon the user can swap (it depends on the use, like a Button's leading icon) is an `IconSlot` prop listed under the contract's `iconSlots`, rendered with `renderIconSlot()`, and its story controls come from `iconSlotArgs(contract)`. Prop types and defaults come from the
   contract (`import contract from './<Name>.contract.json'`,
   `PropValue<typeof contract, 'size'>`, `contract.props.size.default`). Props
   reach CSS as `data-*` attributes; React Aria adds `data-hovered`, `data-pressed`,
   `data-focus-visible`, `data-disabled`. The label gets the text-style class from
   `textStyles` in `@total-recall/tokens`. Inverse variants set `data-theme="light"`. Every anatomy
   part is a real element with `data-part="<name>"` (the root is `container`; the state overlay
   and focus ring are their own spans, like the Figma layers); `pnpm contracts` checks this.
3. **`<Name>.module.css`**: only `var(--tr-…)` tokens that the contract lists, and every
   one of them. No raw values. The state overlay is a layer covering the container, the focus
   ring a layer outside the border shown on `[data-focus-visible]`. Disabled uses the shared
   disabled tokens, like Button: fills → `colors/state/disabled`, outlines →
   `colors/border/disabled`, text, icons and marks → `colors/surface/on-surface/disabled`,
   anything on inverse → `colors/state/inverse/disabled` (never opacity; see section 2 of
   `docs/storybook-conventions.md`).
4. **`<Name>.stories.tsx`**, laid out like `Button.stories.tsx` and section 3 of
   `docs/storybook-conventions.md`:
   - meta with `tags: ['autodocs']`, so the Docs page (live example, Show code, property
     table) is the component's main page;
   - controls on the real props, without a `name` of their own (one name everywhere), plus the icon
     switches, listed in `parameters.controls.include`;
     descriptions from the contract, ending with ``Prop: `name`.``;
   - `parameters.tokenInspector.selector` set to the component's root, for the Tokens tab;
   - `parameters.contract` (the imported contract JSON) and `parameters.contractDocs`
     (`selector`: the root; `anatomy`: props for the anatomy drawing, with every optional part
     switched on). These turn on the Contract section of the Docs page and the Contract tab;
   - an inverse decorator that puts inverse variants on `surface/inverse` in Light mode;
   - `Playground` with `tags: ['!dev']` (shown on the Docs page only);
   - one story per appearance (`Filled`, `Outlined`, `Text`), each a single component set
     only through `args`, so it uses the meta defaults (primary) and works with Controls;
   - `AllVariants` (every appearance × variant × size, plus disabled), `tags: ['!autodocs']`
     with the token inspector disabled, one row per size (sizes one under the other, never side by
     side). The Docs page draws the anatomy at real size and stacks the sizes in Variants by
     itself; add `contractDocs.stackVariants: true` only for large components. The meta `title` must be a string literal equal to
   `contract.storybook.title` (Storybook can't read a variable there; `pnpm contracts` checks it).
5. Export it from `packages/react/src/index.ts`.

## 4. Check

```sh
pnpm check       # tokens, taxonomy, contracts (tokens ↔ CSS ↔ stories), component CSS
pnpm typecheck
pnpm test-storybook  # every story renders, its play function passes, no a11y violation
pnpm storybook       # look at each story and AllVariants in Light and Dark; hover, press and tab
```

All must pass. `pnpm test-storybook` needs installed packages and Chromium; where it can't run,
the CI runs it on the pushed branch, so check that run. In Storybook, check that focus rings are
whole.

## 5. Hand off

Report: files created, new tokens (if any), check results, and anything left open. Don't
touch Figma from this skill; that is the `ds-sync-figma` skill's job.

Then commit the change on a branch and **ask the user whether to open a pull request**
(in their language, e.g. "Elkészült, a checkek zöldek. Nyissak PR-t?"). Don't open a PR,
or push to an existing PR's branch, until they say yes.
