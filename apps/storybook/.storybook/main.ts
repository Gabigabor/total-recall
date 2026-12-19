import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  // Stories live next to what they show: components in packages/react, token pages in
  // packages/tokens, icon pages in packages/icons. Storybook's own pages (About) are MDX here, including the
  // Foundation/Tokens › Taxonomy Docs page (attached to the Tokens stories with <Meta of>).
  stories: ['../src/**/*.mdx', '../../../packages/*/src/**/*.stories.@(ts|tsx)'],
  // The Total Recall logo (sidebar) and favicon.
  staticDirs: ['../public'],
  // addon-vitest runs every story as a test (render, play function, a11y): `pnpm test-storybook`,
  // or the testing widget at the bottom of the sidebar.
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  framework: { name: '@storybook/react-vite', options: {} },
  // GitHub Pages serves the site from /<repository name>/ (now /total-recall/); CI sets STORYBOOK_BASE.
  viteFinal: async (cfg, { configType }) =>
    configType === 'PRODUCTION' && process.env.STORYBOOK_BASE ? { ...cfg, base: process.env.STORYBOOK_BASE } : cfg,
};

export default config;
