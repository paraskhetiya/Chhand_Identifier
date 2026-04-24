/**
 * ganaMapper.js
 * Maps L/G patterns to Ganas (ગણ) — groups of 3 syllables.
 *
 * The 8 standard Ganas from યમાતારાજભાનસલગા:
 * ય (Ya)  = L G G  (लघु गुरु गुरु)
 * મ (Ma)  = G G G  (गुरु गुरु गुरु)
 * ત (Ta)  = G G L  (गुरु गुरु लघु)
 * ર (Ra)  = G L G  (गुरु लघु गुरु)
 * જ (Ja)  = L G L  (लघु गुरु लघु)
 * ભ (Bha) = G L L  (गुरु लघु लघु)
 * ન (Na)  = L L L  (लघु लघु लघु)
 * સ (Sa)  = L L G  (लघु लघु गुरु)
 *
 * Additional single-unit notations:
 * લ (La)  = L (single laghu)
 * ગા (Ga) = G (single guru)
 */

// Gana definitions: pattern → gana info
export const GANA_MAP = {
  'LGG': { name: 'ય', nameEn: 'Ya', symbol: 'y' },
  'GGG': { name: 'મ', nameEn: 'Ma', symbol: 'm' },
  'GGL': { name: 'ત', nameEn: 'Ta', symbol: 't' },
  'GLG': { name: 'ર', nameEn: 'Ra', symbol: 'r' },
  'LGL': { name: 'જ', nameEn: 'Ja', symbol: 'j' },
  'GLL': { name: 'ભ', nameEn: 'Bha', symbol: 'bh' },
  'LLL': { name: 'ન', nameEn: 'Na', symbol: 'n' },
  'LLG': { name: 'સ', nameEn: 'Sa', symbol: 's' },
};

// Single-unit notations
export const SINGLE_MAP = {
  'L': { name: 'લ', nameEn: 'La', symbol: 'l' },
  'G': { name: 'ગા', nameEn: 'Ga', symbol: 'ga' },
};

/**
 * Extract ganas from an L/G pattern string.
 * Groups of 3 from left to right, with remaining 1-2 as singles.
 * @param {string} pattern - e.g., "LGGLGGLG"
 * @returns {Array} Array of { pattern, gana, startIndex }
 */
export function extractGanas(pattern) {
  const ganas = [];
  let i = 0;

  while (i < pattern.length) {
    if (i + 3 <= pattern.length) {
      const triplet = pattern.substring(i, i + 3);
      const gana = GANA_MAP[triplet];
      ganas.push({
        pattern: triplet,
        gana: gana || { name: '?', nameEn: '?', symbol: '?' },
        startIndex: i,
        length: 3,
      });
      i += 3;
    } else {
      // Remaining 1 or 2 characters
      const remaining = pattern.substring(i);
      for (let j = 0; j < remaining.length; j++) {
        const ch = remaining[j];
        ganas.push({
          pattern: ch,
          gana: SINGLE_MAP[ch] || { name: '?', nameEn: '?', symbol: '?' },
          startIndex: i + j,
          length: 1,
        });
      }
      break;
    }
  }

  return ganas;
}

/**
 * Get the gana formula string.
 * @param {Array} ganas - Array from extractGanas
 * @returns {string} e.g., "ય મ ન સ ભ લ ગા"
 */
export function getGanaFormula(ganas) {
  return ganas.map(g => g.gana.name).join(' ');
}

/**
 * Get the gana formula in English.
 * @param {Array} ganas - Array from extractGanas
 * @returns {string} e.g., "Ya Ma Na Sa Bha La Ga"
 */
export function getGanaFormulaEn(ganas) {
  return ganas.map(g => g.gana.nameEn).join(' ');
}
