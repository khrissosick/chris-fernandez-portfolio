import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Carousel.css';

function Carousel({ images, setLightboxImage }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const visibleImages = [];
  for (let i = 0; i < 3; i++) {
    const index = (currentIndex + i) % images.length;
    visibleImages.push(images[index]);
  }

  return (
    <div className="carousel-container">
      <div className="carousel-track">
        <div className="carousel-grid">
          {visibleImages.map((image, idx) => (
            <button
              key={idx}
              onClick={() => setLightboxImage(image)}
              className="carousel-item image-container hover-lift"
            >
              <img 
                src={image} 
                alt={`Gallery ${idx + 1}`}
                className="carousel-image"
              />
              <div className="image-overlay" />
            </button>
          ))}
        </div>
      </div>
      
      <button 
        onClick={prev}
        className="carousel-button carousel-button-prev"
      >
        <ChevronLeft size={32} />
      </button>
      <button 
        onClick={next}
        className="carousel-button carousel-button-next"
      >
        <ChevronRight size={32} />
      </button>
      
      <div className="carousel-dots">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`carousel-dot ${idx === currentIndex ? 'carousel-dot-active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;
