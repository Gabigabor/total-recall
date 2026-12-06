import { useState, type ReactNode } from 'react';
import { RouterProvider } from 'react-aria-components';

/**
 * Story-only router for links. Storybook's preview iframe has <base target="_parent">, so a real
 * link would load the iframe's URL in the whole Storybook window. React Aria's RouterProvider
 * turns the links' navigation into a callback instead; `children` gets the href last pressed,
 * so a story can mark that link as current.
 */
export function StoryRouter({ initial, children }: { initial?: string; children: (current: string | undefined) => ReactNode }) {
  const [current, setCurrent] = useState(initial);
  return <RouterProvider navigate={(href) => setCurrent(String(href))}>{children(current)}</RouterProvider>;
}
