import React from 'react';
import { Globe } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <header className="header">
        <div className="header-content">
          <div className="header-title">
            <div className="header-brand">
              <Globe size={32} color="#4f46e5" />
              <div>
                <h1>Country Explorer</h1>
                <p className="header-subtitle">Discover countries around the world</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="about-content">
        <div className="about-container">
          <h1 className="about-header">This is the About Page</h1>
          <p className="about-text">Happy exploring</p>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            Powered by REST Countries API | Built with React & MVP Architecture
          </p>
        </div>
      </footer>
    </div>
  );
};

export default About;