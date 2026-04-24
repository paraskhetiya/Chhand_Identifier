import React, { useState } from 'react';
import './InputPanel.css';

export default function InputPanel({ onAnalyze, isAnalyzing }) {
  const [text, setText] = useState('');

  const handleAnalyze = () => {
    if (text.trim()) {
      onAnalyze(text);
    }
  };

  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
      handleAnalyze();
    }
  };

  return (
    <section className="input-panel glass-card">
      <div className="input-panel-header">
        <h2 className="input-panel-title gujarati">કાવ્ય દાખલ કરો</h2>
        <p className="input-panel-subtitle">Enter Gujarati poetry to identify its chhand</p>
      </div>

      <div className="textarea-wrapper">
        <textarea
          className="input-textarea gujarati"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="અહીં ગુજરાતી કાવ્ય/પદ્ય લખો... (દા.ત., ચોપાઈ, દોહરો, શિખરિણી)"
          rows={5}
          spellCheck={false}
          id="chhand-input"
        />
        <div className="textarea-hint">
          <span>Ctrl + Enter</span> to analyze
        </div>
      </div>

      <div className="input-actions">
        <button
          className="analyze-btn"
          onClick={handleAnalyze}
          disabled={!text.trim() || isAnalyzing}
          id="analyze-btn"
        >
          {isAnalyzing ? (
            <span className="btn-loading">
              <span className="spinner"></span>
              વિશ્લેષણ...
            </span>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <span className="gujarati">છંદ ઓળખો</span>
            </>
          )}
        </button>
        <button
          className="clear-btn"
          onClick={() => setText('')}
          disabled={!text}
        >
          સાફ કરો
        </button>
      </div>
    </section>
  );
}
