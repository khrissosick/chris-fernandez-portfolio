import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './VideoCarousel.css';

function VideoCarousel({ videos }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % videos.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  const visibleVideos = [];
  for (let i = 0; i < 2; i++) {
    const index = (currentIndex + i) % videos.length;
    visibleVideos.push(videos[index]);
  }

  return (
    <div className="carousel-container">
      <div className="carousel-track">
        <div className="video-carousel-grid">
          {visibleVideos.map((video, idx) => (
            <div
              key={idx}
              className="video-carousel-item hover-lift"
            >
              <iframe
                src={video}
                className="video-carousel-iframe"
                title={`Video ${idx + 1}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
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
        {videos.map((_, idx) => (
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

export default VideoCarousel;
