# Proposal: role-based Inputs token names and per-group token collections

Status: **partly decided** (December 2026). Part 2 is done for Containers: a Containers
collection (`--ingrid-container-…`, role-based names) holds Card, Accordion, Side Sheet and Menu;
state overlays and disabled colours became shared semantic tokens. **Still open:** part 1, the
role-based renaming of the Inputs tokens, and whether Buttons gets its own collection.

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
