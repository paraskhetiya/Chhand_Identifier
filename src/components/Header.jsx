import React from 'react';
import './Header.css';

export default function Header({ theme, toggleTheme }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="header-brand">
          <img src="/logo.png" alt="Chhand Identifier Logo" className="header-icon" style={{ background: 'none', objectFit: 'cover' }} />
          <div>
            <h1 className="header-title gujarati">છંદ ઓળખો</h1>
            <p className="header-subtitle">Gujarati Chhand Identifier</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <button 
            onClick={toggleTheme} 
            style={{
              background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px',
              borderRadius: '50%', backgroundColor: 'var(--bg-tertiary)', fontSize: '16px'
            }}
            title="Toggle Theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <div className="header-badge">
            <span className="gujarati">ગુજરાતી વ્યાકરણ</span>
          </div>
        </div>
      </div>
    </header>
  );
}
