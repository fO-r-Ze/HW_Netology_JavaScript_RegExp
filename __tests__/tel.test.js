import cleanPhoneNumber from '../src/tel';

describe('cleanPhoneNumber', () => {
  test('converts Russian 8-number', () => {
    expect(cleanPhoneNumber('8 (927) 000-00-00')).toBe('+79270000000');
  });

  test('converts Russian +7-number', () => {
    expect(cleanPhoneNumber('+7 960 000 00 00')).toBe('+79600000000');
  });

  test('converts Chinese +86-number', () => {
    expect(cleanPhoneNumber('+86 000 000 0000')).toBe('+860000000000');
  });

  test('converts Russian 7 without plus', () => {
    expect(cleanPhoneNumber('7 960 000 00 00')).toBe('+79600000000');
  });

  test('converts Chinese 86 without plus', () => {
    expect(cleanPhoneNumber('86 000 000 0000')).toBe('+860000000000');
  });

  test('converts US number (code 1)', () => {
    expect(cleanPhoneNumber('1 234 567 8901')).toBe('+12345678901');
  });

  test('handles empty string', () => {
    expect(cleanPhoneNumber('')).toBe('');
  });

  test('handles non-string input', () => {
    expect(cleanPhoneNumber(123)).toBe('');
  });

  test('handles already formatted +7', () => {
    expect(cleanPhoneNumber('+79270000000')).toBe('+79270000000');
  });

  test('handles +86 with spaces and dashes', () => {
    expect(cleanPhoneNumber('+86 123-4567-8901')).toBe('+8612345678901');
  });
});
