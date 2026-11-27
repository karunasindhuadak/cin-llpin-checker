/**
 * Normalises raw user input: trims whitespace, converts to uppercase,
 * and removes non-printable / non-ASCII characters.
 */
export function normalise(raw) {
  return raw
    .trim()
    .toUpperCase()
    .replace(/[^\x20-\x7E]/g, '');
}

/**
 * Splits multi-line raw text into individual non-empty lines,
 * each trimmed and ready for parsing.
 * Also handles tab-separated values (common from Excel paste).
 */
export function splitLines(rawText) {
  // First split by newlines, then by tabs within each line
  return rawText
    .split(/\r?\n/)
    .flatMap((line) => line.split('\t'))
    .map((segment) => segment.trim())
    .filter((segment) => segment.length > 0);
}

/**
 * Strips all whitespace from a string (for CIN matching where
 * users may paste with internal spaces like "L 17110 MH 1973 PLC 019786").
 */
export function stripWhitespace(str) {
  return str.replace(/\s+/g, '');
}
