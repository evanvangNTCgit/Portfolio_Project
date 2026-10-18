const { validateMessage, validateName, validateEmail, checkLetters, validatePhone } = require('../../../exports/regularExpressions');
const { sanitize } = require('../../../exports/sanitize');

describe('sanitize.js', () => {
  it('Sanitizes string with special characters', () => {
    const input = '<script>alert("XSS")</script>';
    const expectedOutput = '&lt;script&gt;alert(&quot;XSS&quot;)&lt;&#x2F;script&gt;';

    expect(sanitize(input)).toBe(expectedOutput);
  });

  it('Replaces SQL keywords with "BLANK"', () => {
    const input = 'SELECT * FROM users WHERE id = 1';
    const expectedOutput = 'BLANK * BLANK users BLANK id = 1';

    expect(sanitize(input)).toBe(expectedOutput);
  });
});

describe('regularExpressions.js', () => {
  it('Returns true for a valid name', () => {
    const input = 'John Doe';

    expect(validateName(input)).toBe(true);
  });

  it('Returns false for an invalid name', () => {
    const input = '123';

    expect(validateName(input)).toBe(false);
  });

  it('Returns true for a valid email', () => {
    const input = 'john.doe@example.com';

    expect(validateEmail(input)).toBe(true);
  });

  it('Returns false for an invalid email', () => {
    const input = 'invalid-email';

    expect(validateEmail(input)).toBe(false);
  });

  it('Returns true for a valid phone number', () => {
    const input = '123-456-7890';

    expect(validatePhone(input)).toBe(true);
  });

  it('Returns false for a phone number without hyphens', () => {
    const input = '1234567890';

    expect(validatePhone(input)).toBe(false);
  });

  it('Returns true for a valid message', () => {
    const input = 'Hello, World!';

    expect(validateMessage(input)).toBe(true);
  });

  it('Returns false for a message containing a script tag', () => {
    const input = '<script>alert("XSS")</script>';

    expect(validateMessage(input)).toBe(false);
  });

  it('Returns true for a string containing letters', () => {
    const input = 'Hello, World!';

    expect(checkLetters(input)).toBe(true);
  });

  it('Returns false for a string without letters', () => {
    const input = '12345';

    expect(checkLetters(input)).toBe(false);
  });
});