import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './WelcomeSection.css';
import floatingCards from '../images/floating-cards.svg';
import sonolaLogo from '../images/sonola-logo.svg';

const WelcomeSection = () => {
  const [isDark, setIsDark] = useState(false);
  const navigate = useNavigate();

  const handleNext = () => {
    navigate('/dashboard');
  };
  return (
    <div className={`welcome-container ${isDark ? 'dark' : 'light'}`}>
      <div className="theme-toggle">
        <button 
          className="theme-button"
          onClick={() => setIsDark(!isDark)}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
      <div className="content-section">
        <div className="left-section">
          <div>
            <h1 className="main-title">Welcome to Sonola</h1>
            <p className="subtitle">
              With Sonola, making stand-out marketing content is as easy as a few clicks. Let's get started!
            </p>
          </div>

          <div className="stats-section">
            <p className="stat-text">
              63% of marketers say creating engaging content consistently is their biggest challenge.
            </p>
            <p className="stat-source">Content Marketing Institute, 2022</p>
          </div>

          <div className="progress-section">
            <div className="progress-dots">
              <div className="dot active"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
            <button className="next-button" onClick={handleNext}>Next</button>
          </div>
        </div>
        
    

        <div className="right-section">
          <img src={floatingCards} alt="Floating Cards" className="floating-cards" />
          <img src={sonolaLogo} alt="SONOLA" className="brand-logo" />
        </div>
      </div>
      </div>
  );
};

export default WelcomeSection;