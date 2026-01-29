# Chris Fernandez Portfolio
portfolio website for photographer and videographer Chris Fernandez.

## Installation

1. Navigate to the project directory:
```bash
cd chris-fernandez-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open in your browser at [http://localhost:3000](http://localhost:3000).

## Build for Production

To create a production build:

```bash
npm run build
```

This creates an optimized build in the `build` folder ready for deployment.

## Project Structure

```
chris-fernandez-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── HomePage.js
│   │   ├── HomePage.css
│   │   ├── PhotographyPage.js
│   │   ├── PhotographyPage.css
│   │   ├── VideographyPage.js
│   │   ├── VideographyPage.css
│   │   ├── Carousel.js
│   │   ├── Carousel.css
│   │   ├── VideoCarousel.js
│   │   └── VideoCarousel.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Customization

### Replace Placeholder Content

1. **Images**: Replace the Unsplash placeholder URLs in the component files with actual portfolio images
2. **Videos**: Update the YouTube embed URLs in `VideographyPage.js` with real video content
3. **About Text**: Modify the about section in `HomePage.js` to reflect actual biography
4. **Contact Info**: Add contact information or social media links as needed

### Styling

- Main colors and typography are defined in `App.css` and `index.css`
- Component-specific styles are in their respective CSS files
- Font families can be changed in the Google Fonts import in `index.css`

## Technologies Used

- React 18
- Lucide React (for icons)
- CSS3 with custom animations
- Google Fonts (Bebas Neue & Crimson Pro)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2026 Chris Fernandez. All rights reserved.
