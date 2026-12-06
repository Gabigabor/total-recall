# Proposal: breakpoints, layout grid and responsive rules

Status: **decided; steps 1–4 done** (December 2026). Decisions: Tailwind's breakpoint names and
values (A, B); 4 / 8 / 12 columns (D); projects can't override the grid or the breakpoints for now
(F). For C, media and container queries are written with the token values in rem and
`pnpm check` verifies them (no PostCSS step, no new dependency); custom media can come later.
For E, component CSS may not use media queries (checked); container queries are added to a
component when it needs to change layout. Built: breakpoint, container and grid tokens (Sizes),
the Layout collection, Container, Grid and Stack, the Foundation / Layout pages (the Overview and
the three components, all in Foundation) and the viewport presets. Open: step 5 (Figma layout grids).

## Why

Ingrid has tokens for colour, size, spacing and type, but nothing for page layout: no breakpoints,
no layout grid, no rule for how a component or a page adapts to the screen. React Aria Components
doesn't provide any either: it covers behaviour and accessibility, not layout. (Its "grid" means
the ARIA grid pattern of GridList and Table, keyboard navigation between cells, not a layout
grid.) Adobe's styled library on top of it, React Spectrum, has its own Flex and Grid components
with responsive props, built on Spectrum's tokens; we don't use it.

So Ingrid needs its own layout foundation, built like the rest: tokens in the JSON, generated CSS,
a Storybook page, rules the validators check, and Figma generated from it.

## Options

| Option | What it means | Fit with Ingrid |
| --- | --- | --- |
| **A. Tailwind as a dependency** | Projects style layouts with Tailwind utility classes (`grid-cols-12 md:grid-cols-8`) | Poor: a second styling system next to the tokens; utility classes aren't checked against contracts; theming would have to be kept in step in two places |
| **B. Tailwind as the model** (recommended) | Adopt Tailwind v4's breakpoint values and its conventions (mobile-first, rem, container queries, t-shirt names) as Ingrid tokens and CSS | Good: proven, familiar values and names; everything stays tokens; Ingrid's primitives already come from Tailwind (the colour palettes and font weights) |
| **C. A design-system grid model** (Material 3 window size classes, Spectrum's 12-column grid) | Named size classes (compact, medium, expanded…) with columns, gutters and margins per class | Good for the grid itself; combined with B below |

The recommendation is **B for breakpoints and container sizes, plus a C-style column grid**
defined per breakpoint.

## What Tailwind does (the model)

Tailwind v4's responsive system, as documented at tailwindcss.com/docs/responsive-design:

- **Mobile-first.** Unprefixed styles apply at every size; a breakpoint prefix applies from that
  width up (`@media (width >= 48rem)`). Styles for small screens are written first and overridden
  for larger ones.
- **Five default breakpoints, in rem:** `sm` 40rem (640px), `md` 48rem (768px), `lg` 64rem
  (1024px), `xl` 80rem (1280px), `2xl` 96rem (1536px).
- **Theme variables.** Breakpoints are `--breakpoint-*` variables in `@theme`; they can be
  changed, removed or added (`--breakpoint-3xl: 120rem`), and rem is used so they sort correctly.
- **Max and range variants.** `max-md` (`width < 48rem`) and ranges such as `md:max-xl`.
- **Container queries.** An element marked `@container` lets its children respond to its width
  instead of the viewport's (`@md:flex-row`), with named containers and container sizes from
  `@3xs` (16rem) to `@7xl` (80rem).
- **Grid utilities.** `grid-cols-{n}`, `col-span-{n}`, gaps from the spacing scale.

## Proposal

### 1. Breakpoint tokens

New primitives (sizes are px × 25, as the size scale already does), and a semantic group in
Sizes:

| Token (Sizes) | Value | Primitive | CSS |
| --- | --- | --- | --- |
| `breakpoint/sm` | 40rem (640px) | `size/16000` | `--ingrid-breakpoint-sm` |
| `breakpoint/md` | 48rem (768px) | `size/19200` | `--ingrid-breakpoint-md` |
| `breakpoint/lg` | 64rem (1024px) | `size/25600` | `--ingrid-breakpoint-lg` |
| `breakpoint/xl` | 80rem (1280px) | `size/32000` | `--ingrid-breakpoint-xl` |
| `breakpoint/2xl` | 96rem (1536px) | `size/38400` | `--ingrid-breakpoint-2xl` |

Scopes: none (Figma can't bind a breakpoint to a layer property); they exist for code and for
the Figma layout grids (section 4).

**Using them in CSS.** A CSS variable can't be used in a media query (`@media (width >=
var(--x))` doesn't work), so the token build also writes `breakpoints.css` with custom media
queries, and the Vite config adds `postcss-custom-media` so they compile to plain media queries:

```css
@custom-media --ingrid-md (width >= 48rem);
@custom-media --ingrid-max-md (width < 48rem);

.layout { grid-template-columns: 1fr; }
@media (--ingrid-md) { .layout { grid-template-columns: repeat(8, 1fr); } }
```

The build also exports the values to JavaScript (`breakpoints.md === '48rem'`) for code that needs
them (e.g. `useMediaQuery`).

### 2. Container sizes and container queries

Components should adapt to the space they're given, not to the screen: a Card in a narrow sidebar
and the same Card in the main column should each lay out for their own width. So:

- **Components use container queries, never media queries.** A component that changes layout
  (Card, Table, Side Sheet content, Alert with an action) marks its root `container-type:
  inline-size` and uses `@container (width >= …)`.
- **Container size tokens** follow Tailwind's names and values: `container/3xs` 16rem … `container/7xl`
  80rem (13 tokens, a semantic group in Sizes), with custom media-style aliases for
  `@container` written by the same build step.
- **Pages and layouts use media queries** with the breakpoint tokens (section 1).

### 3. The layout grid

A column grid per breakpoint, for laying out pages, in a new **Layout** semantic group:

| Breakpoint | Columns | Gutter | Margin | Max content width |
| --- | --- | --- | --- | --- |
| below `sm` | 4 | 16px (`spacing/md`) | 16px | — |
| `sm` | 8 | 16px | 24px (`spacing/lg`) | — |
| `md` | 8 | 24px | 32px (`spacing/xl`) | — |
| `lg` | 12 | 24px | 32px | — |
| `xl` and up | 12 | 24px | 48px (`spacing/4xl`) | 80rem (1280px) |

Gutters and margins alias the existing spacing tokens; column counts are number tokens. The values
above are a starting point (a mix of Material 3's 4 / 8 / 12 columns and Tailwind's breakpoints);
see decision D.

**Figma.** A Layout collection with one mode per breakpoint (Base, sm, md, lg, xl) holds columns,
gutter and margin, and Figma layout grids bind to those variables, so a frame switched to the `md`
mode shows the `md` grid. (The Professional plan allows a limited number of modes per collection;
five fits.)

### 4. Layout components (a new Layout group)

Thin components that only use the layout tokens, so pages don't hand-write grid CSS:

- **Grid**: the layout grid of section 3 (`<Grid>` with `<GridItem span={{ base: 4, md: 4, lg: 6 }}>`),
  responsive spans per breakpoint.
- **Stack**: vertical or horizontal spacing with a gap from the spacing tokens, optionally
  switching direction at a breakpoint or container size.
- **Container**: the page's max content width and side margins.

They get contracts and stories like every component; their tokens live in a Layout category
collection (`--ingrid-layout-…`).

### 5. Storybook

- **Foundation / Layout** page: the breakpoints and container sizes (read from the token JSON, like
  the Tokens pages), the grid per breakpoint drawn as an overlay, and the rules below.
- The **viewport toolbar** gets presets at the breakpoint widths, so every story can be checked at
  `sm`, `md`, `lg` and `xl`.
- Components that use container queries get a story that shows them in a narrow and a wide
  container.

### 6. Rules (checked by the validators)

- Mobile-first: write the small-screen styles first, then `min-width` overrides.
- Component CSS uses container queries only; media queries belong to layouts and pages.
- No raw breakpoint or container widths: only the `--ingrid-…` custom media and container names.
  `check-css-tokens` flags a media or container query with a raw length.
- Sizes are rem, as everywhere in Ingrid.

## Steps

1. Breakpoint and container tokens (primitives, Sizes groups), the custom media build output, the
   PostCSS step, the JS export.
2. The Foundation / Layout Storybook page and the viewport presets.
3. The Layout group in the JSON (columns, gutter, margin per breakpoint) and the Grid, Stack and
   Container components.
4. Container queries in the components that need them, and the validator rules.
5. Figma: the Layout collection with breakpoint modes and the bound layout grids.

## Open decisions

- **A. Values**: take Tailwind's breakpoints as they are (proposed), or Material 3's window classes
  (600 / 840 / 1200 / 1600px)?
- **B. Names**: Tailwind's `sm … 2xl` (proposed, familiar in code), or descriptive names
  (`compact`, `medium`, `expanded`, `large`)?
- **C. Media queries in CSS**: custom media with a PostCSS step (proposed), or writing the rem
  values directly in media queries with the validator checking that they match a token?
- **D. Grid**: 4 / 8 / 12 columns by breakpoint (proposed), or 12 everywhere?
- **E. Container queries**: required for every component that changes layout (proposed), or only
  where needed?
- **F. Multi-project themes** (see `multi-project-theming.md`): may a project override breakpoints
  and the grid? Proposed: yes for the grid (columns, gutters, margins), no for breakpoints, so
  components behave the same everywhere.
