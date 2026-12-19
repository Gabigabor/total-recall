---
name: ds-sync-zeroheight
description: Use when the zeroheight documentation should be brought up to date with the code ("sync the docs", "update zeroheight", "document <Component> in zeroheight"), after a merge to main. Rebuilds the Total Recall Docs Figma frames that changed, builds each component page from its docs.md, contract and stories, and updates the zeroheight pages in place.
---

# Sync the zeroheight documentation from code

zeroheight shows what the code says, nothing more. Every page is generated from the repository
(`<Name>.docs.md`, `<Name>.contract.json`, `<Name>.stories.tsx`, the token files) and from the
Total Recall Docs Figma frames, which are generated from the contract too. Follow the Principles in
`docs/component-docs.md`; the steps below are how.

**Run on request only**, after the change is merged. Nothing here runs on a schedule.

> **Until 2027-01-01: manual mode.** Don't call the Zeroheight MCP. New pages are built by hand in
> zeroheight from a generated Markdown: follow **Manual mode** below instead of steps 4–6. From
> 2027-01-01 the steps below apply again, unchanged; then delete `scripts/zeroheight/build-md.mjs`,
> the `zeroheight:md` script and the Manual mode section (a pull request).

| What | Where |
| --- | --- |
| Styleguide | https://total-recall.zeroheight.com (`scripts/zeroheight/config.json`: `styleguideId`) |
| Component pages | `config.json` → `pages` (component name → zeroheight page id), each in its Storybook group: `componentGroups` (group name → category id), under COMPONENTS (`componentsCategoryId`) |
| Docs Figma file | Total Recall Docs, `4UiSw2aCPvoKNVofcXczzX` (`scripts/figma-docs/library.json` → `docsFileKey`) |
| Page builder | `node scripts/zeroheight/build-page.mjs <Name>` → `scripts/zeroheight/out/<Name>.xml` |
| Site pages | `docs/zeroheight/<slug>.md` (Introduction…), `config.json` → `sitePages`; built by `node scripts/zeroheight/build-site-page.mjs <slug>` |
| Frame builder | `node scripts/figma-docs/build.mjs <Name>` → `scripts/figma-docs/out/<Name>.js` |

Tools: the Zeroheight MCP (`get-page`, `edit-page`, `create-page`, `get-designs`), the Figma MCP
(`create_session`, `use_figma`, `get_screenshot`; load `figma:figma-use` and
`figma:figma-generate-design` first and pass them as `skillNames`).

## 1. Start from main

```sh
git checkout main
git pull
pnpm check
```

`build-page.mjs` refuses any other branch, and uncommitted changes (`--preview` builds from a branch
for a look; never publish that output). If `pnpm check` fails, stop: the docs.md and the contract
disagree, and that is fixed in the repo first.

## 2. Decide what to sync

- **Named components**: what the user asked for.
- **"Everything"**: every component with a `<Name>.docs.md`, and every site page in
  `config.json` → `sitePages`. A component without a docs.md has no page: say which ones, don't
  write a docs.md unasked (writing one is its own task, reviewed by design).
- **Site pages** (step 5b) have no commit marker: build them and compare with the live page.

For each component with a page, read it (`get-page`, `format: "editor"`) and find the commit it was
built from: the Code tab's callout says `at commit <sha> on main`. Then:

```sh
git diff --stat <sha>..HEAD -- packages/react/src/<dir>/ scripts/zeroheight/ scripts/figma-docs/ packages/tokens/zeroheight/
```

- Nothing changed: the page is current. Say so and skip it.
- Only `<Name>.docs.md`, the stories or `scripts/zeroheight/` changed: the page, not the frames.
- The contract's props, values, anatomy, icon slots, states or rule examples changed, or
  `scripts/figma-docs/`, `library.json` or the Figma library itself did: the frames as well.
- `packages/tokens/zeroheight/` changed: the user re-imports the token set (step 6).

A page with no commit in its callout predates this skill: treat it as changed.

## 3. Frames (only when they changed)

```sh
node scripts/figma-docs/build.mjs <Name>
node scripts/figma-docs/build.mjs <Name> --only Anatomy,States   # after a fix: only the frames that changed
```

1. `create_session` on the Docs file, then pass the whole of `scripts/figma-docs/out/<Name>.js` as the
   `code` of one `use_figma` call. It updates the frames on the `<Name>` page in place, by name, so
   their node ids (and zeroheight's links) stay.
2. One `get_screenshot` of the page (the id the script returns). Look for: icons in the label colour
   (not the icon's own default), inverse tiles on the dark surface, nothing clipped, every tile the
   same width.
3. A new component or icon key it needs goes in `library.json` (from `search_design_system`, scoped
   to the Total Recall library); the library must be published after `ds-sync-figma`.
4. **Ask the user to sync the Total Recall Docs library in zeroheight** and wait: zeroheight takes
   new frame versions only then, and this server can't trigger it. Existing pages pick up the new
   versions by themselves; new frames need step 4.

## 4. Design ids

`get-designs` with `libraryUid: "4UiSw2aCPvoKNVofcXczzX"` and `search: "<Name>"`. Write
`scripts/zeroheight/out/<Name>.designs.json` (git-ignored) from the top-level frames
(`<Name> / Anatomy`, `/ appearance`…, `/ Do 1`…):

```json
{ "<Name> / Anatomy": { "node_id": "11:796", "version_id": 1000243776, "item_id": 653996052 } }
```

Never invent an id. A frame zeroheight doesn't list yet means the library sync hasn't happened.

## 5. Page

```sh
node scripts/zeroheight/build-page.mjs <Name>
```

It lists frames without ids: fix those first (no page goes out with a missing image).

**New page** (no entry in `config.json` → `pages`): `create-page` in the component's group, named
after the Storybook title's last part (`Icon Button`), with the whole XML. Add the returned page id
to `config.json` → `pages`.

The group is the Storybook title's first part (`Buttons/Icon Button` → `Buttons`), and its category id is in
`config.json` → `componentGroups`. A group that isn't there yet: check `get-structure` first, then create it with
`update-structure` (same name, `parent_category_id`: `componentsCategoryId`, `order` after the last group) and add the
returned id. Create a group only with its first page, never empty. zeroheight nests categories one level deep,
so a group can't have groups of its own.

**Existing page**: update it in place, never by replacing the whole content, so block ids,
comments and links survive. Read it (`get-page`, `format: "editor"`), compare it with the new XML
section by section, and send `edit-page` one small find/replace per changed block, all in one
call, with the `version_id` you just read:

- changed text → replace that block's text, keeping its `block-id`;
- a new section → insert it after the block it follows;
- a removed section → delete its blocks;
- the Code tab callout → the new commit, always.

Keep what an editor set in zeroheight that the generator doesn't write: table `colwidth`s, a
`preview-height` someone resized. If a tweak should hold for every page, move it into the generator
(a repo change, see step 7). On a version conflict, read the page again and redo the edits.

The Tokens tab stays hidden (`TOKENS_TAB` in `build-page.mjs`, principle 12).

## 5b. Site pages

Pages that aren't about one component (Introduction…) are written in `docs/zeroheight/<slug>.md`:
a small Markdown (the first paragraph is the page introduction; headings, paragraphs, bullets,
bold, links, images from the repo). Their text changes through pull requests like any docs.md.

```sh
node scripts/zeroheight/build-site-page.mjs <slug>
```

- The Icons page shows the library's icon components (`{icons <Group>}`): after an icon is added to
  `icons.json`, run `node scripts/figma/build.mjs --icons` and its `02-styles-icons.js` on the Total Recall
  file, ask for the library to be published and synced in zeroheight, then add `"Icon/<name>"` to
  `out/icons.designs.json` from `get-designs` (`libraryUid: "v6m6whiSZfEy1w948JjJBr"`, `search: "Icon/"`).
  Its do's and don'ts are `Icons / …` Docs frames (`node scripts/figma-docs/icons.mjs`).
- The Layout page's tables (`{layout …}`) are read from the token file at build time; its do's and
  don'ts are `Layout / …` Docs frames (`node scripts/figma-docs/layout.mjs`): rebuild them after a
  layout token change.
- The Tokens page's do's and don'ts are `Tokens / …` Docs frames (`node scripts/figma-docs/tokens.mjs`): rebuild
  them after a change to a colour, size or font they show. Its diagram is
  `docs/zeroheight/images/tokens-levels.svg` (plain ASCII labels: the upload breaks curly apostrophes).
- The Cover page (`cover.md`) is the site's home: its introduction is the description under the title, then the
  tiles, where to start, the components' status and the latest release. The OVERVIEW group has no page of its own.
  The mark behind the title is the cover image, set by hand (`docs/processes.md`, Done by hand). Its own shortcut tiles
  (`<zh-cover-tiles>`) stay empty: they always sit above the content, so the tiles are a `{tiles}` block.
  No tile for a single component: the tiles show groups, and the status table links every component.
- The Release notes page is `docs/zeroheight/release-notes.md`, one `## <date>: <title>` per release,
  newest first; the Cover page shows the newest through `{latest-release}`. zeroheight's own Releases
  aren't on this plan. After a release is added, rebuild and sync both pages.
- An image is uploaded once: `config.json` → `assets` holds its upload path and sha256. When the
  build says an image is missing or changed, `upload-asset` it (`type: "image"`, base64 of the
  file) and write the returned path and the sha256 the build printed into `assets` (a repo change,
  step 7). zeroheight cleans uploaded SVGs (drops comments and some attributes), so to check an
  upload, compare its colours and texts with the file (`get-page-asset`), not its bytes.
- A `{design <frame>}` line is a Total Recall Docs frame, like a component's images. The Colors
  page's swatches are `Colors / …` frames: after a colour change (`packages/tokens/` changed since the
  last sync), run `node scripts/figma-docs/colors.mjs` and `out/Colors.js` with `use_figma` on the Docs
  file (step 3), ask for the Docs library sync, then write `out/colors.designs.json` from
  `get-designs` (`search: "Colors /"`, step 4). The Typography page's example and do's and don'ts are
  `Typography / …` frames, the same way (`node scripts/figma-docs/typography.mjs`, `search: "Typography /"`).
  Its type scale is a `{text-styles <Role>}` line: the Total Recall library's text styles, drawn live.
  After a text style change, run `node scripts/figma/build.mjs --text-styles` and its three scripts on
  the Total Recall file (the third builds the "Text styles" page: zeroheight lists only text styles
  that something in the file uses), ask the user to publish the library and sync it in zeroheight, then add the
  styles to `out/typography.designs.json` from `get-designs` (`libraryUid: "v6m6whiSZfEy1w948JjJBr"`,
  `kind: "text_style"`), keyed by style name (`"Headline/Large"`).
- Read the live page (`get-page`, editor), compare it block by block with `out/<slug>.xml` and
  `edit-page` only what differs, keeping block ids. Nothing differs: say it's current.
- A new site page: `create-page` in the category the user names, then add its id to
  `config.json` → `sitePages` (step 7).

## 6. Check

- `get-page` (viewer format): every image is there (a `design` per frame), the do's and don'ts have
  their images, no `{"unit"=>…}` sizes, the callout shows today's commit.
- Tell the user what still needs them, if anything:
  - **Sync the Total Recall Docs library** in zeroheight, when frames changed (step 3).
  - **Re-import the token set** in zeroheight, when `packages/tokens/zeroheight/` changed.

## 7. Hand off

Report per component: synced, skipped as current (with its commit), or not documented yet; the
frames rebuilt; the page link; the manual steps left.

Changes to the repo (a new `pages` entry, a new `library.json` key, a generator fix) go through the
usual flow: commit on a branch, `pnpm check`, then ask whether to open a pull request (in the
user's language). The zeroheight and Figma changes themselves are not committed anywhere.

## Manual mode (until 2027-01-01)

The same page, built by a person with zeroheight's **Build with AI**, because the Zeroheight MCP isn't
used until then. The content is exactly build-page.mjs's: `build-md.mjs` runs it and turns its XML into
Markdown. Steps 1–3 (main, what changed, the frames) are as above; the Figma MCP is still used.

1. **Frame ids.** The Docs frames' run (`scripts/figma-docs/out/<Name>.js` with `use_figma`) returns
   `{ "page": …, "frames": { "<Name> / Anatomy": "90:222", … } }`: write it to
   `scripts/zeroheight/out/<Name>.frames.json` (git-ignored). For frames built earlier, read the ids
   with `get_metadata` on the `<Name>` page of the Docs file (the top-level frames). Never invent an id.
2. **Markdown.** `node scripts/zeroheight/build-md.mjs <Name>` (from `main`; `--preview` from a branch,
   for a trial only) → `scripts/zeroheight/out/<Name>.zeroheight.md`. Send it to the user as a file.
3. **The user builds the page** (Done by hand, `docs/processes.md`):
   - sync the Total Recall Docs library in zeroheight, when frames changed;
   - on an empty page in the component's group, named after the Storybook title's last part:
     **Build a page with AI**, the whole Markdown as the page objective;
   - fill by hand what Build with AI leaves empty (tested on Toggle Button, 2026-12-19):
     - `PAGE INTRO`: the text under the page title;
     - `STORYBOOK:` lines: the Storybook block, the story named on the line (preview only for the
       Example; code and controls for the Playground);
     - `DESIGN:` lines: the Design block, the Total Recall Docs frame named on the line;
     - the Rules block's images: the `<Name> / Do n` / `Don’t n` frames named in the list;
     - `TOKENS` lines: the Tokens block, the token paths listed on the line (Light);
     - `TABLE SETTINGS:` lines: each table's settings (full width, header row, borders);
     - hide the Tokens tab (principle 12).
   - The Code tab's callout names the commit, as in the MCP flow, so the next sync can diff from it.
4. **Existing pages** aren't rebuilt this way: Build with AI only adds content. List what changed
   (step 2's diff, section by section, from the new Markdown) for the user to edit by hand, or leave
   the update until the MCP is used again.
5. Add a new page's id to `config.json` → `pages` when the user gives the page link (the id is in it),
   through a pull request.

## Don't

- Publish from a branch, from uncommitted work, or for something not merged.
- Write or change plain-language text while syncing: it comes from `<Name>.docs.md`, through a pull
  request.
- Edit a zeroheight page by hand to fix content: fix the source and sync again.
- Read anything back from Figma or zeroheight as a source.
