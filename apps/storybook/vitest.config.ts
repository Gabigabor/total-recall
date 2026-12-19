import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';

const dirname = path.dirname(fileURLToPath(import.meta.url));

// Every story is a test: it must render without an error, its play function must pass, and
// addon-a11y checks it (parameters.a11y.test is 'error' in preview.tsx, so a violation fails).
// The stories and the preview come from .storybook/main.ts and preview.tsx, so there is no
// separate list to keep in step. Runs headless in Chromium (Vitest browser mode, Playwright).
export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        plugins: [storybookTest({ configDir: path.join(dirname, '.storybook'), storybookScript: 'pnpm dev --no-open' })],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
