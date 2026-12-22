import { describe, expect, it } from 'vitest';

import { contrastRatio } from '@booth/shared';

import { brandUiColors, contrastSafeAccent } from './brand-ui';

const LIGHT_SURFACE = '#f6f7f9';
const DARK_SURFACE = '#131520';

describe('brandUiColors', () => {
  it.each(['#FFD400', '#111111', '#4F46E5', '#FFFFFF', '#000000', '#22C55E'])(
    'keeps %s at 3:1 or more on both themes',
    (brand) => {
      const { light, dark } = brandUiColors(brand);
      expect(contrastRatio(light, LIGHT_SURFACE)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(dark, DARK_SURFACE)).toBeGreaterThanOrEqual(3);
    },
  );

  it('leaves a brand that already contrasts unchanged', () => {
    expect(brandUiColors('#4f46e5').light).toBe('#4f46e5');
  });

  it('darkens a yellow brand on light surfaces and lightens a near-black one on dark', () => {
    expect(contrastSafeAccent('#ffd400', LIGHT_SURFACE)).not.toBe('#ffd400');
    expect(contrastSafeAccent('#111111', DARK_SURFACE)).not.toBe('#111111');
  });
});
