import { describe, expect, it } from 'vitest';
import { languageLabel } from './language-label';

describe('languageLabel', () => {
  it('maps ISO 639-1 and 639-2 codes to Vietnamese labels', () => {
    expect(languageLabel('vi')).toBe('Tiếng Việt');
    expect(languageLabel('vie')).toBe('Tiếng Việt');
    expect(languageLabel('en')).toBe('Tiếng Anh');
    expect(languageLabel('eng')).toBe('Tiếng Anh');
    expect(languageLabel('ja')).toBe('Tiếng Nhật');
  });

  it('normalizes case, whitespace, and region suffixes', () => {
    expect(languageLabel(' EN-US ')).toBe('Tiếng Anh');
    expect(languageLabel('vi_VN')).toBe('Tiếng Việt');
  });

  it('handles empty or unknown language codes safely', () => {
    expect(languageLabel(undefined)).toBe('');
    expect(languageLabel(null)).toBe('');
    expect(languageLabel('   ')).toBe('');
    expect(languageLabel('nl')).toBe('nl');
  });
});
