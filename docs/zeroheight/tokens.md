# Tokens

Design tokens are design decisions with a name: a colour, a size, a gap or a text setting, named for what it’s for. Design and code use the same ones, so a decision is made once and shows up everywhere.

## Why Total Recall uses tokens

- **One change reaches everything.** The main button, a checked checkbox and the line under the selected tab all take their violet from one decision. Change it there, and all of them follow.
- **Design and code stay in step.** A token has the same name in Figma, where it is a variable, and in the code. Nobody has to translate “that violet” or measure a gap.
- **Things match without effort.** A medium button and a medium text field are the same height, because both take it from the same token.
- **Light and Dark come built in.** Each colour role holds a value for both themes, so a design changes theme without being redrawn.

## How tokens build on each other

Tokens come in three levels. Each level takes its value from the one before it, so a change at the start travels all the way to the components.

![Three steps from left to right: the value Violet 600, the role Primary, and the main button’s background, all in the same violet](docs/zeroheight/images/tokens-levels.svg){full}

### 1. Values

The raw material: full colour palettes, one scale of sizes, the typeface and its weights. A value is named for what it is, such as Violet 600. It says nothing about where to use it, so values are never used directly in a design.

### 2. Roles

A role gives a value a job: Primary for the main action, Error for something that went wrong, Subtle for secondary text. This is the level where design decisions are made, and where Light and Dark are set. When you design a screen, you pick from the roles.

### 3. Component families

Components that work alike share a set of tokens. Buttons, text fields and checkboxes are one family, cards and dialogs another; navigation, messages, tags and tables, and page layout have their own. This keeps a family consistent, and lets one family change without touching the others.

A few things are the same in every family, so they are set only once: the focus ring, the hover and pressed effects, and how disabled looks.

## An example: changing the main colour

Primary is violet today. Suppose it becomes blue:

- **What changes:** one decision, at the role level. Primary and its shades point to blue values instead of violet ones.
- **What follows:** the main button, checked checkboxes, the selected tab’s line and everything else that uses Primary, in the code and, after an update, in the Figma library.
- **What is checked:** that text on the new colour is still readable. If it isn’t, the check fails until it’s fixed.
- **What stays:** the components themselves. None of them knows it is violet, only that it uses Primary.

## How to read a token’s name

- **The name says the job, not the look.** Only values are named for their look. A role is called Primary, not “violet”: the look can change, and the name stays true.
- **It goes from general to specific.** First the group, then the role, then the detail: error, its subtle version, that version’s border.
- **It never names a single component.** A token belongs to a role or a family, so a new component can use what is already there.
- **Sizes run from small to large,** with the same short names as clothes: sm, md, lg.

## What tokens cover

- **Colour:** backgrounds, text, lines, meanings and interaction states. See [Colors](https://total-recall.zeroheight.com/styleguide/s/121484/p/919449).
- **Type:** the typeface, sizes, weights and line heights, used together as text styles. See [Typography](https://total-recall.zeroheight.com/styleguide/s/121484/p/06a69e).
- **Space and layout:** the gaps between things, the page grid and the screen widths where it changes. See [Layout](https://total-recall.zeroheight.com/styleguide/s/121484/p/6333cf).
- **Size and shape:** the heights of controls, icon sizes, rounded corners and line thickness.
- **Transparency:** how see-through a disabled element or the backdrop behind a dialog is.

## Using tokens in a design

- **With components, there’s nothing to do.** Every component in the Figma library already has its tokens.
- **For your own layouts,** pick a colour by its role, apply a whole text style, and use the gaps from the spacing scale.
- **When nothing fits,** ask. First we look for an existing role that does the job. If there is none, a new token is added to the code, and the Figma library is updated from it. A one-off need doesn’t get a token.
- **Names are a promise.** Designs and products rely on them, so a token is never renamed or removed without a decision.

## What the system checks for you

- **Components use only tokens.** A colour or size typed in by hand fails the check that runs on every change to the code.
- **The levels hold.** A token can only build on the level before it, so no shortcut breaks the chain.
- **Every token is explained.** Each one has a description that says where to use it.
- **Everything else is yours to check:** that the role you pick matches what the thing does.

## Do’s and don’ts

- Do: Pick a token for its job: Error for an error.
- Don’t: Pick a token because its colour looks right: when the role changes, your design changes with it.
- Do: Ask for a new token when no role fits.
- Don’t: Type in a colour or size of your own: it won’t follow when the system changes or the theme switches.
