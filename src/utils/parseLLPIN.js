import { normalise, stripWhitespace } from './helpers';

/**
 * Validates an LLPIN (LLP Identification Number).
 *
 * LLPIN format: AAA-1234
 *   - 3 uppercase letters (A-Z)
 *   - 1 hyphen
 *   - 4 digits (0-9)
 *
 * The LLPIN is a sequential identifier — it does not encode
 * state, year, or company-type information.
 *
 * @param {string} raw — raw user input
 * @returns {object} parsed result
 */
export function parseLLPIN(raw) {
  let llpin = stripWhitespace(normalise(raw));

  // Auto-insert hyphen if user typed 7 chars without it (e.g. "AAB1234")
  if (/^[A-Z]{3}\d{4}$/.test(llpin)) {
    llpin = llpin.slice(0, 3) + '-' + llpin.slice(3);
  }

  const regex = /^[A-Z]{3}-\d{4}$/;

  if (!regex.test(llpin)) {
    const errors = [];

    if (llpin.length === 0) {
      errors.push('Input is empty');
    } else {
      // Try to give specific feedback
      const parts = llpin.split('-');
      if (parts.length === 2) {
        const [prefix, suffix] = parts;
        if (!/^[A-Z]{3}$/.test(prefix)) {
          errors.push(
            `Prefix '${prefix}' is invalid — must be exactly 3 uppercase letters (A-Z)`
          );
        }
        if (!/^\d{4}$/.test(suffix)) {
          errors.push(
            `Number '${suffix}' is invalid — must be exactly 4 digits (0-9)`
          );
        }
      } else if (parts.length > 2) {
        errors.push('LLPIN must have exactly one hyphen (format: AAA-1234)');
      } else {
        errors.push(
          `LLPIN must be in format AAA-1234 (3 letters, hyphen, 4 digits) — got '${raw.trim()}'`
        );
      }
    }

    return {
      valid: false,
      type: 'LLPIN',
      input: raw.trim(),
      normalised: llpin,
      errors,
    };
  }

  const [prefix, number] = llpin.split('-');

  return {
    valid: true,
    type: 'LLPIN',
    input: raw.trim(),
    normalised: llpin,
    errors: [],
    prefix,
    number,
  };
}
