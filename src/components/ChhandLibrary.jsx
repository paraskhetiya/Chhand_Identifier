import React, { useState } from 'react';
import { ALL_CHHANDS } from '../engine/chhandDb';
import './ChhandLibrary.css';

export default function ChhandLibrary() {
  const [filter, setFilter] = useState('all'); // 'all', 'aksharmel', 'matramel'
  const [search, setSearch] = useState('');

  const filteredChhands = ALL_CHHANDS.filter(chhand => {
    const matchesFilter = filter === 'all' || chhand.type === filter;
    const matchesSearch = chhand.name.includes(search) || chhand.nameEn.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section className="chhand-library glass-card">
      <div className="library-header">
        <h2 className="library-title gujarati">છંદ પરિચય (Chhand Library)</h2>
        <div className="library-controls">
          <input 
            type="text" 
            className="search-input gujarati" 
            placeholder="છંદ શોધો..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="filter-tabs">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              બધા
            </button>
            <button 
              className={`filter-btn ${filter === 'aksharmel' ? 'active' : ''}`}
              onClick={() => setFilter('aksharmel')}
            >
              અક્ષરમેળ
            </button>
            <button 
              className={`filter-btn ${filter === 'matramel' ? 'active' : ''}`}
              onClick={() => setFilter('matramel')}
            >
              માત્રામેળ
            </button>
          </div>
        </div>
      </div>

      <div className="library-grid">
        {filteredChhands.map((chhand) => (
          <div key={chhand.id} className="library-card">
            <div className="card-top">
              <h4 className="chhand-name gujarati">{chhand.name}</h4>
              <span className={`type-badge ${chhand.type}`}>
                {chhand.typeGuj}
              </span>
            </div>
            
            <div className="card-body">
              <div className="spec-row">
                <span className="spec-label gujarati">બંધારણ:</span>
                <span className="spec-value gujarati">
                  {chhand.type === 'aksharmel' 
                    ? `${chhand.akshar} અક્ષર`
                    : chhand.structure || `${chhand.totalMatra} કુલ માત્રા`
                  }
                </span>
              </div>
              
              {chhand.ganaPattern && chhand.ganaPattern.length > 0 && (
                <div className="spec-row">
                  <span className="spec-label gujarati">ગણ:</span>
                  <span className="spec-value gujarati">{chhand.ganaPattern.join(' ')}</span>
                </div>
              )}
              
              {chhand.lgPattern && (
                <div className="spec-row">
                  <span className="spec-label gujarati">પેટર્ન:</span>
                  <span className="spec-value monospace">{chhand.lgPattern}</span>
                </div>
              )}
              
              <p className="card-desc gujarati">{chhand.description}</p>
            </div>
          </div>
        ))}
        {filteredChhands.length === 0 && (
          <div className="no-results gujarati">કોઈ છંદ મળ્યો નથી.</div>
        )}
      </div>
    </section>
  );
}
