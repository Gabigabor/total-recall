# Proposal: role-based Inputs token names and per-group token collections

Status: **decided and done** (December 2026).

- Part 1 is done: the Inputs tokens are named by role (table below). Two changes to the table:
  the checkbox/radio/switch "on" colours became `color/checked/background` and
  `color/checked/content` (instead of `selection/*`, so they don't clash with the
  `color/selected/*` toggle and menu highlight), and `color/menu/selected` merged into
  `color/selected/background`. The three pairs were merged. `pnpm tokens:validate` (rule 7)
  now fails on a category token named after a component.
- Part 2 is done for Containers (`--ingrid-container-…`: Card, Accordion, Side Sheet, Menu).
  Buttons stay in Inputs for now (decided). State overlays and disabled colours are shared
  semantic tokens.

## 1. Role-based names (no component names in category tokens)

Category tokens describe the role of a surface or content, never the component that uses it.
Today ~25 Inputs tokens carry component words (`field`, `form`, `control`, `menu`, `label-gap`);
`field/text` is even used by Menu Item. Proposed renames (open questions: merge the three pairs
that already alias the same semantic token, or keep them apart, e.g. `content/label`?):

| Now | Proposed |
| --- | --- |
| `color/field/text`, `color/form/label` | `color/content/default` (merge) |
| `color/form/description` | `color/content/subtle` |
| `color/field/placeholder` | `color/content/placeholder` |
| `color/invalid/text` | `color/content/error` |
| `color/field/background`, `color/control/background` | `color/surface/default` (merge) |
| `color/menu/background` | `color/surface/overlay` |
| `color/menu/selected` | `color/surface/selected` |
| `color/field/border`, `color/control/border` | `color/border/default` (merge) |
| `color/menu/border` | `color/border/subtle` |
| `color/invalid/border` | `color/border/error` |
| `color/control/selected/background` | `color/selection/background` |
| `color/control/selected/mark` | `color/selection/content` |
| `size/{size}/control-size` | `size/{size}/indicator-size` |
| `size/{size}/track-width` | `size/{size}/indicator-width` |
| `size/{size}/thumb-size` | `size/{size}/knob-size` |
| `size/control-inset` | `size/indicator-inset` |
| `size/label-gap` | `size/stack-gap` |
| `size/menu/border-radius`, `size/menu/padding` | `size/overlay/border-radius`, `size/overlay/padding` |

Guard: `pnpm tokens:validate` fails when a category token path contains a component name
(read from the contracts) or a denied word (`field`, `form`, `menu`, `control`…); add the rule to
`ds-add-token` and the conventions.

## 2. One token collection per component group

Navigation groups already exist (Buttons, Inputs, Containers; see the conventions), but every
component still uses the Inputs collection (`--ingrid-input-…`, contract `category: inputs`).
With the first container, consider collections per group:

- **Buttons** (`--ingrid-button-…`): variant × appearance colours, state overlays, sizes.
- **Inputs** (`--ingrid-input-…`): content, surface, border, selection, indicator sizes.
- **Containers** (`--ingrid-container-…`): surface/overlay, border, radius, padding (Menu moves
  here; Card and Dialog join). Matches the rule that surface tokens are for containers.

Decided (December 2026): state overlays and disabled colours are **shared semantic tokens**,
like the focus ring, so they don't repeat in any collection (the 14 Inputs aliases were removed).
Remaining trade-off: shared sizes would still repeat, or need a shared collection; the validator (rule 3) and `ds-new-component` step 1 change to
allow the component's own group collection.
