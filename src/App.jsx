import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import InputPanel from './components/InputPanel';
import ResultPanel from './components/ResultPanel';
import ChhandLibrary from './components/ChhandLibrary';
import Footer from './components/Footer';
import { analyzeText } from './engine/identifier';
import './App.css';

function App() {
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  };

  const handleAnalyze = (text) => {
    setIsAnalyzing(true);
    // Add small delay to show micro-animation
    setTimeout(() => {
      const result = analyzeText(text);
      setAnalysis(result);
      setIsAnalyzing(false);
      
      // Scroll to results
      setTimeout(() => {
        document.querySelector('.result-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }, 400);
  };

  return (
    <>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="container main-content">
        <InputPanel onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        <ResultPanel analysis={analysis} />
        <ChhandLibrary />
      </main>
      <Footer />
    </>
  );
}

export default App;
