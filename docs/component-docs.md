# Component documentation (zeroheight)

Each component's zeroheight page is generated from code. It is written for designers, product
owners and stakeholders first; the Code, Tokens and Accessibility tabs serve developers.

| Source | What it gives the page |
|---|---|
| `<Name>.docs.md` | Every plain-language word: summary, principles, what it does, parts, when to pick each option, guidance, behaviour, label writing, related components |
| `<Name>.contract.json` | Props and values, states, tokens, do’s and don’ts (with examples), accessibility |
| `<Name>.stories.tsx` | The live Storybook embeds |
| Total Recall Docs (Figma) | The images: anatomy, one frame per property, content variants, states, one per do/don’t |

Nothing on the page is written by hand in zeroheight: change the sources, then regenerate.

## `<Name>.docs.md`

Markdown with fixed `##` sections, in this order. `pnpm contracts` checks the file against the
contract: unknown sections, missing or extra props, values, icon slots, anatomy parts, related
components and stories are errors.

```md
# Button

One or two sentences: what it is for. (The page introduction.)

## Principles            optional; ### one per principle, a short paragraph each
## What it does          required; a bullet list
## Anatomy               optional; - <part>: text, parts from the contract's anatomy
## Properties            required; ### <prop>, a summary line, then - <value>: when to pick it
## Icons                 required with icon slots; - <slot part>: when to use it
## States                - disabled: text (required with a disabled state), - interaction: text
## Guidance              optional; ### free-form sections (paragraphs and bullets)
## Behavior              optional; ### free-form: width, long labels, keyboard…
## Content               optional; ### free-form: how to write labels (its own tab)
## Related               optional; - <ContractName>: when to use it instead
## Stories               optional; - example: <story>, - all: <story> (kebab-case export names)
```

Write only what the component really does: behaviour sections describe the code, not wishes.
Inline Markdown allowed: `**bold**`, `` `code` ``, `[link](url)`.

## The page

| Tab | Content |
|---|---|
| Usage | Summary, status, example, principles, anatomy (image + parts), properties (one image + table each), content variants, states, guidance, do’s and don’ts (with images), behaviour, related |
| Content | The `## Content` sections |
| Code | Playground, import, props table, examples |
| Tokens | Live token tables (size, colour per variant, states, disabled, focus) |
| Accessibility | Role, accessible name, keyboard |

## Generating

Generate only from `main`: the page must describe the component as it can be used today, so never
from a branch, and never for props, options or behaviour that aren't merged yet.

```sh
node scripts/figma-docs/build.mjs Button      # Plugin API script for the Docs file's frames
node scripts/zeroheight/build-page.mjs Button # the zeroheight page (editor XML)
```

1. **Figma frames.** Run `scripts/figma-docs/out/<Name>.js` with the Figma MCP `use_figma` tool on
   the Total Recall Docs file (`scripts/figma-docs/library.json` → `docsFileKey`). It updates the
   frames on the `<Name>` page in place (found by name), so zeroheight's links survive. The frames
   are instances of the published Total Recall library: publish the library after `ds-sync-figma`
   first, and add new component or icon keys to `library.json`.
   Frames are 848 px wide (zeroheight's content column), do/don't frames 424 px; the page shows
   them at full width (`preview-percent="11"`).
   After the frames change, sync the Total Recall Docs library in zeroheight, so it picks up the new
   versions: pages always show a design's latest synced version.
2. **Design ids.** zeroheight lists the Docs file's frames (Zeroheight MCP `get-designs`, library
   `4UiSw2aCPvoKNVofcXczzX`). Write `scripts/zeroheight/out/<Name>.designs.json`: frame name →
   `{ "version_id", "item_id" }`. Without it the page is built without images.
3. **Page.** `build-page.mjs` writes `scripts/zeroheight/out/<Name>.xml`; the Zeroheight MCP
   `create-page` / `edit-page` tools publish it.
