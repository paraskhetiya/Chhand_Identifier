import React from 'react';
import SyllableGrid from './SyllableGrid';
import ChhandCard from './ChhandCard';
import './ResultPanel.css';

export default function ResultPanel({ analysis }) {
  if (!analysis) return null;

  if (analysis.error) {
    return (
      <div className="error-panel glass-card">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <span className="gujarati">{analysis.error}</span>
      </div>
    );
  }

  const { lines, matches, minorityMatches = [] } = analysis;

  return (
    <div className="result-panel animate-fade-in-up">
      <div className="result-header">
        <h2 className="result-title gujarati">વિશ્લેષણ પરિણામ</h2>
        <p className="result-subtitle">Analysis Results</p>
      </div>

      {/* ── Primary (majority) matches ────────────────────────────────── */}
      {matches.length > 0 ? (
        <div className="matches-section">
          <h3 className="section-heading gujarati">ઓળખાયેલ છંદ (Identified Chhand)</h3>
          <div className="matches-grid">
            {matches.map((match, i) => (
              <ChhandCard key={match.chhand.id} match={match} isPrimary={i === 0} />
            ))}
          </div>
        </div>
      ) : (
        <div className="no-matches glass">
          <p className="gujarati">કોઈ બંધબેસતો છંદ મળ્યો નથી.</p>
          <p className="hint">No matching chhand found. Try adding more lines or check for spelling errors.</p>
        </div>
      )}

      {/* ── Minority matches (some lines matched a different chhand) ───── */}
      {minorityMatches.length > 0 && (
        <div className="matches-section">
          <h3 className="section-heading minority-heading gujarati">
            અલ્પ-મત મેળ (Minority Matches)
          </h3>
          <p className="minority-subtitle">
            Some lines matched these chhands — shown with line count
          </p>
          <div className="matches-grid">
            {minorityMatches.map((match) => (
              <ChhandCard key={match.chhand.id} match={match} isMinority />
            ))}
          </div>
        </div>
      )}

      {/* ── Per-line breakdown ────────────────────────────────────────── */}
      <div className="lines-section">
        <h3 className="section-heading gujarati">પંક્તિ વિશ્લેષણ (Line Analysis)</h3>
        {lines.map((lineAnalysis, index) => (
          <div key={index} className="line-analysis-card glass">
            <div className="line-stats">
              <span className="line-number">Line {index + 1}</span>
              <div className="stats-badges">
                <span className="stat-badge badge-akshar gujarati">અક્ષર: {lineAnalysis.aksharCount}</span>
                <span className="stat-badge badge-matra gujarati">માત્રા: {lineAnalysis.matraCount}</span>
                {lineAnalysis.lineChhand && (
                  <span className="stat-badge badge-chhand gujarati" title={lineAnalysis.lineChhand.reason}>
                    {lineAnalysis.lineChhand.chhand.name}
                  </span>
                )}
              </div>
            </div>

            <SyllableGrid lineAnalysis={lineAnalysis} />

            <div className="line-summary">
              <div className="summary-item">
                <span className="summary-label gujarati">પેટર્ન (લઘુ/ગુરુ):</span>
                <span className="summary-value monospace">
                  {lineAnalysis.lgPattern.match(/.{1,3}/g)?.join(' ') || lineAnalysis.lgPattern}
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-label gujarati">ગણ રચના:</span>
                <span className="summary-value gujarati">{lineAnalysis.ganaFormula || 'લાગુ પડતું નથી'}</span>
              </div>
              {lineAnalysis.lineChhand && (
                <div className="summary-item">
                  <span className="summary-label gujarati">મેળ:</span>
                  <span className="summary-value gujarati line-chhand-tag">
                    {lineAnalysis.lineChhand.chhand.name}
                    <span className="line-chhand-conf">
                      {' '}({Math.round(lineAnalysis.lineChhand.confidence * 100)}%)
                    </span>
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
