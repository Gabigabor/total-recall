---
name: ds-component-cycle
description: Use when an existing component is brought to the Text Field standard end to end ("folytassuk a <Component>-tel", "next component: <Name>"): contract review and questions, one code PR, the Figma component, the Docs images, the zeroheight page and the site pages PR. Runs ds-sync-figma and ds-sync-zeroheight at the right steps. One component per conversation.
---

# One component, start to finish

The cycle every input went through (Text Field #93–#94, Textarea #95–#96, Select #97–#98), and Menu with
Menu Item (#103–#106). Its steps
call the other skills: `ds-sync-figma` for the Figma component, `ds-sync-zeroheight` for the Docs images
and the pages. Follow `CLAUDE.md` and `docs/component-docs.md` throughout.

**One component per conversation.** Every step re-reads the whole conversation, and the Figma scripts
and zeroheight pages stay in it. Start a new conversation for the next component, with this skill.

## 0. Ask about subagents first

**Before anything else** (before reading the component, before the contract questions), ask the user
with `AskUserQuestion` whether you may use subagents in this cycle, for the large `use_figma` and
zeroheight calls (the component script, the Docs frames, a new page), so that their text stays out of
this conversation. Offer two options: "Igen, subagentben (Javasolt)" and "Nem, itt fussanak". Ask once
per conversation; the answer holds for the whole cycle, and a "no" is never overridden. Never start a
subagent before the answer.

If yes, give each subagent the file to send, the skills to load (`figma:figma-use`,
`figma:figma-generate-library`, or `figma:figma-use` alone for the Docs frames) and what to report
(ids, counts, audit, errors, what the screenshot shows), and tell it to stop and report on any error,
never fixing anything by hand in Figma. Relay what it reports; it isn't the user's approval for anything.
If no, run those calls yourself, one at a time.

## 1. Agree the contract

Start from a fresh `main`. Compare the component's contract, code and stories with Text Field's
(`packages/react/src/text-field/`) and list the differences:

- **Align without asking** what Text Field already decided: `toggle` (`showLabel`, `showDescription`)
  and `content` on the building blocks, `valueProps` (`placeholder`, `value`; React Aria's current
  prop names), `figma.textProps` value and placeholder (two text layers, `showValue` / `showPlaceholder`),
  `isInvalid` that requires `errorMessage` in the type (`ErrorMessage` union, as in `TextField.tsx`),
  the `isInvalid` and `a11y.requires` wording (WCAG 1.4.1), story descriptions read from the contract,
  AllVariants with `isRequired`.
- **Ask before** anything else that differs, and before any name that isn't the code's (one name
  everywhere). Ask with `AskUserQuestion`, a recommended option first.
- **Measure in the browser** (the public Storybook, `https://gabigabor.github.io/total-recall/`, a new
  `&v=` on each load against the cache): the field's width with a long helper text, a long error
  message, a long and a short value, inside a 100 px parent, and with a width set from outside.
  The rule (`docs/storybook-conventions.md`, Field width): a natural width that never depends on the
  value, never widened by the text under it (`contain: inline-size`), never wider than its parent
  (`max-width: 100%; min-width: 0`), settable through `className`. Inject a CSS fix into the page to
  prove it before writing it.

## 2. Code PR

Contract, component, CSS, stories and `<Name>.docs.md` (the fixed template, no Figma instructions) on
one branch. `pnpm check`; typecheck runs only in CI (no packages here), so after opening the PR wait
for CI and read its log on a failure. Ask before opening the PR. Add the docs.md to the list in
`CLAUDE.md`. A new contract field or generator behaviour goes in `docs/storybook-conventions.md` first.

## 3. Figma component (after the merge)

`ds-sync-figma`. Check first which variables, styles and icons are missing, and send only those
(`01` is large). A new component gets its own page in its group, in alphabetical order (Inputs:
Checkbox … Radio Group, Select, Switch, Text Field, Textarea). `04-audit` must report 0 problems and
`skipped` must be empty; look at one screenshot. Then ask the user to publish the library.

## 4. Docs images, then the page

After the publish: find the set's key (`search_design_system`, scoped to the Total Recall library), add
it to `scripts/figma-docs/library.json`, build and run the frames, and look at one screenshot of the
page. After a fix, rebuild only the frames that changed: `node scripts/figma-docs/build.mjs <Name>
--only Anatomy,States`. **Ask for the Docs library sync in zeroheight only when every image is final.**
**Until 2027-01-01** the page is built by hand from `build-md.mjs`'s Markdown (`ds-sync-zeroheight`,
Manual mode) instead of `get-designs` and `create-page`; the site pages wait for the MCP or are edited by hand.
Then `get-designs` → `out/<Name>.designs.json`, build the page from `main` and create it in the group
(`config.json` → `componentGroups`). Read the XML before sending it, and send it as text: the filter
refuses a file reference because of the token names. Check the viewer output for every image (the
do's and don'ts images can take a minute to appear).

## 5. Site pages PR (last)

On one branch: the library key, `config.json` → `pages`, the Cover (a row in the status table; tiles
only for groups, never for a component), the Introduction, the Release notes, and the generator fixes
found on the way. After the merge, update the live pages in place (`edit-page`, small finds that keep
the block ids) and check that each page's text matches its build. Look at the stories in the public
Storybook.

## Known pitfalls

- `use_figma` doesn't support `setPluginData`; mark nodes by name.
- Load a component set's fonts before placing its instances (the Docs builder does).
- An `Omit` over a props union drops the union: use a distributive `Omit` in stories.
- `pnpm contracts:format` rewrites other contracts too: restore those before committing.
- A field that is a button (a select: it has a pressed state) shows its focus ring for the keyboard only.
