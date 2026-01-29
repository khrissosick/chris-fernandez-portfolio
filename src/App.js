import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, Play } from 'lucide-react';
import './App.css';
import HomePage from './components/HomePage';
import PhotographyPage from './components/PhotographyPage';
import VideographyPage from './components/VideographyPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} setLightboxImage={setLightboxImage} />;
      case 'photography':
        return <PhotographyPage setLightboxImage={setLightboxImage} />;
      case 'videography':
        return <VideographyPage />;
      // case 'coding':
      // return <CodingPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} setLightboxImage={setLightboxImage} />;
    }
  };

  return (
    <div className="app">
      <div className="grain-overlay" />

      {/* Navigation */}
      <nav className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="nav-container">
          <button 
            onClick={() => setCurrentPage('home')}
            className="nav-logo"
          >
            CHRIS FERNANDEZ
          </button>
          <div className="nav-links">
            <button onClick={() => setCurrentPage('home')} className="nav-link">
              HOME
            </button>
            <button onClick={() => setCurrentPage('photography')} className="nav-link">
              PHOTOGRAPHY
            </button>
            <button onClick={() => setCurrentPage('videography')} className="nav-link">
              VIDEOGRAPHY
            </button>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <main>
        {renderPage()}
      </main>

      {/* Lightbox */}
      {lightboxImage && (
        <div 
          className="lightbox"
          onClick={() => setLightboxImage(null)}
        >
          <button 
            className="lightbox-close"
            onClick={() => setLightboxImage(null)}
          >
            <X size={32} />
          </button>
          <img 
            src={lightboxImage} 
            alt="Lightbox" 
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default App;
