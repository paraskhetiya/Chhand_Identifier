/**
 * laghuguru.js
 * Classifies syllables as Laghu (લઘુ, L=1 mātrā) or Guru (ગુરુ, G=2 mātrās)
 *
 * Rules:
 * 1. Short vowel (અ, ઇ, ઉ, ઋ or their mātrā forms) → Laghu (1 mātrā)
 * 2. Long vowel (આ, ઈ, ઊ, એ, ઐ, ઓ, ઔ or their mātrā forms) → Guru (2 mātrās)
 * 3. Syllable before a conjunct consonant → Guru (even if vowel is short)
 * 4. Syllable with anusvār → Guru
 * 5. Syllable with visarga → Guru
 * 6. Last syllable of a line can be treated as Guru (for flexibility)
 */

import { getNextSyllableConsonantCount } from './gujaratiParser.js';

/**
 * Classify a single syllable as Laghu or Guru.
 * @param {Object} syllable - Syllable object from parser
 * @param {number} index - Index in the syllable array
 * @param {Array} allSyllables - Full syllable array for context
 * @param {boolean} isLineEnd - Whether this is the last syllable in the line
 * @returns {Object} { type: 'L'|'G', matra: 1|2, reason: string }
 */
export function classifySyllable(syllable, index, allSyllables, isLineEnd = false) {
  // Rule 4: Anusvār makes it Guru
  if (syllable.hasAnusvaar) {
    return { type: 'G', matra: 2, reason: 'અનુસ્વાર' };
  }

  // Rule 5: Visarga makes it Guru
  if (syllable.hasVisarga) {
    return { type: 'G', matra: 2, reason: 'વિસર્ગ' };
  }

  // Determine base classification from vowel
  let isLong = false;
  let reason = '';

  if (syllable.vowelType === 'long') {
    isLong = true;
    reason = 'દીર્ઘ સ્વર';
  } else if (syllable.vowelType === 'short' || syllable.vowelType === 'inherent') {
    isLong = false;
    reason = syllable.vowelType === 'inherent' ? 'અ (સ્વાભાવિક)' : 'હ્રસ્વ સ્વર';
  } else if (syllable.vowelType === 'none') {
    // Halant-ended: treat as laghu
    isLong = false;
    reason = 'હલંત';
  }

  // Rule 3: If the NEXT syllable starts with a conjunct (multiple consonants),
  // this syllable becomes Guru
  if (!isLong) {
    const nextConsonantCount = getNextSyllableConsonantCount(allSyllables, index);
    if (nextConsonantCount > 1) {
      return { type: 'G', matra: 2, reason: 'જોડાક્ષર પહેલાં' };
    }
  }

  if (isLong) {
    return { type: 'G', matra: 2, reason };
  }

  return { type: 'L', matra: 1, reason };
}

/**
 * Classify all syllables in a line.
 * @param {Array} syllables - Array of syllable objects
 * @returns {Array} Array of { syllable, type, matra, reason }
 */
export function classifyLine(syllables) {
  return syllables.map((syl, i) => {
    const isLineEnd = i === syllables.length - 1;
    const classification = classifySyllable(syl, i, syllables, isLineEnd);
    return {
      syllable: syl,
      ...classification,
    };
  });
}

/**
 * Get the L/G pattern string for a line.
 * @param {Array} classified - Array from classifyLine
 * @returns {string} e.g., "LGGLGGLG"
 */
export function getPattern(classified) {
  return classified.map(c => c.type).join('');
}

/**
 * Get total mātrā count for a line.
 * @param {Array} classified - Array from classifyLine
 * @returns {number}
 */
export function getMatraCount(classified) {
  return classified.reduce((sum, c) => sum + c.matra, 0);
}

/**
 * Get total akshar (syllable) count for a line.
 * @param {Array} classified - Array from classifyLine
 * @returns {number}
 */
export function getAksharCount(classified) {
  return classified.length;
}
