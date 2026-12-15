import { type CSSProperties, useLayoutEffect } from 'react';

import { readableForeground } from '@booth/shared';

import { brandUiColors } from './brand-ui';

/**
 * Props that re-theme one element and its children to a brand color (e.g. a preview card).
 * `data-brand` makes tokens.css recompute the derived shades (soft, strong, ink, ui) for that element.
 */
export function brandProps(
  brandColor: string,
  brandForeground?: string,
): { 'data-brand': ''; style: CSSProperties } {
  const ui = brandUiColors(brandColor);
  return {
    'data-brand': '',
    style: {
      '--brand': brandColor,
      '--brand-foreground': brandForeground ?? readableForeground(brandColor),
      '--brand-ui-light': ui.light,
      '--brand-ui-dark': ui.dark,
    } as CSSProperties,
  };
}

const ROOT_BRAND_PROPERTIES = [
  '--brand',
  '--brand-foreground',
  '--brand-ui-light',
  '--brand-ui-dark',
];

/**
 * Themes the whole document while a store page is mounted, so portals (sheets, toasts) get the
 * store's colors too. Layout effect: applied before paint, so the default color never flashes.
 */
export function useStoreTheme(brandColor: string | undefined, brandForeground?: string): void {
  useLayoutEffect(() => {
    if (!brandColor) return;
    const root = document.documentElement;
    const ui = brandUiColors(brandColor);
    root.style.setProperty('--brand', brandColor);
    root.style.setProperty('--brand-foreground', brandForeground ?? readableForeground(brandColor));
    root.style.setProperty('--brand-ui-light', ui.light);
    root.style.setProperty('--brand-ui-dark', ui.dark);
    root.setAttribute('data-brand', '');
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.setAttribute('content', brandColor);
    }
    return () => {
      for (const property of ROOT_BRAND_PROPERTIES) root.style.removeProperty(property);
      root.removeAttribute('data-brand');
    };
  }, [brandColor, brandForeground]);
}
