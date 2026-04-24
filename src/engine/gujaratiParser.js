/**
 * gujaratiParser.js
 * Parses Gujarati text into syllables (અક્ષરો) for chhand analysis.
 *
 * Gujarati Unicode Range: U+0A80 – U+0AFF
 * Consonants: U+0A95 – U+0AB9
 * Independent vowels: U+0A85 – U+0A94
 * Dependent vowel signs (mātrā): U+0ABE – U+0ACC
 * Nukta: U+0ABC
 * Halant/Virama: U+0ACD
 * Anusvār: U+0A82
 * Visarga: U+0A83
 * Chandrabindu: U+0A81
 */

// Unicode ranges
const CONSONANTS = /[\u0A95-\u0AB9]/;
const INDEPENDENT_VOWELS = /[\u0A85-\u0A94]/;
const DEPENDENT_VOWEL_SIGNS = /[\u0ABE-\u0ACC]/;
const HALANT = '\u0ACD';
const ANUSVAAR = '\u0A82';
const VISARGA = '\u0A83';
const CHANDRABINDU = '\u0A81';
const NUKTA = '\u0ABC';

// Short independent vowels
const SHORT_INDEPENDENT_VOWELS = new Set([
  '\u0A85', // અ
  '\u0A87', // ઇ
  '\u0A89', // ઉ
  '\u0A8B', // ઋ
]);

// Short dependent vowel signs
const SHORT_DEPENDENT_VOWEL_SIGNS = new Set([
  '\u0ABF', // િ
  '\u0AC1', // ુ
  '\u0AC3', // ૃ
]);

// Long dependent vowel signs
const LONG_DEPENDENT_VOWEL_SIGNS = new Set([
  '\u0ABE', // ા
  '\u0AC0', // ી
  '\u0AC2', // ૂ
  '\u0AC4', // ૄ
  '\u0AC5', // ૅ
  '\u0AC7', // ે
  '\u0AC8', // ૈ
  '\u0AC9', // ૉ
  '\u0ACB', // ો
  '\u0ACC', // ૌ
]);

/**
 * Check if a character is a Gujarati character
 */
function isGujaratiChar(ch) {
  const code = ch.charCodeAt(0);
  return code >= 0x0A80 && code <= 0x0AFF;
}

/**
 * Parse Gujarati text into an array of syllable objects.
 * Each syllable = { text, vowelType, hasAnusvaar, hasVisarga, isConjunctFollowed }
 *
 * A syllable in Gujarati consists of:
 * 1. One or more consonants (with halant/virama linking them as conjuncts)
 * 2. Optionally followed by a vowel sign (mātrā)
 * 3. If no vowel sign, the inherent 'a' (schwa) is assumed
 * 4. Optionally followed by anusvār or visarga
 *
 * OR an independent vowel (at word start typically)
 */
export function parseGujaratiText(text) {
  const lines = text.split(/\n/).filter(l => l.trim().length > 0);
  return lines.map(line => parseLine(line.trim()));
}

/**
 * Parse a single line of Gujarati text into syllables.
 */
export function parseLine(line) {
  const chars = [...line];
  const syllables = [];
  let i = 0;

  while (i < chars.length) {
    const ch = chars[i];

    // Skip non-Gujarati characters (spaces, punctuation, numbers)
    if (!isGujaratiChar(ch)) {
      i++;
      continue;
    }

    // Case 1: Independent vowel
    if (INDEPENDENT_VOWELS.test(ch)) {
      let syllableText = ch;
      let vowelType = SHORT_INDEPENDENT_VOWELS.has(ch) ? 'short' : 'long';
      let hasAnusvaar = false;
      let hasVisarga = false;

      i++;
      // Check for anusvaar or visarga after independent vowel
      if (i < chars.length) {
        if (chars[i] === ANUSVAAR || chars[i] === CHANDRABINDU) {
          syllableText += chars[i];
          hasAnusvaar = true;
          i++;
        } else if (chars[i] === VISARGA) {
          syllableText += chars[i];
          hasVisarga = true;
          i++;
        }
      }

      syllables.push({
        text: syllableText,
        vowelType,
        hasAnusvaar,
        hasVisarga,
        consonantCount: 0,
      });
      continue;
    }

    // Case 2: Consonant-based syllable
    if (CONSONANTS.test(ch)) {
      let syllableText = ch;
      let consonantCount = 1;
      i++;

      // Handle nukta
      if (i < chars.length && chars[i] === NUKTA) {
        syllableText += chars[i];
        i++;
      }

      // Consume halant + consonant sequences (conjuncts)
      while (i + 1 < chars.length && chars[i] === HALANT && CONSONANTS.test(chars[i + 1])) {
        syllableText += chars[i] + chars[i + 1];
        consonantCount++;
        i += 2;

        // Handle nukta after conjunct consonant
        if (i < chars.length && chars[i] === NUKTA) {
          syllableText += chars[i];
          i++;
        }
      }

      // Check if followed by halant (virama) with no following consonant
      // This means the consonant has no vowel (e.g., word-final halant)
      if (i < chars.length && chars[i] === HALANT) {
        // Pure consonant without vowel – still counts as a syllable with inherent 'a'
        // but in modern Gujarati this is rare; usually indicates suppressed vowel
        syllableText += chars[i];
        i++;
        syllables.push({
          text: syllableText,
          vowelType: 'none',
          hasAnusvaar: false,
          hasVisarga: false,
          consonantCount,
        });
        continue;
      }

      // Check for dependent vowel sign (mātrā)
      let vowelType = 'inherent'; // inherent 'a' (schwa) - short
      if (i < chars.length && DEPENDENT_VOWEL_SIGNS.test(chars[i])) {
        const sign = chars[i];
        syllableText += sign;
        if (SHORT_DEPENDENT_VOWEL_SIGNS.has(sign)) {
          vowelType = 'short';
        } else if (LONG_DEPENDENT_VOWEL_SIGNS.has(sign)) {
          vowelType = 'long';
        }
        i++;
      }

      // Check for anusvaar, visarga, or chandrabindu
      let hasAnusvaar = false;
      let hasVisarga = false;
      if (i < chars.length) {
        if (chars[i] === ANUSVAAR || chars[i] === CHANDRABINDU) {
          syllableText += chars[i];
          hasAnusvaar = true;
          i++;
        } else if (chars[i] === VISARGA) {
          syllableText += chars[i];
          hasVisarga = true;
          i++;
        }
      }

      syllables.push({
        text: syllableText,
        vowelType,
        hasAnusvaar,
        hasVisarga,
        consonantCount,
      });
      continue;
    }

    // Skip other Gujarati chars (standalone signs etc.)
    i++;
  }

  return syllables;
}

/**
 * Count the number of consonants at the beginning of the NEXT syllable.
 * This is needed for the conjunct rule.
 */
export function getNextSyllableConsonantCount(syllables, index) {
  if (index + 1 < syllables.length) {
    return syllables[index + 1].consonantCount || 0;
  }
  return 0;
}
