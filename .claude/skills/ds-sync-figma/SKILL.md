---
name: ds-sync-figma
description: Use when a component (or its tokens) should be built or rebuilt in Figma from code. Generates Plugin API scripts from the token JSON and the component contract with scripts/figma/build.mjs, runs them with use_figma, and checks the result.
---

# Build a component in Figma from code

Code is the source of truth: the token JSON and the component contract. Figma is generated from
them and never read back as an input. A difference between Figma and code is drift to fix in Figma,
by running this again.

**The Figma file:** [Total Recall](https://www.figma.com/design/v6m6whiSZfEy1w948JjJBr/Total-Recall),
file key `v6m6whiSZfEy1w948JjJBr`. Every component, variable, text style and icon is built there.

Figma is on the Professional plan: no Variables REST API and no Code Connect, so everything goes
through the Plugin API (the `use_figma` tool). Load the `figma:figma-use` and
`figma:figma-generate-library` skills before the first `use_figma` call, call `create_session` with
the file key, and pass `figma-use,figma-generate-library` as `skillNames`.

## 1. Generate the scripts

```sh
node scripts/figma/build.mjs <Component>          # contract name or Figma name: Button, IconButton, "Split Button"
node scripts/figma/build.mjs <Component> --only   # just this set; its nested sets are already in the file
node scripts/figma/build.mjs --icons              # every icon of icons.json, used by a component or not (02 only)
node scripts/figma/build.mjs --text-styles        # every text style and its variables, used by a component or not,
                                                  # and the "Text styles" page that uses each one (03-text-styles-page.js)
```

It writes `scripts/figma/out/<Component>/` (git-ignored):

| File | What it does | Safe to re-run |
| --- | --- | --- |
| `01-variables-<n>.js` | Upserts every variable the component needs, with its whole alias chain (Primitives → semantic → category), scopes, WEB code syntax, description and every mode. Split under 50 000 characters; run them in order. | Yes |
| `02-styles-icons.js` | Upserts the text styles (bound to Typography variables) and creates missing icon components on the Icons page. Existing icons are kept. | Yes |
| `03-component-<n>-<Name>.js` | One per component set, nested components first. Builds the set on the page named after it (`contract.figma.componentSet`), in a section with the same name in lower case, or **updates it in place**: variants and layers are matched by name and kept, so instances of the set (in other sets and other files) stay linked. Variants the contract no longer has are removed and listed in `removed`. | Yes |
| `04-audit.js` | Read-only, for every set built: every solid fill and stroke bound, no binding to a primitive, no paint that shows another colour than its variable, variant count. | Yes |

Pass each file's whole content as the `code` of one `use_figma` call, in order, one at a time (never
in parallel). Skip `01` and `02` when the variables, styles and icons are already in the file, and a
nested set's `03` when it is up to date.

## 2. What the scripts encode (the rules)

- **Variables come from the token JSON alone.** Each Figma variable is the token's path without the
  collection key (`colors.state.hover` → Colors › `state/hover`), with the token's scopes, WEB code
  syntax and description. Each tier aliases only the tier above it.
- **Translucent colours are two aliases**: a colour primitive + an opacity primitive
  (`{ color, opacity }`, Figma's composed colour). Never a raw RGBA.
- **Colors has three modes in Figma: Light, Dark and Fixed.** Fixed is generated: every Colors
  variable's Light value, in both themes. It is not in the token JSON. Combinations listed in the
  contract's `figma.lockLightMode` (Total Recall: `variant: inverse`) and the `surface/inverse` backgrounds
  behind them get the Fixed mode explicitly, so they look the same in a Dark frame. Code does the same
  with `data-theme="light"`.
- **One variant per prop combination × state**, with exactly the code's names and values: `size=medium, isInvalid=false,
  isDisabled=false, State=Hovered`. `State` holds only what people cause (hovered, pressed, focused), is always
  Default when `isDisabled` is true, and is left out when there is nothing else. Variants are matched by name, so
  after a prop or value is renamed in code, rename the variants and properties in the file first (instances stay
  linked); otherwise they are rebuilt and instances lose their link. Each anatomy part is a layer with the part's name: `container` is the variant itself
  (auto layout, hugging unless the contract binds a width or height); `state-overlay` is an absolute
  rectangle covering it; `focus-ring` is an absolute rectangle offset + width outside it; icon parts are
  instances of `Icon/<name>`; `label` is a text layer with its text style.
- **Every value is the variable the contract lists for that combination.** Only what Figma can't bind
  is a raw value: the focus ring's position and corner radius, a negative `overlap` gap (computed
  from the same tokens) and the squared corners of joined parts.
- **Structure from `layout`.** The variant is an auto layout; each part the contract's `layout` lists
  as a holder is a frame inside it (`direction`, `align`, `justify`, `width` per combination), and
  parts no entry lists sit in the variant in anatomy order. `stack` centres its children; the
  `state-overlay` and `focus-ring` cover, or sit outside, the part that holds them (a checkbox's
  box), not the whole variant. A vertical variant whose parts stretch and has no width token gets a
  sample width of 240px (reported as `sampleWidths`). A helper text
  in it fills that width and wraps onto more lines.
- **Parts**: a part with a text style is a text layer (sample text from `figma.text`, else the
  component's name), drawn only in the combinations that style it (a required indicator only when
  required); a container that is itself text (a label) gets a text layer named `label` (first, or
  where `"text"` sits in container's layout children); a fixed icon the contract doesn't style in a
  combination isn't drawn; an icon
  part is an `Icon/<name>` instance (which icon from `figma.icons` when it depends on the props),
  filling its holder when it has no size of its own; a part's `inset` is its holder's padding, from
  the holder's outer edge (a switch thumb in its track); any other part with tokens is a frame.
  A text part with a height or padding of its own (a menu's section heading) is a frame named after the part,
  holding a text layer named `text`; a part with `margin-y` (a menu's separator) is a frame with that padding,
  holding a `line` frame with its other tokens. `max-width` binds the frame's maximum width. The `grow` child of a
  row fills it and is cut off with "…" (the variant gets a sample width of 240px).
  A `figma.textProps` text with `lines` (a textarea) fills its vertical part, wraps and is at least that many
  lines tall. A `figma.native` part (a textarea's resize grip) is a fixed grey vector in its holder's
  bottom-right corner, drawn where its `when` allows: it binds no variable, because the browser draws it,
  and the audit (`04`) skips it.
- **A paint stores its variable's value** beside the binding (Figma doesn't always refresh it, and then
  draws the placeholder black): the last step of `03` writes it, and reports how many as `refreshed`.
- **Properties**: `children` (the component's own text; its default follows the contract's sample text), per `figma.textProps` entry a text property and a `show…` boolean (a field's `value` and `placeholder`),
  per nested part with a `toggle` a boolean (on by default; off on the instances of a parent that `hide`s it),
  per `layout` part with a `slot` a slot property that offers the items' component (`children`; Figma names the layer after
  the property, not after the part; on `container` the slot is a frame filling the variant, and plain or repeated parts
  in it are sample content that designers duplicate, delete or reorder; an untouched slot follows
  the variant; once a designer edits it, its items keep their own `size`, `isInvalid` and `isDisabled`), and per icon slot a boolean (`toggle`, hidden by default) and an
  instance swap (`prop`), as in the contract's `iconSlots`. Only the set's own layers get them; a
  nested instance's layers belong to its own set.
- **Layout**: columns are the states; rows nest the props in contract order, with larger gaps between
  outer groups. The set has a dashed purple stroke and a 12px radius.

## 3. Check

- `04-audit.js` must report `problemCount: 0`; the result's `skipped` (from `03`) must be empty. A
  skipped entry is a contract property the builder doesn't map yet: extend `plugin/component.js`
  rather than fixing it in Figma.
- Take one screenshot of the section (`get_screenshot` on the section id from `03`). Look for clipped
  focus rings, inverse rows off their dark background and anything overlapping.
- For a component with icon slots, show both icons on one instance and look at it once (the variant
  must hug its content).

## 4. Hand off

Report the file link, the variant count, the variables created or updated, the audit result and
anything not generated. The generator lives in the repo, so a change to it goes through the usual
flow: commit on a branch, run `pnpm check`, then ask whether to open a pull request (in the user's
language). Changes made only in Figma are not committed anywhere: say so.

## Extending the generator

- `scripts/figma/build.mjs` reads the JSON and the contract and writes the scripts.
- `scripts/figma/plugin/*.js` are the Plugin API templates; `__DATA__` is replaced with the data.
- A new part type or property: add it to `plugin/component.js` (and keep `skipped` honest).
- Keep this file in step with what the scripts do.
