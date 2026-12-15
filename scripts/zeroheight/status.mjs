// What each contract status means, in plain words (docs/storybook-conventions.md, "Status"). Shared by
// the component pages (build-page.mjs, the status line) and the site pages (build-site-page.mjs,
// {component-status}), so they say the same thing.
export const STATUS = {
  alpha: 'Alpha. Being built: don’t use it in products yet.',
  beta: 'Beta. Ready to use, but its options can still change.',
  stable: 'Stable. Ready to use. Its options change only after a deprecation period.',
  deprecated: 'Deprecated. Don’t use it in new work.',
};
