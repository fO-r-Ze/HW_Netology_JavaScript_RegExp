import Validator from '../src/nickname';

describe('Validator', () => {
  test('должен возвращать true для корректных имён (только буквы)', () => {
    expect(Validator.validateUsername('abc')).toBe(true);
    expect(Validator.validateUsername('A')).toBe(true);
    expect(Validator.validateUsername('z')).toBe(true);
    expect(Validator.validateUsername('HelloWorld')).toBe(true);
  });

  test('должен возвращать true для корректных имён с разрешёнными символами', () => {
    expect(Validator.validateUsername('a-b')).toBe(true);
    expect(Validator.validateUsername('a_b')).toBe(true);
    expect(Validator.validateUsername('a1b')).toBe(true);
    expect(Validator.validateUsername('abc-123_def')).toBe(true);
    expect(Validator.validateUsername('a123b')).toBe(true);
    expect(Validator.validateUsername('ab12c3d')).toBe(true);
  });

  test('должен возвращать false, если имя начинается с цифры, "-" или "_"', () => {
    expect(Validator.validateUsername('1abc')).toBe(false);
    expect(Validator.validateUsername('-abc')).toBe(false);
    expect(Validator.validateUsername('_abc')).toBe(false);
    expect(Validator.validateUsername('1')).toBe(false);
    expect(Validator.validateUsername('-')).toBe(false);
    expect(Validator.validateUsername('_')).toBe(false);
  });

  test('должен возвращать false, если имя заканчивается на цифру, "-" или "_"', () => {
    expect(Validator.validateUsername('abc1')).toBe(false);
    expect(Validator.validateUsername('abc-')).toBe(false);
    expect(Validator.validateUsername('abc_')).toBe(false);
    expect(Validator.validateUsername('a1')).toBe(false);
  });

  test('должен возвращать false, если имя содержит 4 цифры подряд', () => {
    expect(Validator.validateUsername('abc1234def')).toBe(false);
    expect(Validator.validateUsername('1234abc')).toBe(false);
    expect(Validator.validateUsername('abc12345')).toBe(false);
    expect(Validator.validateUsername('a1234b')).toBe(false);
    expect(Validator.validateUsername('12345')).toBe(false);
  });

  test('должен возвращать true, если имя содержит ровно 3 цифры подряд', () => {
    expect(Validator.validateUsername('abc123def')).toBe(true);
    expect(Validator.validateUsername('a123b')).toBe(true);
    // Но не должно начинаться или заканчиваться на цифры
    expect(Validator.validateUsername('123abc')).toBe(false);
    expect(Validator.validateUsername('abc123')).toBe(false);
  });

  test('должен возвращать false для имён с недопустимыми символами', () => {
    expect(Validator.validateUsername('abc@def')).toBe(false);
    expect(Validator.validateUsername('abc def')).toBe(false);
    expect(Validator.validateUsername('абв')).toBe(false);
    expect(Validator.validateUsername('a.b')).toBe(false);
    expect(Validator.validateUsername('a/b')).toBe(false);
  });

  test('должен возвращать false для пустой строки', () => {
    expect(Validator.validateUsername('')).toBe(false);
  });

  test('должен возвращать false для нестроковых значений', () => {
    expect(Validator.validateUsername(123)).toBe(false);
    expect(Validator.validateUsername(null)).toBe(false);
    expect(Validator.validateUsername(undefined)).toBe(false);
    expect(Validator.validateUsername({})).toBe(false);
    expect(Validator.validateUsername([])).toBe(false);
  });
});
