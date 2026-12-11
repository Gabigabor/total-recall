import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  // Stories live next to what they show: components in packages/react, token pages in
  // packages/tokens, icon pages in packages/icons. Storybook's own pages (About) are MDX here, including the
  // Foundation/Tokens › Taxonomy Docs page (attached to the Tokens stories with <Meta of>).
  stories: ['../src/**/*.mdx', '../../../packages/*/src/**/*.stories.@(ts|tsx)'],
  // The Total Recall logo (sidebar) and favicon.
  staticDirs: ['../public'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/react-vite', options: {} },
  // GitHub Pages serves the site from /<repository name>/ (now /total-recall/); CI sets STORYBOOK_BASE.
  viteFinal: async (cfg, { configType }) =>
    configType === 'PRODUCTION' && process.env.STORYBOOK_BASE ? { ...cfg, base: process.env.STORYBOOK_BASE } : cfg,
};

export default config;
