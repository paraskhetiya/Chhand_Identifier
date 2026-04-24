import React from 'react';
import './SyllableGrid.css';

export default function SyllableGrid({ lineAnalysis }) {
  const { syllables, classified, ganaFormula, lgPattern } = lineAnalysis;

  // Group syllables by gana (groups of 3)
  const ganaGroups = [];
  let currentGroup = [];
  
  classified.forEach((c, i) => {
    currentGroup.push(c);
    // If we've hit 3 syllables, or it's the last syllable, close the group
    if (currentGroup.length === 3 || i === classified.length - 1) {
      ganaGroups.push([...currentGroup]);
      currentGroup = [];
    }
  });

  const ganas = ganaFormula ? ganaFormula.split(' ') : [];

  return (
    <div className="syllable-grid">
      <div className="syllable-groups">
        {ganaGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="gana-group">
            <div className="syllables-row">
              {group.map((item, i) => (
                <div 
                  key={i} 
                  className={`syllable-box ${item.type === 'G' ? 'box-guru' : 'box-laghu'}`}
                  title={`${item.reason} (${item.matra} માત્રા)`}
                >
                  <div className="syllable-text gujarati">{item.syllable.text}</div>
                  <div className="syllable-symbol">{item.type === 'G' ? '-' : 'U'}</div>
                </div>
              ))}
            </div>
            {ganas.length > 0 && (
              <div className="gana-labels-container" style={{ display: 'flex', gap: '8px' }}>
                {groupIndex === ganaGroups.length - 1 
                  ? ganas.slice(groupIndex).map((g, idx) => (
                      <div key={idx} className="gana-label gujarati">{g}</div>
                    ))
                  : ganas[groupIndex] && <div className="gana-label gujarati">{ganas[groupIndex]}</div>
                }
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
