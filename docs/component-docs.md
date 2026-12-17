# Component documentation (zeroheight)

Each component's zeroheight page is generated from code. It is written for designers, product
owners and stakeholders first; the Code and Accessibility tabs serve developers.

| Source | What it gives the page |
|---|---|
| `<Name>.docs.md` | Every plain-language word: summary, what it does, parts, when to pick each option, guidance, behaviour, label writing, related components |
| `<Name>.contract.json` | Props and values, states, tokens, do’s and don’ts (with examples), accessibility |
| `<Name>.stories.tsx` | The live Storybook embeds |
| Total Recall Docs (Figma) | The images: anatomy, one frame per property, content variants, states, one per do/don’t |

Nothing on the page is written by hand in zeroheight: change the sources, then regenerate.

## Principles

These decide what goes on a component page and how. Change this list first when one changes.

**Source of truth**

1. **Code is the source.** Every word, value and image comes from the repository: `<Name>.docs.md`,
   the contract, the stories, the token JSON. zeroheight and Figma only show it. Figma is never
   an input: the Docs frames are generated from the contract.
2. **Only what can be used today.** A page describes the component as it is on `main`: generate
   only from `main`, never from a branch, and never describe props, options or behaviour that
   aren't merged yet. No plans, wishes or "coming soon".
3. **Write only what the component really does.** Every sentence must be true of the code:
   behaviour sections describe what the component does, guidance describes how to use what
   exists. `pnpm contracts` checks the names (props, values, icon slots, parts, related
   components, stories) against the contract.
4. **Nothing by hand in zeroheight.** Fix the source and regenerate. This holds for every page:
   pages that aren't about a component (Introduction…) are written in `docs/zeroheight/<slug>.md`
   and built by `scripts/zeroheight/build-site-page.mjs`, their images uploaded once and checked
   by hash, their token tables (`{tokens <path>}`) live from the token set and checked against the
   token file. The Colors page shows swatches instead, frames of the Total Recall Docs file built by
   `scripts/figma-docs/colors.mjs` from the token files (Light and Dark): its readers need the
   colours, not the token names. The Typography page shows no pictures of type: its scale is the
   Total Recall library's text styles, drawn live by zeroheight (`{text-styles <Role>}`, built by
   `scripts/figma/build.mjs --text-styles` from the token file); only its example and do's and
   don'ts are Docs frames (`scripts/figma-docs/typography.mjs`). Fix the source and regenerate. A layout tweak made in
   zeroheight (an embed's height, say) is copied into the generator, so the next run keeps it.
   Table columns get their width from `scripts/zeroheight/table-widths.mjs`: the first column fits
   its longest cell, and a name or value never breaks inside the word.

**Audience and language**

5. **For people who don't write code first.** The Usage and Content tabs are for designers,
   product owners and stakeholders: plain words, no token names, no jargon, and no code beyond the names of
   properties and their values. No instructions for using Figma either (slots, layers, which switch to turn off):
   the page says how the component works, not how to operate a tool. Code and
   Accessibility are for developers.
6. **The same names everywhere.** Properties and values have exactly their code names (`appearance`,
   `isInvalid`; `filled`, `true`), because Figma and Storybook use those too, so people can find them in every tool.
7. **Plain, short English.** Sentence case, active voice, one idea per sentence. Say when to use
   an option, not what it is made of. Do’s and don’ts are one sentence each and say why.
8. **Depth like a mature design system** (the [Base Button page](https://base.uber.com/6d2425e9f/p/756216-button/b/336373)
   is the reference): what it does, anatomy, every option with when to pick it, states, guidance,
   do’s and don’ts with images, behaviour, writing, related components.

**Page structure**

9. **One fixed template for every component** (the tabs and sections below), filled from the
   sources. A section with nothing to say is left out, never filled with filler.
10. **Not on the page:** principles of the component, an "all options" grid, and a gallery of
    example stories on the Code tab. One example story on the Usage tab, one playground on the
    Code tab.
11. **Code people can copy.** The Code tab has a copyable code block generated from the contract:
    the import and the component with its options at their defaults (the aria-label of a
    component that shows no text, a required icon, an optional icon marked as optional), then
    the props table: the contract's props, the props that give a part its text
    (`content`), the ones that take its value (`valueProps`) and its icons.
12. **Tokens are live, or not shown.** Token tables come from the zeroheight token set, never typed
    values; the page shows the Light theme. After a token change is merged, re-import the token set
    in zeroheight. The Tokens tab is hidden from viewers for now (`TOKENS_TAB` in `build-page.mjs`): zeroheight
    draws translucent colours (`#00000040`) as solid swatches, and its import refuses `rgba()`
    (tried in #58, reverted). Show it again when zeroheight shows alpha; the token files stay
    8-digit hex until then.

**Images**

13. **Images come from the Total Recall Docs Figma file**, never from the component library file:
    frames built from instances of the published library, one per anatomy, property, content
    variant, states and do/don’t.
14. **Images are full width and alike.** Frames are 848 px wide (zeroheight's content column),
    do/don’t frames 424 px; every tile in a frame has the same width, every frame uses the
    library's surfaces, and the page shows them at full width.
15. **Update in place.** Frames are updated by name and pages by block, so zeroheight's links and
    the page's block ids stay. After the frames change, sync the Docs library in zeroheight.

**Status and review**

16. **Every page shows the component's status** from the contract (Alpha, Beta, Stable,
    Deprecated: what each means and needs is in `docs/storybook-conventions.md`, "Status"). A
    deprecated page also shows why, what to use instead and when it goes.
17. **A new text is a draft** until design has reviewed it; changes to the plain-language text go
    through a pull request like code.

## `<Name>.docs.md`

Markdown with fixed `##` sections, in this order. `pnpm contracts` checks the file against the
contract: unknown sections, missing or extra props, values, icon slots, anatomy parts, related
components and stories are errors.

```md
# Button

One or two sentences: what it is for. (The page introduction.)

## What it does          required; a bullet list
## Anatomy               optional; - <part>: text, parts from the contract's anatomy
## Properties            required; ### <prop>, a summary line, then - <value>: when to pick it
## Icons                 required with icon slots; - <slot part>: when to use it
## States                - disabled: text (required with a disabled state), - interaction: text
## Guidance              optional; ### free-form sections (paragraphs and bullets)
## Behavior              optional; ### free-form: width, long labels, keyboard…
## Content               optional; ### free-form: how to write labels (its own tab)
## Related               optional; - <ContractName>: when to use it instead
## Stories               optional; - example: <story> (kebab-case export name)
```

Write only what the component really does: behaviour sections describe the code, not wishes.
Inline Markdown allowed: `**bold**`, `` `code` ``, `[link](url)`.

## The page

| Tab | Content |
|---|---|
| Usage | Summary, status, example, anatomy (image + parts), properties (one image + table each), content variants, states, guidance, do’s and don’ts (with images), behaviour, related |
| Content | The `## Content` sections |
| Code | Playground, a copyable code block (import and the component with its options at their defaults), props table |
| Tokens | Hidden for now (see principle 12): live token tables (size, colour per variant, states, disabled, focus) |
| Accessibility | Role, accessible name, keyboard |

## Generating

Generate only from `main`: the page must describe the component as it can be used today, so never
from a branch, and never for props, options or behaviour that aren't merged yet. `build-page.mjs`
refuses another branch or uncommitted changes (`--preview` builds a look from a branch; never publish
it), and writes the commit into the Code tab's callout.

The `ds-sync-zeroheight` skill runs the steps below on request, after a merge: it finds what changed
since each page's commit, rebuilds only the frames that changed and updates the pages in place.
`scripts/zeroheight/config.json` → `pages` maps each component to its zeroheight page. The pages are
grouped under COMPONENTS as in Storybook (Buttons, Inputs…): `componentGroups` holds the groups' ids.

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
