import React from 'react';
import { Globe } from 'lucide-react';
import './Map.css';

const Map = () => {
  return (
    <div className="map-page">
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

      <main className="map-content">
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7932.738327833259!2d106.85990174126653!3d-6.214949675091929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f481d45990d3%3A0x751dc87539dab423!2sJatinegara%20Fish%20Market!5e0!3m2!1sen!2sid!4v1765505620717!5m2!1sen!2sid"
            className="map-iframe"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps"
          />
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

export default Map;