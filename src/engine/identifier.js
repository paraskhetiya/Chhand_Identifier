/**
 * identifier.js — Main Chhand identification engine.
 */

import { parseGujaratiText } from './gujaratiParser.js';
import { classifyLine, getPattern, getMatraCount, getAksharCount } from './laghuguru.js';
import { extractGanas, getGanaFormula } from './ganaMapper.js';
import { AKSHARMEL_CHHANDS, MATRAMEL_CHHANDS, ALL_CHHANDS } from './chhandDb.js';

/**
 * Analyze a single line: parse → classify → extract ganas.
 */
function analyzeLine(lineText) {
  const { parseLine } = require('./gujaratiParser.js');
  // We'll use parseGujaratiText which returns arrays per line
  return null; // placeholder — we use analyzeText below
}

/**
 * Calculate pattern similarity (0 to 1).
 */
function patternSimilarity(pattern1, pattern2) {
  if (!pattern1 || !pattern2) return 0;
  const maxLen = Math.max(pattern1.length, pattern2.length);
  if (maxLen === 0) return 1;
  let matches = 0;
  const minLen = Math.min(pattern1.length, pattern2.length);
  for (let i = 0; i < minLen; i++) {
    if (pattern1[i] === pattern2[i]) matches++;
  }
  return matches / maxLen;
}

/**
 * Try to identify Aksharmel chhand from a line's analysis.
 */
function matchAksharmel(aksharCount, lgPattern, allLinesAnalysis) {
  const matches = [];

  for (const chhand of AKSHARMEL_CHHANDS) {
    // Special case: Anushtup (8 akshar per charan, variable pattern)
    if (chhand.id === 'anushtup') {
      if (aksharCount === 8) {
        matches.push({ chhand, confidence: 0.7, reason: '૮ અક્ષર પ્રતિ ચરણ' });
      } else if (aksharCount === 16) {
        matches.push({ chhand, confidence: 0.8, reason: '૧૬ અક્ષર પ્રતિ પંક્તિ (૮+૮)' });
      } else if (aksharCount === 32) {
        matches.push({ chhand, confidence: 0.9, reason: '૩૨ અક્ષર સળંગ (૮+૮+૮+૮)' });
      }
      
      if (allLinesAnalysis && allLinesAnalysis.length === 4) {
        const allEight = allLinesAnalysis.every(l => l.aksharCount === 8);
        if (allEight) {
          matches.push({ chhand, confidence: 0.95, reason: 'ચાર ચરણ, દરેકમાં ૮ અક્ષર' });
        }
      }
      if (allLinesAnalysis && allLinesAnalysis.length === 2) {
        const allSixteen = allLinesAnalysis.every(l => l.aksharCount === 16);
        if (allSixteen) {
          matches.push({ chhand, confidence: 0.95, reason: 'બે પંક્તિ, દરેકમાં ૧૬ અક્ષર' });
        }
      }
      continue;
    }

    // Special case: Manhar
    if (chhand.id === 'manhar') {
      let isManhar = false;
      let manharReason = '';

      if (aksharCount === 31) {
        isManhar = true;
        manharReason = '૩૧ અક્ષર સળંગ';
      } else if (aksharCount === 16) {
        isManhar = true;
        manharReason = '૧૬ અક્ષર (પ્રથમ પંક્તિ)';
      } else if (aksharCount === 15) {
        isManhar = true;
        manharReason = '૧૫ અક્ષર (બીજી પંક્તિ)';
      } else if (aksharCount === 8) {
        isManhar = true;
        manharReason = '૮ અક્ષર (ચરણ)';
      } else if (aksharCount === 7) {
        isManhar = true;
        manharReason = '૭ અક્ષર (અંતિમ ચરણ)';
      }

      if (isManhar) {
        let confidence = 0.8;
        if (aksharCount === 31 || aksharCount === 15 || aksharCount === 7) {
            if (lgPattern && lgPattern[lgPattern.length - 1] === 'G') {
                confidence = 0.95;
            } else {
                confidence = 0.6;
                manharReason += ' (અંતે ગુરુ નથી)';
            }
        } else {
            confidence = 0.85;
        }
        
        if (allLinesAnalysis) {
          const actual = allLinesAnalysis.map(l => l.aksharCount);
          if (JSON.stringify(actual) === JSON.stringify([16, 15])) {
            confidence = Math.max(confidence, 0.95);
            manharReason = '૧૬+૧૫ અક્ષર (૨ પંક્તિ)';
          } else if (JSON.stringify(actual) === JSON.stringify([8, 8, 8, 7])) {
            confidence = Math.max(confidence, 0.95);
            manharReason = '૮+૮+૮+૭ અક્ષર (૪ ચરણ)';
          }
        }
        
        matches.push({ chhand, confidence, reason: manharReason });
      }
      
      // Allow slight leniency for long single lines if they are close to 31
      if (!isManhar && allLinesAnalysis && allLinesAnalysis.length === 1 && aksharCount >= 28 && aksharCount <= 33) {
          matches.push({ chhand, confidence: 0.5, reason: `~${aksharCount} અક્ષર (૩૧ ની નજીક)` });
      }
      
      continue;
    }

    // Special case: Upajati (mixed Indravajra + Upendravajra)
    if (chhand.id === 'upajati') {
      if (aksharCount === 11 && allLinesAnalysis && allLinesAnalysis.length >= 2) {
        const indra = AKSHARMEL_CHHANDS.find(c => c.id === 'indravajra');
        const upendra = AKSHARMEL_CHHANDS.find(c => c.id === 'upendravajra');
        if (indra && upendra) {
          let hasIndra = false, hasUpendra = false;
          for (const lineA of allLinesAnalysis) {
            const sim1 = patternSimilarity(lineA.lgPattern, indra.lgPattern);
            const sim2 = patternSimilarity(lineA.lgPattern, upendra.lgPattern);
            if (sim1 > 0.7) hasIndra = true;
            if (sim2 > 0.7) hasUpendra = true;
          }
          if (hasIndra && hasUpendra) {
            matches.push({ chhand, confidence: 0.85, reason: 'ઇન્દ્રવજ્રા + ઉપેન્દ્રવજ્રાનું મિશ્રણ' });
          }
        }
      }
      continue;
    }

    // Standard aksharmel matching
    if (chhand.lgPattern && chhand.akshar > 0 && aksharCount > 0 && aksharCount % chhand.akshar === 0) {
      const chunks = aksharCount / chhand.akshar;
      
      // Check first chunk
      let firstMatch = 0;
      for (let i = 0; i < chhand.akshar; i++) {
        if (lgPattern[i] === chhand.lgPattern[i]) firstMatch++;
      }
      const firstDiff = chhand.akshar - firstMatch;

      let isMatch = false;
      let totalMatch = firstMatch;
      let reasonStr = firstDiff === 0 ? '૧૦૦% પેટર્ન મેળ' : `${firstDiff} અક્ષરનો તફાવત`;

      if (chunks === 1) {
        if (firstDiff <= 2) isMatch = true;
      } else {
        // Check last chunk
        let lastMatch = 0;
        const lastOffset = (chunks - 1) * chhand.akshar;
        for (let i = 0; i < chhand.akshar; i++) {
          if (lgPattern[lastOffset + i] === chhand.lgPattern[i]) lastMatch++;
        }
        const lastDiff = chhand.akshar - lastMatch;

        if (firstDiff <= 2 && lastDiff <= 2) {
           isMatch = true;
           totalMatch = (firstMatch + lastMatch) / 2;
           reasonStr = `સળંગ ${chunks} ચરણ (પ્રથમ અને અંતિમ ચરણ મેળ)`;
        } else if (firstDiff <= 2 || lastDiff <= 2) {
           isMatch = true;
           totalMatch = Math.max(firstMatch, lastMatch);
           reasonStr = `સળંગ ${chunks} ચરણ (ઓછામાં ઓછું 1 ચરણ મેળ)`;
        }
      }

      if (isMatch) {
        const confidence = totalMatch / chhand.akshar;
        matches.push({
          chhand,
          confidence: Math.min(1.0, confidence + (chunks > 1 ? 0.05 : 0)),
          reason: reasonStr,
        });
      }
    }
  }

  return matches.sort((a, b) => b.confidence - a.confidence);
}

/**
 * Try to identify Matramel chhand from line mātrā counts.
 */
function matchMatramel(lineMtraCounts) {
  const matches = [];
  const lineCount = lineMtraCounts.length;

  for (const chhand of MATRAMEL_CHHANDS) {
    const expectedLines = chhand.matraPerLine.length;

    // Check if line count matches or is a multiple
    if (lineCount === expectedLines) {
      let totalDiff = 0;
      let exactMatch = true;
      for (let i = 0; i < lineCount; i++) {
        const expected = chhand.matraPerLine[i];
        const actual = lineMtraCounts[i];
        const diff = Math.abs(expected - actual);
        totalDiff += diff;
        if (diff > 0) exactMatch = false;
      }

      if (exactMatch) {
        matches.push({ chhand, confidence: 1.0, reason: 'માત્રા ચોક્કસ મેળ' });
      } else if (totalDiff <= 2) {
        const confidence = 1.0 - (totalDiff * 0.1);
        matches.push({ chhand, confidence: Math.max(0.5, confidence), reason: `~${totalDiff} માત્રા ભિન્ન` });
      }
    } else if (expectedLines === 4 && lineCount === 2) {
      // User entered 2 lines for a 4-charan chhand (like Dohro)
      const expectedLine1 = chhand.matraPerLine[0] + chhand.matraPerLine[1];
      const expectedLine2 = chhand.matraPerLine[2] + chhand.matraPerLine[3];
      
      const diff1 = Math.abs(expectedLine1 - lineMtraCounts[0]);
      const diff2 = Math.abs(expectedLine2 - lineMtraCounts[1]);
      const totalDiff = diff1 + diff2;
      
      if (totalDiff === 0) {
        matches.push({ chhand, confidence: 0.95, reason: 'માત્રા મેળ (૨ પંક્તિમાં)' });
      } else if (totalDiff <= 2) {
        const confidence = 0.9 - (totalDiff * 0.1);
        matches.push({ chhand, confidence: Math.max(0.5, confidence), reason: `~${totalDiff} માત્રા ભિન્ન (૨ પંક્તિ)` });
      }
    } else if (expectedLines === 4 && lineCount === 1) {
      // User entered 1 line for a 4-charan chhand (maybe half verse)
      const expectedLine1 = chhand.matraPerLine[0] + chhand.matraPerLine[1];
      const diff = Math.abs(expectedLine1 - lineMtraCounts[0]);
      
      if (diff === 0) {
        matches.push({ chhand, confidence: 0.85, reason: 'અડધી પંક્તિ માત્રા મેળ' });
      } else if (diff <= 2) {
        const confidence = 0.8 - (diff * 0.1);
        matches.push({ chhand, confidence: Math.max(0.5, confidence), reason: `~${diff} માત્રા ભિન્ન (૧ પંક્તિ)` });
      }
    }

    // For chhands with equal mātrā per line (like Chopai), check single line
    if (lineCount === 1 && chhand.matraPerLine.every(m => m === chhand.matraPerLine[0])) {
      const diff = Math.abs(chhand.matraPerLine[0] - lineMtraCounts[0]);
      if (diff <= 1) {
        const confidence = diff === 0 ? 0.8 : 0.6;
        matches.push({ chhand, confidence, reason: `એક ચરણ: ${lineMtraCounts[0]} માત્રા` });
      }
    }

    // Savaiya has a range
    if (chhand.matraRange) {
      const allInRange = lineMtraCounts.every(m =>
        m >= chhand.matraRange[0] - 1 && m <= chhand.matraRange[1] + 1
      );
      if (allInRange && lineCount >= 2) {
        matches.push({ chhand, confidence: 0.8, reason: `માત્રા ${chhand.matraRange[0]}-${chhand.matraRange[1]} રેન્જમાં` });
      }
    }
  }

  return matches.sort((a, b) => b.confidence - a.confidence);
}

/**
 * Main analysis function — takes Gujarati text, returns full analysis.
 */
export function analyzeText(text) {
  if (!text || !text.trim()) {
    return { error: 'ટેક્સ્ટ દાખલ કરો', lines: [], matches: [] };
  }

  const parsedLines = parseGujaratiText(text);

  if (parsedLines.length === 0 || parsedLines.every(l => l.length === 0)) {
    return { error: 'ગુજરાતી ટેક્સ્ટ મળ્યું નથી', lines: [], matches: [] };
  }

  // Analyze each line
  const linesAnalysis = parsedLines.map((syllables, lineIndex) => {
    const classified = classifyLine(syllables);
    const lgPattern = getPattern(classified);
    const matraCount = getMatraCount(classified);
    const aksharCount = getAksharCount(classified);
    const ganas = extractGanas(lgPattern);
    const ganaFormula = getGanaFormula(ganas);

    return {
      lineIndex,
      syllables,
      classified,
      lgPattern,
      matraCount,
      aksharCount,
      ganas,
      ganaFormula,
    };
  });

  // Try Aksharmel matching (must match on ALL lines to be considered valid)
  let validAksharmelMatches = [];
  
  if (linesAnalysis.length > 0) {
    validAksharmelMatches = matchAksharmel(
      linesAnalysis[0].aksharCount,
      linesAnalysis[0].lgPattern,
      linesAnalysis
    );
    
    // Intersect with subsequent lines
    for (let i = 1; i < linesAnalysis.length; i++) {
      const nextLineMatches = matchAksharmel(
        linesAnalysis[i].aksharCount,
        linesAnalysis[i].lgPattern,
        linesAnalysis
      );
      
      validAksharmelMatches = validAksharmelMatches.filter(m1 => 
        nextLineMatches.some(m2 => m2.chhand.id === m1.chhand.id)
      );
    }
  }

  // Deduplicate Aksharmel matches first
  const seenAksharmel = new Set();
  const uniqueAksharmel = validAksharmelMatches.filter(m => {
    if (seenAksharmel.has(m.chhand.id)) return false;
    seenAksharmel.add(m.chhand.id);
    return true;
  });

  let allMatches = [...uniqueAksharmel];

  // Try Matramel matching ONLY if no Aksharmel match found
  if (allMatches.length === 0) {
    const lineMtraCounts = linesAnalysis.map(l => l.matraCount);
    const matramelMatches = matchMatramel(lineMtraCounts);
    allMatches.push(...matramelMatches);
  }

  const seen = new Set();
  const uniqueMatches = allMatches.filter(m => {
    if (seen.has(m.chhand.id)) {
      return false;
    }
    seen.add(m.chhand.id);
    return true;
  }).sort((a, b) => b.confidence - a.confidence);

  return {
    lines: linesAnalysis,
    matches: uniqueMatches.slice(0, 5), // Top 5 matches
    totalLines: linesAnalysis.length,
    summary: {
      aksharCounts: linesAnalysis.map(l => l.aksharCount),
      matraCounts: linesAnalysis.map(l => l.matraCount),
    },
  };
}

export { ALL_CHHANDS };
