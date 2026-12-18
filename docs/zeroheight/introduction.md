# Introduction

Total Recall is my own design system, and an experiment: how far can one person get, working with AI, in building a design system that is AI-ready from the start?

## Why I’m building it

Design systems usually take a team. I wanted to find out what one person can build with an AI partner, and what a design system needs so that AI can use it as reliably as people do. Total Recall is where I try that out.

## What AI-ready means here

- **Everything is written down.** Every colour, size and spacing is a named token, and every component has a contract: one file that lists its options, states, parts and rules, readable by people and AI alike.
- **One source.** The code is the original. The Figma library, the pictures on these pages and the pages themselves are generated from it, so they always match.
- **Checks catch mistakes.** Colour contrast, naming, and whether each component and page matches its contract are checked on every change.
- **Repeatable steps.** Adding a token, building a component and updating Figma or this site are written as step-by-step instructions that AI follows the same way every time.
- **As little manual work as possible.** Keeping Figma, the documentation and the checks up to date is generated or automated. What stays with me is deciding, reviewing and a few clicks in Figma and zeroheight.

## Who this site is for

Designers, product owners and stakeholders: what each component is for, when to use which option, and how to write for it. Developers find the code on each component’s Code tab and in [Storybook](https://gabigabor.github.io/total-recall/).

## What’s here today

- **Components:** [Button](https://total-recall.zeroheight.com/styleguide/s/121484/p/50619a), [Icon Button](https://total-recall.zeroheight.com/styleguide/s/121484/p/802298), [Autocomplete](https://total-recall.zeroheight.com/styleguide/s/121484/p/375732), [Checkbox](https://total-recall.zeroheight.com/styleguide/s/121484/p/2078c9), [Checkbox Group](https://total-recall.zeroheight.com/styleguide/s/121484/p/406bd7), [Menu Item](https://total-recall.zeroheight.com/styleguide/s/121484/p/267fef), [Radio](https://total-recall.zeroheight.com/styleguide/s/121484/p/753c94), [Radio Group](https://total-recall.zeroheight.com/styleguide/s/121484/p/33d7a3), [Select](https://total-recall.zeroheight.com/styleguide/s/121484/p/483615), [Switch](https://total-recall.zeroheight.com/styleguide/s/121484/p/233ecd), [Text Field](https://total-recall.zeroheight.com/styleguide/s/121484/p/24ed79), [Textarea](https://total-recall.zeroheight.com/styleguide/s/121484/p/08c6ec), [Menu](https://total-recall.zeroheight.com/styleguide/s/121484/p/8576f2), [Card](https://total-recall.zeroheight.com/styleguide/s/121484/p/135944) and [Modal](https://total-recall.zeroheight.com/styleguide/s/121484/p/27c4de). More follow as their documentation is written and reviewed.
- Each page shows the component’s status. **Beta** means ready to use, while its options can still change.
- [Storybook](https://gabigabor.github.io/total-recall/) shows every component live, in light and dark mode.

## How it’s made

- **Code:** React components built on React Aria, for accessibility, in a GitHub repository.
- **Storybook:** the live components, published automatically after every change.
- **Figma:** the component library and the pictures on this site, generated from the code.
- **zeroheight:** this site.
- **FigJam:** the process diagrams.
- **Claude, by Anthropic:** my AI partner. It writes and checks the code, builds the Figma library from it and keeps these pages up to date.

## Good to know

Total Recall is a proof of concept and changes often. Something look wrong? The fix starts in the code: [github.com/Gabigabor/total-recall](https://github.com/Gabigabor/total-recall).
