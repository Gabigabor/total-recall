import type { ReactNode } from 'react';

/** Story-only: a visible box for layout demos (semantic tokens are fine in stories). */
export function DemoBox({ children, tall }: { children?: ReactNode; tall?: boolean }) {
  return (
    <div
      style={{
        boxSizing: 'border-box',
        minHeight: tall ? 96 : 48,
        padding: 8,
        borderRadius: 4,
        background: 'color-mix(in srgb, var(--ingrid-color-primary-default) 18%, transparent)',
        border: '1px dashed var(--ingrid-color-primary-default)',
        color: 'var(--ingrid-color-surface-on-surface-default)',
        font: '600 12px/16px var(--ingrid-font-family-sans, sans-serif)',
      }}
    >
      {children}
    </div>
  );
}
