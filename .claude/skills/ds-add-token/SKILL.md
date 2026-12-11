---
name: ds-add-token
description: Use when a component or design needs a token that doesn't exist yet (a colour, size, radius, spacing or type value). Adds it to packages/tokens/src/total-recall.tokens.json following the Total Recall taxonomy, then builds and validates.
---

# Add a token

The token JSON is the source of truth. Figma variables are generated from it later, so
everything Figma needs (collection, modes, scopes, code syntax, description) must be in the JSON.

The rules are the Total Recall taxonomy: `docs/variable-taxonomy.md` in this repository.
`packages/tokens/scripts/validate.mjs` enforces the mechanical ones.

## 1. Check you really need one

- Read the category collection (e.g. `inputs`) and the semantic collections in the JSON.
- Reuse an existing token whenever its **role** fits, even if the name isn't perfect.
- Never add a token for a single component (`button/…`), and never use a component word in a
  category token name (`field`, `form`, `control`, `menu`…): `pnpm tokens:validate` fails on it.
  Name the role: `content/*`, `surface/*`, `border/*`, `checked/*`, `selected/*`. Names describe a role inside any
  component of the category: `color/<variant>/<appearance>/<part>`, `size/<size>/<property>`.
- If the need is a one-off, say so and stop.
- Never add a state overlay, disabled or focus-ring token to a category collection: components
  use the shared semantic ones directly (`$extensions["io.total-recall"].sharedTokens` in the JSON).

## 2. Pick the tier

| Need | Tier | Collection |
| --- | --- | --- |
| A raw value that doesn't exist yet | 1 | `primitives` (size steps follow px × 25; no alpha colours). Write sizes in px: the build turns them into rem (16px = 1rem). |
| A new role (e.g. a new surface) | 2 | `colors`, `sizes`, `opacity` or `typography` |
| Something shared by a family of components | 3 | its category collection (`inputs`, …) |

Each tier aliases only the tier above it: semantic → primitives, category → semantic.
Ask the user before adding a primitive or a semantic token, or before creating a new category collection.

## 3. Write the token

Place it in the existing group order. Shape (example from Inputs):

```json
"background": {
  "$type": "color",
  "$value": "{colors.primary.default}",
  "$description": "Background of filled primary inputs. Pair with color/primary/filled/label.",
  "$extensions": {
    "com.figma": {
      "collection": "Inputs",
      "codeSyntax": { "WEB": "var(--tr-input-primary-filled-background)" },
      "scopes": ["FRAME_FILL"],
      "modes": { "Value": "{colors.primary.default}" }
    }
  }
}
```

- **modes:** one entry per mode of the collection. Colors needs both `Light` and `Dark`
  (follow the dark-mode rules in the taxonomy). `$value` equals the default mode's value.
- **codeSyntax.WEB:** `var(--tr-<name>)` with the collection's prefix rule
  (Colors: `--tr-color-…` with `semantic/` dropped; Inputs: `--tr-input-…` with
  `color/` and `size/` dropped). It must be unique. Never change an existing one without asking:
  it is a breaking change for code.
- **scopes:** from the taxonomy's scope table; primitives get `[]`; never `ALL_SCOPES`.
- **description:** where to use it and what it pairs with. Write sizes as rem with px, e.g.
  `0.5rem (8px)`. Use ’ instead of '.
- Translucent colours: `{"color": "{primitives.color.black}", "opacity": "{primitives.opacity.5}"}`.

## 4. Build and check

```sh
pnpm tokens && pnpm tokens:validate
```

Both must pass. Read any contrast warning and report it; don't change other tokens to fix it.
The one exception: when you changed a colour group's `default` (or its primitive), run
`pnpm tokens:on-colours --write` so its `on-<group>` follows, and report the change. A new label
or content token on a group's solid colour aliases that group's `on-<group>`, never a fixed colour.

## 5. Hand off

Report: token path → alias → CSS name, and which component will use it. If a component's
contract should use it, update the contract and run `pnpm contracts`.

Then commit the change on a branch and **ask the user whether to open a pull request**
(in their language, e.g. "Elkészült, a checkek zöldek. Nyissak PR-t?"). Don't open a PR,
or push to an existing PR's branch, until they say yes.
