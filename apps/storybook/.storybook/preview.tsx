import type { Preview } from '@storybook/react-vite';
import { Controls, Description, Primary, Stories, Subtitle, Title } from '@storybook/addon-docs/blocks';
import { withTokenInspector } from './token-inspector/decorator';
import { withContract } from './contract/decorator';
import { ContractSection } from './contract/ContractSection';
// The Total Recall typeface (the Typography tokens name Source Sans Pro), in the two weights it uses.
import '@fontsource/source-sans-pro/400.css';
import '@fontsource/source-sans-pro/600.css';
import '@total-recall/tokens/tokens.css';
import '@total-recall/tokens/text-styles.css';

// Controls and the property table follow parameters.controls.include. Without this, Storybook
// lists the props it reads from the component's types first, in their source order
// (e.g. Disabled before Label), whatever order the story's argTypes use.
type ArgTypesEnhancer = NonNullable<Preview['argTypesEnhancers']>[number];
const orderByInclude: ArgTypesEnhancer = ({ argTypes, parameters }) => {
  const include: unknown = parameters.controls?.include;
  if (!Array.isArray(include)) return argTypes;
  const rank = (key: string) => {
    const i = include.indexOf(argTypes[key]?.name ?? key);
    return i === -1 ? include.length : i;
  };
  return Object.fromEntries(Object.keys(argTypes).sort((a, b) => rank(a) - rank(b)).map((k) => [k, argTypes[k]])) as typeof argTypes;
};

const preview: Preview = {
  argTypesEnhancers: [orderByInclude],
  globalTypes: {
    theme: {
      description: 'Colour mode (Colors collection)',
      toolbar: {
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    // Feeds the Tokens tab on stories that set parameters.tokenInspector (inside the theme wrapper).
    withTokenInspector,
    // Feeds the Contract tab on stories whose meta sets parameters.contract.
    withContract,
    (Story, { globals, viewMode }) => {
      // On a story page the whole canvas takes the theme, so Dark mode is dark edge to edge.
      // On Docs pages only the example boxes are painted, so the page text stays readable.
      // <html> always carries the theme, so overlays that open in a portal outside the example
      // (menus, popovers) follow it too, instead of the operating system's colour scheme.
      const root = document.documentElement;
      root.setAttribute('data-theme', globals.theme);
      document.body.style.background = viewMode === 'story' ? 'var(--tr-color-surface-default)' : '';
      return (
        <div
          data-theme={globals.theme}
          style={{ background: 'var(--tr-color-surface-default)', padding: 'var(--tr-spacing-lg)' }}
        >
          <Story />
        </div>
      );
    },
  ],
  parameters: {
    // Sidebar: About first, then Foundation, then the component groups: Buttons (actions), Inputs
    // (form controls and their building blocks), Containers (elements that hold other content), Navigation
    // (moving between views or places), Feedback (status and messages), Data Display (showing
    // data: tags, tables). The layout components (Container, Grid, Stack) live in Foundation /
    // Layout, next to its Overview page.
    options: { storySort: { order: ['About', 'Foundation', ['Tokens', 'Typography', 'Icons', 'Layout', ['Overview', 'Container', 'Grid', 'Stack']], 'Buttons', 'Inputs', 'Containers', 'Navigation', 'Feedback', 'Data Display'] } },
    // Viewport toolbar: one preset per Total Recall breakpoint (Sizes breakpoint/*, Tailwind's values),
    // plus a phone below sm, so every story can be checked at each layout.
    viewport: {
      options: {
        base: { name: 'base · phone (375px)', styles: { width: '375px', height: '812px' }, type: 'mobile' },
        sm: { name: 'sm · 640px', styles: { width: '640px', height: '900px' }, type: 'tablet' },
        md: { name: 'md · 768px', styles: { width: '768px', height: '1024px' }, type: 'tablet' },
        lg: { name: 'lg · 1024px', styles: { width: '1024px', height: '768px' }, type: 'desktop' },
        xl: { name: 'xl · 1280px', styles: { width: '1280px', height: '800px' }, type: 'desktop' },
        '2xl': { name: '2xl · 1536px', styles: { width: '1536px', height: '900px' }, type: 'desktop' },
      },
    },
    // Docs page: the default blocks, plus the component's contract under the property table.
    docs: {
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Primary />
          <Controls />
          <ContractSection />
          <Stories />
        </>
      ),
    },
    // Accessibility violations fail story tests (`pnpm test-storybook`, run by the CI).
    // WCAG 1.4.3 exempts the text of disabled controls from the contrast minimum, but axe can't
    // tell that a label or helper text belongs to one. Every disabled component (and its label
    // and helper text building blocks) carries data-disabled, so the contrast check skips
    // anything with it or inside it; every other a11y rule still runs there.
    a11y: {
      test: 'error',
      config: { rules: [{ id: 'color-contrast', selector: '*:not([data-disabled]):not([data-disabled] *)' }] },
    },
  },
};

export default preview;
