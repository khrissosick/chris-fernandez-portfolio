import React from 'react';
import { Play } from 'lucide-react';
import './HomePage.css';

function HomePage({ setCurrentPage, setLightboxImage }) {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg" />
        <div className="hero-gradient" />
        
        <div className="hero-content fade-in">
          <h1 className="hero-title font-display gradient-text">
            CHRIS FERNANDEZ
          </h1>
          <p className="hero-subtitle font-body">
            Visual Storyteller / Photographer / Videographer
          </p>
          <div className="hero-buttons">
            <button 
              onClick={() => setCurrentPage('photography')}
              className="hero-button font-display"
            >
              VIEW WORK
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="about-container">
          <h2 className="about-title font-display fade-in stagger-1">ABOUT</h2>
          <div className="about-grid">
            <div className="about-image-container fade-in stagger-2">
              <div className="about-image-bg">
                <div className="about-image-circle" />
              </div>
              <div className="about-image-text font-display">
                <img src="https://www.dropbox.com/scl/fi/r863il31mlew41mhp7s96/ChrisFernandez.jpg?rlkey=kpj7te5sdsbqf5w7z6sxexgwd&st=ab1f7c28&dl=1" alt="Chris Fernandez Headshot" width="100%"></img>
              </div>
            </div>
            <div className="about-text font-body fade-in stagger-3">
              <p className="about-paragraph">
                With <span className="about-highlight">3 years of experience</span> as a freelance photographer and videographer, 
                I specialize in capturing the raw energy and authentic moments that define South Florida's creative scene.
              </p>
              <p className="about-paragraph">
                My work spans collaborations with <span className="about-highlight">Independent Artists</span> across the region, 
                bringing their visions to life through dynamic visual storytelling. As a key creative at{' '}
                <span className="about-highlight">Enigma Labs AudioVisual Agency</span>, I've honed my craft in both 
                photography and videography, creating content that resonates and inspires.
              </p>
              <p className="about-paragraph">
                From intimate portraits to high-energy event coverage, music videos to studio sessions, 
                I approach each project with the same commitment: to tell your story with authenticity, 
                artistry, and impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Photography Preview */}
      <section className="preview-section">
        <div className="preview-container">
          <div className="preview-header">
            <h2 className="preview-title font-display fade-in">PHOTOGRAPHY</h2>
            <button 
              onClick={() => setCurrentPage('photography')}
              className="preview-link font-display nav-link"
            >
              VIEW ALL →
            </button>
          </div>
          <div className="preview-grid">
            {[
              { 
                title: 'Events', 
                bg: 'linear-gradient(135deg, #581c87 0%, #831843 100%)',
                image: 'https://www.dropbox.com/scl/fi/3y2r5fb097c3ex8ex7ndx/unsin-gabi.png?rlkey=2qpchqwu9z2xo93b3cmlq915i&st=22advhkj&dl=1'
              },
              { 
                title: 'Portraits', 
                bg: 'linear-gradient(135deg, #1e3a8a 0%, #0e7490 100%)',
                image: 'https://www.dropbox.com/scl/fi/801wpbk6osto61wk6qc1z/IMG_4531.jpg?rlkey=m4ei6thtb2mrj619jc373dqzf&st=wn2qo1oo&dl=1'
              },
              { 
                title: 'Studio', 
                bg: 'linear-gradient(135deg, #9a3412 0%, #991b1b 100%)',
                image: 'https://www.dropbox.com/scl/fi/ei1ose713zm9apvezkspm/DSC07432.jpg?rlkey=vzx253yh9ackzfl39k92mk1dc&st=i7pwqzku&dl=1'
              }
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPage('photography')}
                className={`preview-card image-container hover-lift fade-in stagger-${idx + 1}`}
                style={{ background: item.bg }}
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="preview-card-image"
                />
                <div className="image-overlay" />
                <div className="preview-card-content">
                  <h3 className="preview-card-title font-display">
                    {item.title.toUpperCase()}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Videography Preview */}
      <section className="preview-section preview-section-dark">
        <div className="preview-container">
          <div className="preview-header">
            <h2 className="preview-title font-display fade-in">VIDEOGRAPHY</h2>
            <button 
              onClick={() => setCurrentPage('videography')}
              className="preview-link font-display nav-link"
            >
              VIEW ALL →
            </button>
          </div>
          <div className="preview-grid preview-grid-videography">
            {[
              { 
                title: 'Events', 
                bg: 'linear-gradient(135deg, #115e59 0%, #166534 100%)',
                image: 'https://www.dropbox.com/scl/fi/aqjycr0hu08hgpfaed8i2/sabi.png?rlkey=jg8yv3nsqyhb5bu8gocqje47a&st=dayj7b24&dl=1'
              },
              { 
                title: 'Music Videos', 
                bg: 'linear-gradient(135deg, #4c1d95 0%, #6b21a8 100%)',
                image: 'https://www.dropbox.com/scl/fi/4p96bzdk0u39hn6r2rtvx/thumbnail-UP.jpg?rlkey=o9aluzd0urj9yuttktz97p2kj&st=i5eaur9i&dl=1'
              }
            ].map((item, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPage('videography')}
                className={`preview-card preview-card-video image-container hover-lift fade-in stagger-${idx + 1}`}
                style={{ background: item.bg }}
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="preview-card-image"
                />
                <div className="image-overlay" />
                <div className="preview-card-play">
                  <Play size={64} />
                </div>
                <div className="preview-card-content preview-card-content-bottom">
                  <h3 className="preview-card-title font-display">
                    {item.title.toUpperCase()}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <p className="footer-text font-body">
            © 2026 Chris Fernandez. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
