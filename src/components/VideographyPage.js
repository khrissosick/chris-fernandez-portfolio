import React from 'react';
import VideoCarousel from './VideoCarousel';
import './VideographyPage.css';

function VideographyPage() {
  const categories = [
    {
      title: 'Events',
      videos: [
       
        'https://player.vimeo.com/video/1159595885',
        'https://player.vimeo.com/video/1159596326',
         'https://player.vimeo.com/video/1159595197',
        'https://player.vimeo.com/video/1159597111',
      ]
    },
    {
      title: 'Music Videos',
      videos: [
        'https://www.youtube.com/embed/73bsecH1N2c',
        'https://www.youtube.com/embed/FQyi0U0Hkrg',
        'https://www.youtube.com/embed/Ie1KfxLpxeY',
        'https://www.youtube.com/embed/pEHGHf4OoGs'
      ]
    }
  ];

  return (
    <div className="videography-page">
      <div className="videography-container">
        <h1 className="videography-title font-display fade-in">VIDEOGRAPHY</h1>
        
        {categories.map((category, idx) => (
          <div key={idx} className="videography-category">
            <h2 className="videography-category-title font-display fade-in">
              {category.title.toUpperCase()}
            </h2>
            <VideoCarousel videos={category.videos} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default VideographyPage;
