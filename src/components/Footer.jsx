import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner" style={{ flexDirection: 'column', gap: '12px' }}>
        <div className="footer-top" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
          <span className="gujarati">ગુજરાતી છંદ ઓળખકર્તા</span>
          <span className="footer-divider">•</span>
          <span>Credits: <strong>Paras Khetiya</strong></span>
        </div>
        <div className="footer-links" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', fontSize: '14px' }}>
          <a href="https://github.com/paraskhetiya" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
          <a href="mailto:paraskhetiya12@gmail.com" className="footer-link">Email</a>
          <a href="https://www.linkedin.com/in/paras-khetiya-50988a244" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
          <a href="https://gu.wikipedia.org/wiki/%E0%AA%9B%E0%AA%82%E0%AA%A6" target="_blank" rel="noopener noreferrer" className="footer-link gujarati">વિકિપીડિયા સંદર્ભ</a>
        </div>
      </div>
    </footer>
  );
}
