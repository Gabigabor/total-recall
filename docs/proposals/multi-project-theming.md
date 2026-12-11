# Proposal: Total Recall as a shared core for several projects

Status: **proposed** (December 2026). Nothing is built yet; this records the plan so later work
can refer to it. Open decisions are listed at the end.

## Goal

Several products use Total Recall. Each lives in its own GitHub repository and may look different,
by changing token values only. When Total Recall changes (a new component, a fix, a new token), every
project can take the change; the values a project has set for itself stay as they are. The rules
(token taxonomy, contracts, Storybook conventions) are inherited from Total Recall; a project may add
its own, narrower rules, including per component, but never break Total Recall's.

## Terms

- **Core**: this repository (`total-recall`): tokens, icons, contracts, React components, Storybook,
  validators, conventions and skills.
- **Project**: a product repository that depends on the core.
- **Theme**: a project's token overrides.
- **Project contract**: a project's additions to a core component contract.

## 1. The core as versioned packages

The core publishes its workspace packages as versioned npm packages (GitHub Packages, scoped
`@total-recall/…`):

| Package | What a project gets |
| --- | --- |
| `@total-recall/tokens` | The token JSON, the built CSS (`tokens.css`, text styles), the token build and merge script |
| `@total-recall/icons` | The icon set and `<Icon>` |
| `@total-recall/contracts` | The contract schema, the contracts of every component and the validators |
| `@total-recall/react` | The components and their CSS Modules |
| `@total-recall/devkit` (new) | The `total-recall` CLI (`total-recall check`, `total-recall theme …`), the Storybook preset, the conventions and the Claude skills |

Releases follow semantic versioning, decided by what a change does to a project:

| Change in the core | Version |
| --- | --- |
| A fix that keeps every name and prop | patch |
| A new component, token, prop value, icon name or rule | minor |
| A renamed or deleted token, icon name, prop or variant (the changes the core already asks about before making) | major, with migration notes in the changelog |
| A changed token value | minor, listed in the changelog, because projects that don't override it will see it |

Releases are cut from `main` with Changesets (one changeset per PR, a release PR that bumps the
versions and writes the changelog). Projects get updates as PRs from Dependabot or Renovate.

## 2. Themes: a project stores only its differences

### The theme file

A project has `theme.tokens.json` in the Total Recall variable format, holding only the tokens whose
values it changes:

```json
{
  "primitives": {
    "color": {
      "brand": {
        "500": { "$value": "#0a6cff" },
        "600": { "$value": "#0058d6" }
      }
    }
  },
  "colors": {
    "primary": {
      "default": { "$value": "{primitives.color.brand.600}" }
    }
  },
  "sizes": {
    "border-radius": {
      "soft": { "$value": "{primitives.size.300}" }
    }
  }
}
```

An override may change `$value` and the Figma `modes` values (both Light and Dark for Colors),
and nothing else: never the name, the code syntax, the scopes or the collection. The description
may get a project note appended.

### Where to override

| Tier | Typical overrides | Advice |
| --- | --- | --- |
| Primitives | The brand ramp (only for a colour no Tailwind palette gives), the font family | One change reaches every role built on it |
| Semantic | Which palette and step primary uses, radii, spacing | The usual way to change the primary colour: point `primary/*` at another Tailwind palette |
| Category | One component family's look | Rare; review it, because it drifts from the core's intent |
| Component | — | Not possible: components have no tokens of their own |

### Building

`total-recall theme build` merges the core token JSON with the theme and writes the project's
`tokens.css` (and the merged JSON for Figma). Because the core's CSS is a chain of aliases
(`--tr-input-primary-filled-background` → `--tr-color-primary-default` →
`--tr-color-violet-600`), a theme that changes a primitive or a semantic alias reaches every component without
touching the components. The build also runs the on-colour rule (`packages/tokens/scripts/on-colours.mjs`): when a
theme's primary colour makes white read better than `neutral/950` (or the other way round), the
theme's `on-<group>` values follow, so labels and icons keep their contrast.

### What happens when the core changes

| Core change | In a project |
| --- | --- |
| New token | Arrives with the core's value |
| New component, prop or fix | Arrives with the package update and uses the project's values |
| Changed value of a token the project overrides | The project's value stays |
| Changed value of a token the project doesn't override | Follows the core (see decision A) |
| Renamed or deleted token (major) | `total-recall check` names every override that no longer matches a token; the changelog says what replaced it |

### Theme validation (`total-recall check`)

- Every override path exists in the core.
- An override keeps the tier rule: a semantic token still aliases a primitive, a category token a
  semantic token; primitives hold raw values.
- Colors overrides give both Light and Dark.
- The contrast check (today rule 6, Inputs pairs at 4.5:1) runs on the merged result, so a brand
  colour that isn't readable fails in the project's CI, not in production.

## 3. Project contracts: they can only narrow

A project may add `<Name>.project.json` next to its usage of a core component (for example in
`contracts/Button.project.json`). The core's validator merges it onto the core contract and checks
that it stays inside it.

### Allowed

- **Rules**: more `do` / `dont` items with live examples, written for the project.
- **Narrower values**: leave out prop values the project doesn't use (e.g. no `inverse` variant,
  only `medium` and `large` sizes). The project's Storybook and Figma library then show only
  these, and a lint rule can flag code that uses the others.
- **Another default** among the remaining values.
- **Notes**: project-specific usage guidance and accessibility notes.

### Not allowed

- New props, values, anatomy parts or token bindings: these need code. They go to the core as a
  proposal, or become a project component (below).
- Rules that contradict the core's (a project `do` that is a core `dont`).

### Shape (draft)

```json
{
  "$schema": "../node_modules/@total-recall/contracts/project-contract.schema.json",
  "extends": "Button",
  "props": {
    "variant": { "values": ["primary", "neutral", "destructive"] },
    "size": { "values": ["medium", "large"], "default": "large" }
  },
  "rules": {
    "do": [{ "text": "Use a large primary button for the single main action of a page.", "example": [{ "size": "large", "children": "Start" }] }],
    "dont": []
  }
}
```

### Project components

A project may build its own components with the same rules and tools: a contract, a CSS Module
that uses only tokens, stories. Their tokens live in a project category collection with its own
prefix (e.g. `--acme-…`), validated like a core collection. When a second project needs one, it
moves to the core.

## 4. Inheriting the rules and the tools

- **Validators**: the core's checks (token taxonomy, contracts, component CSS) move into the
  `total-recall` CLI in `@total-recall/devkit`. The core runs the same CLI, so a project and the core can't
  drift apart.
- **Storybook**: a preset from `@total-recall/devkit` loads the core's stories from `@total-recall/react`,
  the Tokens and Contract tabs and the Docs page layout, with the project's theme and project
  contracts applied. The project's own components and stories are added beside them.
- **Template repository**: a GitHub template for new projects with the Storybook setup, an empty
  `theme.tokens.json`, CI (`total-recall check`, typecheck, Storybook build, Pages deploy), Dependabot
  and a project `CLAUDE.md`.
- **Claude rules**: the project's `CLAUDE.md` points to the core's rules (shipped in
  `@total-recall/devkit`) and holds only project rules. The core's skills (`ds-add-token`,
  `ds-new-component`) ship in the package too, with a project mode: in a project they write
  themes, project contracts and project components, never core files.
- **Conventions**: `docs/storybook-conventions.md` ships in the package; a project adds a short
  conventions file only for what it narrows.

## 5. Figma

Code stays the source of truth. The same Plugin API flow that builds the core library builds one
library per project from the merged tokens (core + theme) and the merged contracts: the same
components and variables, with the project's values and only its allowed variants. (Variable
modes per project in one library are an alternative, but they mix projects in one file and the
plan limits the number of modes.)

## 6. Example: what a project repository holds

```text
acme-app/
  package.json            @total-recall/* dependencies
  theme.tokens.json       the project's token overrides
  contracts/              project contracts (*.project.json)
  src/components/         project components (contract, CSS Module, stories)
  .storybook/             the devkit preset plus project stories
  CLAUDE.md               "follow the Total Recall rules in @total-recall/devkit; project rules below"
  .github/workflows/      total-recall check, typecheck, Storybook build and deploy
```

## 7. Steps

1. **Packages**: make the workspace packages publishable, add Changesets and a release workflow
   to GitHub Packages.
2. **Devkit**: move the validators into the `total-recall` CLI; the core runs it in CI.
3. **Themes**: the merge and `total-recall theme build`, theme validation, contrast on the merged result.
4. **Project contracts**: the schema, the merge, the narrowing checks, Storybook support.
5. **Template and a pilot project**: a small repository with a brand colour, one narrowing
   contract and one project component; then a core release to try the full update path.
6. **Figma per project**: the plugin flow on the merged tokens and contracts.

## Open decisions

- **A. Tokens a project doesn't override**: follow the core (default), or freeze them? Proposed:
  follow the core, plus an `total-recall theme freeze` command that writes every current value into the
  theme, so a project can opt in to freezing and take new tokens only.
- **B. Registry**: GitHub Packages (private, needs a token in each project) or public npm.
- **C. Override depth**: allow category overrides, or only primitives and semantic tokens?
- **D. Project contract location**: one folder (`contracts/`) or next to where the component is
  used.
- **E. Release cadence**: release on every merge to `main`, or batch releases.

Decided elsewhere: projects can't override the breakpoints or the layout grid for now (see
`layout-grid-breakpoints.md`); a theme that touches `sizes.breakpoint`, `sizes.container`,
`sizes.grid` or the Layout collection fails validation.
