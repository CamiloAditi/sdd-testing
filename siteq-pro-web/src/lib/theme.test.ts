import { describe, it, expect } from 'vitest';
import { theme } from './theme';

describe('Theme Tokens', () => {
  it('should have correct primary color', () => {
    expect(theme.colors.primary).toBe('#00478d');
  });

  it('should have correct font families', () => {
    expect(theme.fonts.headline).toContain('Manrope');
    expect(theme.fonts.body).toContain('Inter');
  });
});
