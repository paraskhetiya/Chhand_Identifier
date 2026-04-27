import React from 'react';
import './ChhandCard.css';

export default function ChhandCard({ match, isPrimary, isMinority }) {
  const { chhand, confidence, reason, matchedLines, totalLines } = match;

  const confidencePercent = Math.round(confidence * 100);

  return (
    <div className={`chhand-card ${isPrimary ? 'primary-match' : isMinority ? 'minority-match' : 'secondary-match'}`}>
      <div className="chhand-card-header">
        <div className="chhand-title-group">
          <h4 className="chhand-name gujarati">{chhand.name}</h4>
          <span className="chhand-type badge gujarati">{chhand.typeGuj}</span>
          {isMinority && matchedLines != null && totalLines != null && (
            <span className="lines-badge gujarati">{matchedLines}/{totalLines} પંક્તિ</span>
          )}
        </div>
        <div className="confidence-indicator">
          <div className="confidence-bar-bg">
            <div
              className="confidence-bar-fill"
              style={{
                width: `${confidencePercent}%`,
                background: isPrimary
                  ? 'var(--gradient-gold)'
                  : isMinority
                  ? 'var(--gradient-purple, linear-gradient(135deg,#a060f0,#6040c0))'
                  : 'var(--gradient-teal)',
              }}
            />
          </div>
          <span className="confidence-text">{confidencePercent}% Match</span>
        </div>
      </div>

      <div className="chhand-details">
        <div className="detail-row">
          <span className="detail-label gujarati">કારણ:</span>
          <span className="detail-value gujarati highlight">{reason}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label gujarati">બંધારણ:</span>
          <span className="detail-value gujarati">
            {chhand.type === 'aksharmel'
              ? `${chhand.akshar} અક્ષર. ગણ: ${chhand.ganaPattern ? chhand.ganaPattern.join(', ') : 'વિવિધ'}`
              : chhand.structure || `${chhand.totalMatra} કુલ માત્રા`}
          </span>
        </div>
        {chhand.yati && chhand.yati.length > 0 && (
          <div className="detail-row">
            <span className="detail-label gujarati">યતિ:</span>
            <span className="detail-value gujarati">{chhand.yati.join(', ')} અક્ષરે</span>
          </div>
        )}
        <p className="chhand-description gujarati">{chhand.description}</p>
      </div>
    </div>
  );
}
