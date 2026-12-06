# Proposal: component structure in the contract (layout tree)

Status: **decided; steps 1–2 done, step 3 started** (December 2026): option A, `layout` at the top
level, `count` and `figma.text` included, plus `figma.icons` (which of a part's icons Figma shows
when it depends on the props). Filled in so far: Checkbox, Radio, Switch, Control Label; Control
Label and Checkbox are built in Figma from them. Step 3 of building nested components in Figma; steps 1–2 (in-place
updates, nested instances from the object form of `components`) are done.

## Why

The Figma generator (`scripts/figma/build.mjs`) draws each variant as one horizontal row of
parts, in anatomy order. That is right for Button, Icon Button and Split Button, but most
components are not one row:

| Shape | Components |
| --- | --- |
| A label, a field and helper text stacked; the field is a row of its own | Text Field, Textarea, Select, Autocomplete, Date Field, Time Field, Date Picker, Date Range Picker |
| A group: a label, the items, helper text stacked | Checkbox Group, Radio Group, Tag Group |
| A control drawn inside another part | Checkbox (overlay, mark and ring inside the box), Radio (circle), Switch (thumb inside the track) |
| A header row over content and a footer | Modal, Side Sheet, Card, Accordion Item, Calendar, Range Calendar |
| An icon beside a column of title, description and action | Alert, Toast |
| Rows of repeated items | Menu, Table, Tabs, Navigation Bar, the group components |

The contract can't tell the generator any of this: `anatomy` is a flat list of part names. The
structure exists only in each component's JSX (which `data-part` element sits inside which),
and the generator doesn't read JSX. About 30 of the 45 components need it.

## Options

| Option | What it means | Fit |
| --- | --- | --- |
| **A. A layout tree in the contract** (recommended) | Each part that holds other parts lists its children and its direction. Written by hand, checked by `pnpm contracts`. | Good: explicit, readable, the same source the Figma generator and the Storybook anatomy can both use. Costs a few lines per contract. |
| **B. Read it from the rendered DOM** | Render every story (Storybook test runner or Playwright) and record the `data-part` nesting. | The structure is guaranteed to match the code, but it needs a browser in the build, and direction and alignment come from CSS, which a DOM walk can't name reliably. Better as a check than as the source. |
| **C. Infer it from the tokens** | A part with `padding` and `gap` holds the next parts… | Too weak: tokens don't say which parts are inside which. |

Recommendation: **A**, with **B as a later check** (a test that renders each story and compares
the `data-part` nesting with the contract's tree).

## The shape (option A)

A new top-level `layout`, keyed by the parts that hold other parts. Parts no entry lists stay
children of `container`, in anatomy order, so every current contract stays valid as it is.

```json
"layout": {
  "container": { "direction": "vertical", "children": ["label", "field", "description", "error-message"] },
  "field": { "direction": "horizontal", "align": "center", "children": ["value", "button"] }
}
```

Each entry:

| Key | Values | Default |
| --- | --- | --- |
| `children` | anatomy parts, in order; each part has one parent | (required) |
| `direction` | `horizontal`, `vertical`, or `stack` (children on top of each other: a box with its mark, a track with its thumb) | `horizontal` |
| `align` | cross-axis: `start`, `center`, `end`, `stretch` | `center` |
| `justify` | main axis: `start`, `center`, `end`, `space-between` | `start` |
| `width` | `hug` or `fill` (fills its parent) | `hug` |

`direction`, `align` and `justify` take the same value forms as the `components` props: a
literal, the parent's value (`"{orientation}"`), or a map from one prop
(`{"orientation": {"horizontal": "horizontal", "vertical": "vertical"}}`), so a Tabs list can
turn vertical with its prop.

The `state-overlay` and `focus-ring` layers stay special: they cover, or sit outside, the part
whose entry lists them (a checkbox's box), not the whole variant.

Two smaller additions, needed by the same components:

- **Repeated items**: `"count": 3` on a `components` entry (menu items, tabs, nav links, group
  items) draws that many instances.
- **Sample text**: `figma.text` gives the text Figma shows in a part (`{"title": "Title",
  "description": "Description"}`); without it, a text part shows the component's name.

Not in scope: overlays (menus, popovers, a date picker's calendar). They stay `overlay: true` and
are left out of the component; an "open" example can come later, as a separate frame.

## What checks it

`pnpm contracts` would check that every key and child is an anatomy part, every part has at most
one parent, there are no loops, `container` is the root, and every value form resolves to an
allowed value for every combination (like the `components` props).

## Steps

1. Schema, types and the contract check for `layout`, `count` and `figma.text`. Storybook's
   anatomy drawing is unchanged.
2. The generator: nested auto-layout frames from `layout`, the overlay and ring inside their
   part, `count` and sample text.
3. Fill in the contracts, group by group, checking each in Figma: controls (Checkbox, Radio,
   Switch), fields and field groups, Alert and Toast, Modal, Side Sheet, Card and Accordion Item,
   then Tabs, Navigation Bar, Menu and the groups, and Table and the calendars last.
4. Later: the DOM check (option B), and the Storybook anatomy drawn from the tree.

## Decisions

- **A**: the tree is written in the contract; B comes later as a check.
- `layout` is a top-level key: it describes the component, not only Figma.
- `count` and `figma.text` are included now.
