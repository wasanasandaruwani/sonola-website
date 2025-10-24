import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import sonolaLogo from '../images/sonola-logo.svg';
import floatingCards from '../images/floating-cards.svg';

const Dashboard = () => {
  const [isDark, setIsDark] = useState(false);
  const navigate = useNavigate();

  return (
    <div className={`dashboard-app ${isDark ? 'dark' : 'light'}`}>
      <aside className="app-sidebar">
        <div className="brand">
          <img src={sonolaLogo} alt="Sonola" />
        </div>
        <nav className="sidebar-items">
          <button className="s-item active" onClick={() => navigate('/')}>
            <div className="icon">🏠</div>
            <span>Home</span>
          </button>
          <button className="s-item">
            <div className="icon">📁</div>
            <span>Projects</span>
          </button>
          <button className="s-item">
            <div className="icon">📄</div>
            <span>Templates</span>
          </button>
          <button className="s-item">
            <div className="icon">⬆️</div>
            <span>Uploads</span>
          </button>
          <button className="s-item">
            <div className="icon">⋯</div>
            <span>More</span>
          </button>
        </nav>
        <div className="sidebar-bottom">
          <button className="s-avatar">⚙️</button>
          <button className="s-avatar">❓</button>
          <button className="s-avatar">👤</button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <img src={sonolaLogo} alt="Sonola" className="top-logo" />
          </div>
          <div className="topbar-center">
            <div className="search-container">
              <span className="search-icon">🔍</span>
              <input className="top-search" placeholder="Search projects and experiences" />
            </div>
          </div>
          <div className="topbar-right">
            <button
              className="theme-toggle-btn"
              onClick={() => setIsDark(!isDark)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? '☀️' : '🌙'}
            </button>
            <button className="try-pro">Try Pro ✨</button>
          </div>
        </header>

        <main className="dashboard-main">
          {/* Main promotional cards section */}
          <section className="promotional-section">
            <div className="promotional-grid">
              {/* Getting started card */}
              <div className="getting-started-card">
                <h1>Getting started in Sonola</h1>
                <p>Create intriguing marketing contents with ease!</p>
                <button className="cta-button">Start creating now +</button>
                <div className="card-background"></div>
              </div>

              {/* Customer retention card */}
              <div className="retention-card">
                <h3>Increase Customer Retention by 85%</h3>
                <p>AI Summarised Reports</p>
                <div className="chart-placeholder">
                  <div className="chart-line"></div>
                </div>
              </div>

              {/* Emma Owens video card */}
              <div className="video-card">
                <div className="video-thumbnail">
                  <div className="play-button">▶</div>
                </div>
                <div className="video-info">
                  <h4>Emma Owens</h4>
                  <p>Lead Project Director</p>
                </div>
              </div>

              {/* Collaborate card */}
              <div className="collaborate-card">
                <h3>Collaborate</h3>
                <p>Invite people</p>
                <div className="avatar-group">
                  <div className="avatar">👤</div>
                  <div className="avatar">👤</div>
                  <div className="avatar">👤</div>
                  <div className="avatar">+</div>
                </div>
              </div>

              {/* Schedule Posts card */}
              <div className="schedule-card">
                <h3>Schedule Posts</h3>
                <p>Advanced Content Calendar</p>
                <div className="calendar-icon">📅</div>
                <div className="content-preview">
                  <div className="preview-item"></div>
                  <div className="preview-item"></div>
                  <div className="preview-item"></div>
                </div>
              </div>

              {/* Integrations card */}
              <div className="integrations-card">
                <h3>Integrations</h3>
                <p>Connect with your favourite apps</p>
                <div className="app-logos">
                  <div className="app-logo">📦</div>
                  <div className="app-logo">📁</div>
                  <div className="app-logo">💬</div>
                </div>
              </div>
            </div>
          </section>

          {/* For you section */}
          <section className="for-you-section">
            <div className="section-header">
              <h2 className="section-title">⭐ For you</h2>
              <a className="view-all" href="#">View all templates →</a>
            </div>
            <div className="for-you-grid">
              <div className="template-card">
                <div className="template-preview web-pages"></div>
                <h3>Web Pages</h3>
                <p>Good products deserves good websites.</p>
              </div>
              <div className="template-card">
                <div className="template-preview presentations"></div>
                <h3>Presentations</h3>
                <p>Easily edit our animated templates.</p>
              </div>
              <div className="template-card">
                <div className="template-preview social-media"></div>
                <h3>Social Media</h3>
                <p>Everything you need for socials.</p>
              </div>
              <div className="template-card">
                <div className="template-preview sales-pitch"></div>
                <h3>Sales Pitch</h3>
                <p>Turn your dreams into reality.</p>
              </div>
            </div>
          </section>

          {/* Recents section */}
          <section className="recents-section">
            <div className="section-header">
              <h2 className="section-title">🕒 Recents</h2>
              <a className="view-all" href="#">See in projects →</a>
            </div>
            <div className="recents-grid">
              <div className="recent-item">
                <div className="recent-preview document">
                  <div className="document-icon">📄</div>
                </div>
                <div className="recent-info">
                  <h4>Document</h4>
                  <p>Mark - May 14, 2025</p>
                </div>
              </div>
              <div className="recent-item">
                <div className="recent-preview web-page">
                  <div className="status-badge updating">Updating...</div>
                </div>
                <div className="recent-info">
                  <h4>Web Pages</h4>
                  <p>Mark - May 14, 2025</p>
                </div>
              </div>
              <div className="recent-item">
                <div className="recent-preview video">
                  <div className="play-button">▶</div>
                </div>
                <div className="recent-info">
                  <h4>60 Second Cut</h4>
                  <p>Caroline - May 14, 2025</p>
                </div>
              </div>
              <div className="recent-item">
                <div className="recent-preview web-page-live">
                  <div className="status-badge live">Live</div>
                </div>
                <div className="recent-info">
                  <h4>Web Pages</h4>
                  <p>Mark - May 14, 2025</p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;