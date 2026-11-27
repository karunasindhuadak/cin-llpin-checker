import { parseCIN } from './parseCIN';
import { parseLLPIN } from './parseLLPIN';
import { splitLines, stripWhitespace, normalise } from './helpers';

/**
 * Takes raw multi-line text, splits into lines, classifies each as
 * CIN or LLPIN (or unknown), and returns an array of parsed results.
 *
 * Classification heuristic (after whitespace-stripping + uppercasing):
 *   - 21 alphanumeric chars → parseCIN
 *   - 7 alphanumeric chars (AAA1234) or 8 with hyphen (AAA-1234) → parseLLPIN
 *   - Anything else → unknown format error
 *
 * @param {string} rawText — the full textarea content
 * @returns {Array<object>} — array of result objects, one per non-empty line
 */
export function parseInput(rawText) {
  const lines = splitLines(rawText);

  return lines.map((line, index) => {
    const cleaned = stripWhitespace(normalise(line));

    // ── CIN heuristic: 21 alphanumeric chars ──
    if (cleaned.length === 21 && /^[A-Z0-9]{21}$/.test(cleaned)) {
      return { lineNumber: index + 1, ...parseCIN(line) };
    }

    // ── LLPIN heuristic: AAA-1234 or AAA1234 ──
    // Check the cleaned version (no spaces). Valid patterns:
    //   7 chars: exactly 3 letters + 4 digits (no hyphen)
    //   8 chars: 3 letters + hyphen + 4 digits
    if (/^[A-Z]{3}-?\d{4}$/.test(cleaned)) {
      return { lineNumber: index + 1, ...parseLLPIN(line) };
    }

    // ── 21-char with non-alphanumeric → still try CIN for specific errors ──
    if (cleaned.length === 21) {
      return { lineNumber: index + 1, ...parseCIN(line) };
    }

    // ── Close to LLPIN pattern but with errors → route to LLPIN parser ──
    if (
      cleaned.length >= 6 &&
      cleaned.length <= 9 &&
      cleaned.includes('-') &&
      /[A-Z]/.test(cleaned) &&
      /\d/.test(cleaned)
    ) {
      return { lineNumber: index + 1, ...parseLLPIN(line) };
    }

    // ── Unknown format ──
    let hint;
    if (cleaned.length === 0) {
      hint = 'Input is empty';
    } else if (cleaned.length < 7) {
      hint = `Too short (${cleaned.length} chars) — a CIN has 21 characters, an LLPIN has format AAA-1234`;
    } else if (cleaned.length > 21) {
      hint = `Too long (${cleaned.length} chars) — a CIN has exactly 21 characters, an LLPIN has format AAA-1234`;
    } else {
      hint = `Could not identify as CIN (21 chars) or LLPIN (AAA-1234) — got ${cleaned.length} characters`;
    }

    return {
      lineNumber: index + 1,
      valid: false,
      type: 'Unknown',
      input: line,
      normalised: cleaned,
      errors: [hint],
    };
  });
}
