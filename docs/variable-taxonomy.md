# Total Recall token taxonomy

_Last updated: 11 December 2026._

How Total Recall's tokens are structured, named and changed. **Code is the source of truth:** every
token lives in `packages/tokens/src/total-recall.tokens.json` (in the Figma variable format), and the
Figma variables are generated from that file. `pnpm tokens:validate` checks the rules that can be
checked mechanically. The Storybook page Foundation / Tokens › Taxonomy shows the same structure
with live counts, groups and aliases read from the JSON.

## At a glance

```mermaid
flowchart LR
  P["1 · Primitives<br/>raw values, named by value"] --> S["2 · Semantic<br/>Colors (Light, Dark), Sizes,<br/>Opacity, Typography"]
  S --> C["3 · Category<br/>Inputs, Containers, Navigation,<br/>Feedback, Data Display, Layout"]
  S --> T["Text styles<br/>bound to Typography"]
  C --> X["Components"]
  T --> X
  S -. "shared semantic tokens:<br/>focus ring, state overlays, disabled" .-> X
```

Each tier aliases only the tier directly above it: semantic collections alias Primitives,
category collections alias the semantic collections, and text styles bind Typography.
Components use their category collection and text styles, plus a small set of **shared semantic
tokens** that are the same for every component: the focus ring, the state overlays and the
disabled colours (see [Shared semantic tokens](#shared-semantic-tokens)).

## Collections

Total Recall has 11 token collections and 15 text styles. Each collection belongs to exactly one tier.

| Collection | Tier | Modes | Groups | Tokens | CSS prefix |
| --- | --- | --- | --- | --- | --- |
| Primitives | 1 · Primitive | Value | `color`, `size`, `count`, `opacity`, `typography` | 392 | `--tr-` |
| Colors | 2 · Semantic | Light, Dark | `surface`, `surface/on-surface`, `primary`, `accent/1`, `accent/2`, `semantic/*`, `border`, `state`, `focus-ring`, `scrim` | 86 | `--tr-color-` |
| Opacity | 2 · Semantic | Value | `opacity` | 4 | `--tr-` |
| Sizes | 2 · Semantic | Value | `border`, `border-radius`, `spacing`, `dimension`, `focus-ring`, `panel`, `breakpoint`, `container`, `grid` | 74 | `--tr-` |
| Typography | 2 · Semantic | Value | `display`, `headline`, `title`, `body`, `label` | 75 | `--tr-` |
| Inputs | 3 · Category | Value | `color`, `size` | 65 | `--tr-input-` |
| Containers | 3 · Category | Value | `color`, `opacity`, `size` | 29 | `--tr-container-` |
| Navigation | 3 · Category | Value | `color`, `size` | 26 | `--tr-nav-` |
| Feedback | 3 · Category | Value | `color`, `size` | 48 | `--tr-feedback-` |
| Data Display | 3 · Category | Value | `color`, `size` | 51 | `--tr-data-` |
| Layout | 3 · Category | Value | `size` | 26 | `--tr-layout-` |

Text styles are composite: 15 styles (`Display/Large` … `Label/Small`) whose five properties are
bound to the Typography collection. In code they are classes (`.tr-text-…`).

Only Colors has modes. Category collections and text styles still switch between Light and Dark,
because their aliases resolve through Colors. Sizes are px in the JSON (Figma works in px) and rem
in CSS (16px = 1rem).

## Primitives

Primitives hold raw values only. They are never applied in designs directly; every semantic token aliases one of them.

| Group | Contents | Naming rule |
| --- | --- | --- |
| `color/<palette>/<step>` | 26 Tailwind v4 palettes (red … rose, slate … taupe), converted from OKLCH to sRGB hex | Steps 50, 100–900, 950; 500 is the base of each ramp |
| `color/brand/<step>` | A supplementary ramp for a primary colour that no Tailwind palette gives. Only used when primary is built on it (today it isn’t: primary is violet) | Steps 50–900 (no 950) |
| `color/black`, `color/white`, `color/transparent` | Solid black and white; fully transparent white | Single values, no steps |
| `size/<step>` | One scale for every dimension: spacing, radius, border, font size, line height, icon and control size | Step = px × 25 (4px = `size/100`, 16px = `size/400`); `size/full` = 9999 for pills |
| `opacity/<n>` | 0 to 100 in steps of 5 | Name = the percentage |
| `typography/font-family/sans` | Source Sans Pro | — |
| `typography/font-weight/<name>` | 200 extralight … 900 black | Tailwind weight names |
| `typography/letter-spacing/<step>` | −0.8 … 1.6px | 500 = 0 (normal); lower is tighter, higher is wider |

Rules:

- **No transparency in colours.** Translucent colours are built at the semantic level from a solid colour plus an opacity primitive (see Colors). Don't add alpha colour ramps.
- **One size scale.** Font sizes, line heights, radii and border widths all alias `size/*`. Add a missing value as a new `size` step that follows the × 25 rule, never as a separate group.
- **Scale names carry the value.** For size and opacity, the step name can always be converted back to the value; keep it that way.
- **Scopes are always empty** so primitives never appear in Figma's pickers.

## Colors

Colors is the only collection with modes (Light and Dark). Every value in every mode is an alias to a colour primitive (86 tokens).

| Group | Palette | Tokens | Used for |
| --- | --- | --- | --- |
| `surface` | gray | default, subtle, muted, strong, inverse, disabled, overlay | Backgrounds of pages, containers and overlay components |
| `surface/on-surface` | neutral (the primary palette for `brand`) | default, subtle, muted, disabled, inverse, brand | Text and icons on surface backgrounds |
| `primary` | violet (see Choosing the primary palette) | 6 shades + 2 on-colours | Primary actions |
| `accent/1` | indigo | 6 shades + 2 on-colours | Secondary emphasis |
| `accent/2` | rose | 6 shades + 2 on-colours | Tertiary emphasis, promotions |
| `semantic/error`, `warning`, `success`, `info` | red, amber, green, blue | 6 shades + 2 on-colours each | Status and feedback |
| `border` | neutral | subtle, default, strong, bold, disabled | Borders and dividers |
| `state`, `state/inverse` | black / white + opacity | hover, focus, selected, pressed (+ state/inverse/disabled, `state/disabled`) | Interaction overlays |
| `focus-ring` | blue | one token | The keyboard focus ring of every component |
| `scrim` | black | one token | The backdrop behind modal overlays (with `opacity/overlay`) |

### Choosing the primary palette

`primary` (and `surface/on-surface/brand`, the primary colour as text on surfaces) aliases one Tailwind
palette from the primitives, today `violet`. To change the primary colour, point these tokens at
another palette; the primitives don’t change. The `brand` ramp is supplementary: fill it and point
primary at it only when no Tailwind palette fits the wanted colour. Either way:

- pick the `default` step whose `on-primary` (white or `neutral/950`) reaches 4.5:1 (`pnpm tokens:on-colours --write`
  then `pnpm tokens:validate`);
- pick the `surface/on-surface/brand` steps (Light and Dark) that reach 4.5:1 on every surface (rule 9);
- `default` may move off 500 for this, as error and primary do (see Known exceptions).

### The 6-shade pattern

Every colour group (`primary`, `accent/*`, `semantic/*`) has the same six shades:

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `default` | 500 | 500 | The main colour |
| `lighter` | 400 | 600 | Softer variant |
| `darker` | 600 | 400 | Stronger variant |
| `subtle` | 200 | 800 (brand ramp: 700) | Faint tint: selected containers |
| `subtler` | 100 | 900 (brand ramp: 800) | Fainter tint: banners, alerts, tags |
| `subtlest` | 50 | 950 (brand ramp: 900) | Faintest tint: large tinted areas |

Dark-mode rules:

- The main colour stays 500 in both modes.
- `lighter` and `darker` swap 400 and 600, so the visual direction of hover and pressed is the same in both modes.
- The faint tints become dark tints, so they still read as subtle on a dark surface.

### On-colour pairing

Every background token has exactly one family of content tokens that may sit on it:

| Background | Text and icons on it |
| --- | --- |
| `surface/*` | `surface/on-surface/*` (only `surface/on-surface/inverse` on `surface/inverse`) |
| `<group>/default`, `lighter`, `darker` | `<group>/on-<group>`, e.g. `primary/on-primary` |
| `<group>/subtle`, `subtler`, `subtlest` | `<group>/on-<group>-subtle`, e.g. `primary/on-primary-subtle` |

`on-<group>` is white or `neutral/950`, whichever contrasts better with the group's `default`, in each mode, and it must reach 4.5:1. `on-<group>-subtle` is the group's 800 in Light and 200 in Dark.

**On-colours follow their background (checked).** When a group's `default` changes (a new primary palette, a project theme), its `on-<group>` must follow: `pnpm tokens:on-colours --write` picks white or `neutral/950` again, and `pnpm tokens:validate` fails while one is wrong, or when neither reaches 4.5:1 (then pick a lighter or darker default shade). Every label and icon on a group's solid colour reaches it through an alias of `on-<group>` (a category `…/background` that aliases `<group>/default`, `lighter` or `darker` has its `…/label` and `…/content` alias `<group>/on-<group>`, also checked), so Button labels, checkbox marks and badge text change with it, without touching a component.

**Text on surfaces reaches 4.5:1 (checked).** Every `surface/on-surface/*` text colour (except `disabled` and `inverse`) and every category label or content colour drawn without a fill (Inputs outlined and text labels, except inverse, and Inputs `content/*`) must reach 4.5:1 on `surface/default`, `subtle`, `muted` and `overlay`, in Light and Dark. `pnpm tokens:validate` fails otherwise. Pairs that fail today and wait for a decision are listed in the validator (`SURFACE_TEXT_EXCEPTIONS`) and only warn; see Open decisions.

### Translucent colours

A translucent colour is one variable whose value combines two aliases: a solid colour primitive and an opacity primitive. For example, `state/hover` is `color/black` + `opacity/5` in Light and `color/white` + `opacity/5` in Dark.

- **State overlays** (`hover`, `focus`, `selected`, `pressed`) sit on top of a component's background, whatever its colour. Use `state/inverse/*` on `surface/inverse`.
- **`state/disabled`** replaces a disabled component's background instead of overlaying it, and is the same for every component colour.
- **`surface/disabled`** is for large disabled areas such as a disabled input field.

**Every disabled element uses the same 25% transparency,** so a disabled element reads the same on any background: `state/disabled` and `surface/disabled` for backgrounds, `border/disabled` for borders, and `surface/on-surface/disabled` for text and icons are all black at 25% in Light and white at 25% in Dark. Layer dimming uses opacity/disabled, also 25%. Keep these in step: a change to one disabled value means changing all of them.

### The Fixed mode (Figma only)

In Figma, Colors has a third mode, **Fixed**: every variable's Light value, in both themes. It is not
in the token JSON; the Figma generator (`scripts/figma/build.mjs`) copies it from Light, so it can't
drift. Components that stay light in both themes (a contract's `figma.lockLightMode`, in Total Recall the
inverse variants) and the `surface/inverse` backgrounds behind them use the Fixed mode explicitly, so
they look the same inside a Dark frame. In code the same thing is `data-theme="light"` on the component.

## Sizes, Opacity and Typography

These three semantic collections have one mode each. Every value aliases `size/*`, `opacity/*` or a `typography/*` primitive.

### Sizes

| Group | Tokens (px) | Scope |
| --- | --- | --- |
| `border` | none 0, default 1, strong 2, heavy 4 | Stroke width |
| `border-radius` | square 0, subtle 4, soft 8, rounded 16, extra-rounded 24, pill (full) | Corner radius |
| `spacing` | none 0, 4xs 1, 3xs 2, 2xs 4, xs 8, sm 12, md 16, lg 24, xl 32, 2xl 36, 3xl 40, 4xl 48 | Gap and padding |
| `dimension` | 2xs 12, xs 16, sm 20, md 24, lg 32, xl 36, 2xl 40, 3xl 44, 4xl 48, 5xl 56, 6xl 64 | Width and height |
| `focus-ring/width` | 2 | Stroke width |
| `focus-ring/offset` | 2 | None (Figma can't bind position); CSS outline-offset |
| `panel` | sm 320, md 384, lg 480 | Width/height (panels over the page: side sheets, modals, toasts) |

- **Spacing and dimension** use t-shirt sizes ordered from small to large.
- **Border radius** names describe the shape, not the component, so one radius can serve many components.

### Opacity

`transparent` 0, `disabled` 25, `overlay` 50, `opaque` 100. These are for layer opacity, for example dimming a whole disabled image or the backdrop behind a dialog. Translucent colours use opacity primitives directly (see Colors).

### Typography

The collection follows the Material 3 type-scale structure: 5 roles × 3 sizes = 15 combinations, each with font family, font size, line height, font weight and letter spacing (75 variables).

| Role | Large | Medium | Small | Weight | Used for |
| --- | --- | --- | --- | --- | --- |
| `display` | 48/56 | 40/48 | 32/40 | 400 | Short hero and marketing lines |
| `headline` | 28/36 | 24/32 | 20/28 | 600 | Page and section headings |
| `title` | 18/26 | 16/24 | 14/20 | 600 | Titles of cards, dialogs and list items |
| `body` | 16/24 | 14/20 | 12/18 | 400 | Running text |
| `label` | 16/20 | 14/16 | 12/16 | 600 | Text inside components: buttons, tabs, chips |

Values are font size / line height in px. Only the Material 3 structure is used; the values come from the size scale.

- Designers apply the text styles (`Display/Large` … `Label/Small`), never the typography variables one by one.
- A new text role or size means 5 new variables plus a new text style with all 5 properties bound.

## Category collections (tier 3)

A category collection holds the tokens one family of components shares. Its values alias
semantic tokens, never primitives. It has a `color/` and a `size/` group (plus `opacity/` where
needed); new tokens go into the group that matches their type.

**Names describe a role inside any component of the category, never a component:**

| Pattern | Used for | Example |
| --- | --- | --- |
| `color/<variant>/<appearance>/<part>` | Variant colours (buttons, toggles; feedback) | `color/primary/filled/background`, `color/error/subtle/border` |
| `color/content/<role>` | Text and icons | `color/content/default`, `color/content/error` |
| `color/surface/<role>` | Backgrounds | `color/surface/default`, `color/surface/overlay` |
| `color/border/<role>` | Outlines and dividers | `color/border/default`, `color/border/error` |
| `color/checked/<part>`, `color/selected/<part>`, `color/highlight/<part>` | Checked indicators; selected items; a selected row | `color/checked/background`, `color/selected/indicator` |
| `size/<property>` | Sizes that don't change with size | `size/border-radius`, `size/stack-gap` |
| `size/{size}/<property>` | Per size: `small`, `medium`, `large` | `size/medium/height`, `size/large/row-height` |

### Inputs (`--tr-input-…`)

Every input-type component: buttons, icon, toggle and split buttons, button and toggle groups,
text fields, textareas, date and time fields, date pickers, selects, autocompletes, calendars, checkboxes, radios, switches, menu items, labels
and helper text.

| Group | Tokens |
| --- | --- |
| `color/{primary,neutral,destructive,inverse}/{filled,outlined,text}` | background, border, label (per appearance) |
| `color/content` | default, subtle, placeholder, error |
| `color/surface` | default |
| `color/border` | default, error |
| `color/checked` | background, content (checkbox, radio, switch when on) |
| `color/selected` | background, border, label (selected menu item, toggle) |
| `size` | border-radius, border-radius-full, border-width, border-width-heavy, indicator-inset, stack-gap |
| `size/{size}` | height, padding-x, padding-y, gap, icon-size, group-gap, indicator-size, indicator-width, knob-size |
| `size/xsmall` | height, icon-size (only the Icon Button’s extra-small size, for buttons inside small fields) |

**Inverse inputs are only for dark backgrounds** (`surface/inverse` in Light mode) and use the
inverse shared tokens. **Inverse is locked to Light mode:** in code the component sets
`data-theme="light"` on itself (and the dark container behind it needs it too); in Figma every
Inverse variant has an explicit Colors mode of Light.

### Containers (`--tr-container-…`)

Components that hold other content: Card, Accordion, Side Sheet, Modal, Popover and Menu.

| Group | Tokens |
| --- | --- |
| `color/surface` | default, overlay |
| `color/border` | default |
| `color/content` | default, subtle |
| `color/scrim`, `opacity/scrim` | the backdrop behind modal overlays |
| `size` | border-width, border-radius, overlay/border-radius, overlay/padding |
| `size/{size}` | padding, gap, inset, row-height, icon-size, panel-width |

### Navigation (`--tr-nav-…`)

Components that move between views or places: Tabs and Tab, Navigation Bar and Nav Link.

| Group | Tokens |
| --- | --- |
| `color/content` | default (selected or current), subtle (the others) |
| `color/selected` | indicator (underline), background (contained) |
| `color/border` | default (the divider) |
| `size` | border-width, indicator-thickness, border-radius |
| `size/{size}` | height, padding-x, gap, icon-size (items); content-gap (between a list and its content); item-gap (between links) |

### Feedback (`--tr-feedback-…`)

Status marks and messages: Badge, Alert and Toast, in five variants (neutral, info, success,
warning, error), each in three appearances. Neutral uses the surface colours; the others the
semantic `info`, `success`, `warning` and `error` groups.

| Group | Tokens |
| --- | --- |
| `color/<variant>/subtle` | background, border, content (alerts) |
| `color/<variant>/inverse` | background, content: the subtle colours swapped (toasts, locked to Light mode) |
| `color/<variant>/bold` | background, content (badges) |
| `size` | border-width, border-radius, indicator-radius, padding, gap, stack-gap, icon-size, message-width, dot-size |
| `size/{small,medium}` | indicator-height, indicator-padding-x |

### Data Display (`--tr-data-…`)

Components that show data: Tag, Tag Group and Table.

| Group | Tokens |
| --- | --- |
| `color/<variant>` | background, border, content (tags, the five feedback variants) |
| `color/selected` | background, border, content (a selected tag: primary) |
| `color/surface` | default, header, striped (tables) |
| `color/content` | default, subtle |
| `color/border` | default |
| `color/highlight` | background (a selected row) |
| `size` | border-width, border-radius, container-radius, handle-width, stack-gap |
| `size/{size}` | height, padding-x, gap, icon-size, group-gap, row-height, cell-padding-x |

### Layout (`--tr-layout-…`)

The page layout components: Container, Grid and Stack.

| Group | Tokens |
| --- | --- |
| `size` | max-width |
| `size/{base,sm,md,lg,xl,2xl}` | columns, gutter, margin (the layout grid from each breakpoint up) |
| `size/gap` | none, 2xs, xs, sm, md, lg, xl (aliases of `spacing/*`) |

## Breakpoints, containers and the layout grid

Sizes holds the responsive tokens, with Tailwind's names and values (mobile-first, rem):

| Group | Tokens | Used in |
| --- | --- | --- |
| `breakpoint` | sm 640, md 768, lg 1024, xl 1280, 2xl 1536 | Media queries, only in Layout components and page CSS |
| `container` | 3xs 256 … 7xl 1280 (13 sizes) | Container queries in components |
| `grid/{base,sm,md,lg,xl,2xl}` | columns (4 / 8 / 8 / 12 / 12 / 12), gutter, margin | The layout grid; aliased by the Layout collection |
| `grid/max-width` | 1280 | The widest page content |

Column counts are primitives in `count/*` (plain numbers in CSS). Queries are written with the
token values in rem (`@media (width >= 48rem)`); `pnpm check` fails on any other length in a
query, and on a media query in a component outside Layout. Projects can't override these tokens
for now.

### Rules for category collections

- **No component-level tokens.** Names describe a role (`color/content/default`,
  `size/medium/height`), never a component (`button/…`, `field/…`). `pnpm tokens:validate` checks it.
- **New categories get new collections.** When another family of components needs shared tokens,
  create a collection for it (with its own CSS prefix) rather than growing an existing one.
- **Shared roles are not here.** The focus ring, the state overlays and the disabled colours are
  the same for every component; components use the semantic tokens directly.

## Shared semantic tokens

A few roles are identical in every component and every category, so components use these
semantic tokens directly instead of through a category alias. This is the only exception to
"components use category tokens". No category collection repeats them. The list lives in the
token JSON, in `$extensions["io.updown"].sharedTokens`.

| Role | Token | Used for |
| --- | --- | --- |
| Focus ring | `focus-ring`, `focus-ring/width`, `focus-ring/offset` | The focus-ring layer, outside the component |
| State overlays | `state/hover`, `state/focus`, `state/pressed` | The state-overlay layer’s fill |
| State overlays on inverse | `state/inverse/hover`, `state/inverse/focus`, `state/inverse/pressed` | The same, on `surface/inverse` |
| Disabled fill | `state/disabled` | The background of a disabled component |
| Disabled outline | `border/disabled` | The border of a disabled component |
| Disabled text and icons | `surface/on-surface/disabled` | Labels, values, helper text, icons and marks |
| Disabled on inverse | `state/inverse/disabled` | Every disabled colour on `surface/inverse` |

A colour that applies only in the disabled state must be one of the four disabled tokens (the
contract validator checks it). `state/selected` is not shared: a category aliases it where it has
a selected role. Components draw the focus ring on its own layer, `focus-ring/offset` (2px)
outside their edge, so the ring never replaces the component's own border.

In Figma, a component layer may bind only its category collection’s variables, text styles and
these shared tokens, imported from the published Foundation library.

## Naming, CSS, scopes and descriptions

Every token must pass all four rules below.

### 1. Naming

- Lowercase, slash-separated groups, hyphens inside words: `surface/on-surface/subtle`.
- Primitives are named by value (`size/400`, `opacity/40`, `color/blue/500`).
- Semantic and category tokens are named by role (`primary/default`, `spacing/md`, `border-radius/soft`, `content/error`), never by value or component. `pnpm tokens:validate` fails on a category token segment that is a component name or word (`field`, `form`, `control`, `menu`, `button`…).
- Scales go from small to large: numeric steps for primitives, t-shirt sizes (`4xs` … `6xl`) or ordered words (`subtle` → `bold`) for semantic tokens.

### 2. CSS code syntax

Every token has a WEB code syntax `var(--tr-<name>)`, where `<name>` is the token name with
slashes replaced by hyphens and the collection's prefix rule applied.

| Collection | Pattern | Example |
| --- | --- | --- |
| Primitives | `--tr-<name>` | `color/blue/500` → `var(--tr-color-blue-500)` |
| Colors | `--tr-color-<name>`, `semantic/` dropped | `semantic/error/default` → `var(--tr-color-error-default)` |
| Opacity, Sizes, Typography | `--tr-<name>` | `spacing/md` → `var(--tr-spacing-md)` |
| Inputs | `--tr-input-<name>`, `color/` and `size/` dropped | `size/medium/height` → `var(--tr-input-medium-height)` |
| Containers | `--tr-container-<name>`, the same drops | `color/surface/overlay` → `var(--tr-container-surface-overlay)` |
| Navigation | `--tr-nav-<name>`, the same drops | `color/selected/indicator` → `var(--tr-nav-selected-indicator)` |
| Feedback | `--tr-feedback-<name>`, the same drops | `color/error/subtle/border` → `var(--tr-feedback-error-subtle-border)` |
| Data Display | `--tr-data-<name>`, the same drops | `size/large/row-height` → `var(--tr-data-large-row-height)` |
| Layout | `--tr-layout-<name>`, the same drops | `size/md/gutter` → `var(--tr-layout-md-gutter)` |

Every CSS name must be unique across all collections. The built CSS keeps the alias chain
(`--tr-input-primary-filled-background` → `--tr-color-primary-default` →
`--tr-color-violet-600`), so a changed primitive or alias reaches every component.

### 3. Scopes

| Kind of token | Scopes |
| --- | --- |
| Primitives | none |
| Backgrounds (`surface`, `state`, fills) | Frame fill, shape fill |
| Colour groups (`primary`, `accent`, `semantic`) | All fills, stroke colour |
| Text and icon colours (`on-*`, `…/label`) | Text fill, shape fill |
| Border colours, focus ring | Stroke colour |
| `border`, `focus-ring/width`, `border-width` | Stroke width |
| `border-radius` | Corner radius |
| `spacing`, padding, gap | Gap |
| `dimension`, height, icon size | Width/height |
| `opacity` | Layer opacity |
| Typography | The matching font property |

Never use "All scopes".

### 4. Descriptions

Every semantic and category token has a description that says where to use it and what it pairs with, for example: `primary/on-primary` — "Text and icons placed only on primary/default, primary/lighter or primary/darker backgrounds." Primitives all carry the same line: don't apply directly; reference a semantic token.

## Changing tokens

Change the token JSON, then run `pnpm check` (it builds the tokens and runs every validator).
Figma follows from the JSON. The `ds-add-token` skill walks through adding one.

### Adding a token

1. Reuse an existing token whenever its role fits.
2. Pick the lowest tier that needs it: a raw value in Primitives, a role in a semantic
   collection, something a family of components shares in its category collection. A new
   primitive or semantic token, or a new category collection, is agreed first.
3. Alias one tier up only: semantic → Primitives, category → semantic. Never a raw value above
   the primitive tier.
4. Name it by role (or by value, for primitives) and place it in the existing group order.
5. Give it scopes, its `--tr-` CSS code syntax and a description; in Colors, both Light and Dark.
6. Check that its CSS name is unique (`pnpm tokens:validate` does).

### Changing a value

1. Change the alias, not the raw value, unless it is a primitive.
2. A primitive change reaches every token that aliases it; check its dependents first.
3. For colours, re-check the contrast of every pair that uses it.

### Renaming or deleting

Both are breaking changes for code: agree them first. Update every component's CSS and
contract that uses the token, and every description that mentions it. In Figma, rename in place
so the variable ID, and every binding, stays.

## Known exceptions and open decisions

Known exceptions to the rules above:

- **Typography primitives' CSS names omit the group.** `typography/font-weight/semibold` is `--tr-font-weight-semibold`, not `--tr-typography-font-weight-semibold` (15 variables).
- **Border width CSS names differ from the Figma group.** `border/default` in Sizes is `--tr-border-width-default` (4 variables).
- **The brand ramp has no 950,** so when primary is built on it, its faint tints in Dark mode use 700/800/900 instead of 800/900/950.
- **Error is built on 600, not 500.** semantic/error/default is red/600 in both modes, lighter is 500/700 and darker is 700/500 (Light/Dark), and on-error is white. White on red/600 is 4.77:1; white on red/500 would only be 3.81:1. White on error/lighter (Light) and error/darker (Dark) is 3.81:1, so use those two for fills without text.
- **Primary is built on violet/600, not 500.** primary/default is violet/600 in both modes, lighter is 500/700 and darker is 700/500 (Light/Dark), and on-primary is white. White on violet/600 is 5.89:1; on violet/500 it would only be 4.4:1. White on primary/lighter (Light) and primary/darker (Dark) is 4.4:1, so use those two for fills without text.
- **The brand ramp is out of order at 300/400:** `brand/300` (#a9d354) is darker than `brand/400` (#a4df2b).
- **focus-ring/offset has no scopes.** Figma can't bind a variable to a layer's position, so the token exists for code (outline-offset) and as the documented gap; component focus-ring layers are placed 2px outside by hand.

Open decisions:

- [x] Contrast on the primary colour: primary now aliases violet, built on violet/600 (white text 5.89:1); text and outlined buttons use violet/700 on white (7.3:1).
- [ ] Text on surfaces that is still under 4.5:1 (warned by the validator): `surface/on-surface/muted` (neutral/500) in Dark, and on `surface/muted` in Light; destructive outlined/text labels and `content/error` on `surface/muted` in Dark (3.85:1).
- [ ] Whether to keep `color/transparent` or express transparency only through opacity primitives.
- [ ] Whether buttons need a colour option (accent, error) beyond primary.
