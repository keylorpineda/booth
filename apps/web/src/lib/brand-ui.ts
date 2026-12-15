import { contrastRatio, relativeLuminance } from '@booth/shared';

/**
 * Hardest surface for a brand-colored indicator in each theme, as sRGB hex: the darkest light
 * surface (--surface-sunken) and the lightest dark surface (--surface-raised) in tokens.css.
 */
const LIGHT_THEME_SURFACE = '#f6f7f9';
const DARK_THEME_SURFACE = '#131520';

/** WCAG 1.4.11: focus rings and state indicators need 3:1 against what surrounds them. */
const MIN_UI_CONTRAST = 3;
const MIX_STEPS = 20;
const HALF_LUMINANCE = 0.5;

function toHex(channels: number[]): string {
  return `#${channels.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')}`;
}

function channels(hex: string): number[] {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff];
}

/** `amount` (0 to 1) of `toward` mixed into `hex`, in sRGB. */
function mix(hex: string, toward: string, amount: number): string {
  const target = channels(toward);
  return toHex(channels(hex).map((c, i) => c + ((target[i] ?? c) - c) * amount));
}

/**
 * The brand color, darkened (light surface) or lightened (dark surface) just enough to reach 3:1
 * against `surface`. Brand colors that already contrast are returned unchanged.
 */
export function contrastSafeAccent(brandColor: string, surface: string): string {
  const toward = relativeLuminance(surface) > HALF_LUMINANCE ? '#000000' : '#ffffff';
  for (let step = 0; step <= MIX_STEPS; step += 1) {
    const candidate = mix(brandColor, toward, step / MIX_STEPS);
    if (contrastRatio(candidate, surface) >= MIN_UI_CONTRAST) return candidate;
  }
  return toward;
}

/** Brand color for focus rings and active indicators in each theme (--brand-ui-light/-dark). */
export function brandUiColors(brandColor: string): { light: string; dark: string } {
  return {
    light: contrastSafeAccent(brandColor, LIGHT_THEME_SURFACE),
    dark: contrastSafeAccent(brandColor, DARK_THEME_SURFACE),
  };
}
