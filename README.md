# Responsive Card Design

A mobile-first responsive card design converted from Figma using vanilla HTML and CSS. The design features a clean, modern interface with proper responsive breakpoints.

## Features

- **Mobile-First Design**: Built with mobile-first responsive design principles
- **Pure CSS**: No frameworks or libraries - just vanilla HTML and CSS
- **Responsive Breakpoints**: 
  - Mobile: 320px - 788px (fluid width)
  - Tablet: 789px - 1279px  
  - Desktop: 1280px+ (1600px max-width)
- **CSS Variables**: Consistent theming with CSS custom properties
- **Interactive Elements**: Hover effects and button interactions
- **SVG Integration**: Custom SVG icon with proper scaling

## Design Specifications

### Colors
- Background: `#0E1316`
- Panel Background: `#171e20`
- Card Footer Background: `#13191b`
- Primary Color: `#00c6ff`
- Text Color: `#ffffff`
- Description Color: `#878787`
- Stroke Color: `#2e373a`

### Typography
- Font Family: Consolas (monospace)
- H1: 109px/100px (mobile), 120px/110px (large desktop)
- Subtitle: 30px/100px (mobile), 32px/110px (large desktop)
- Description: 18px/29px
- CTA Text: 18px/29px

### Spacing
- Space 0: 0px
- Space 200: 8px
- Space 600: 24px
- Space 1200: 48px

## File Structure

```
responsive-card/
├── index.html          # Main HTML file
├── styles.css          # CSS with responsive design
├── server.py           # Python HTTP server
└── README.md           # This file
```

## Setup and Running

### Option 1: Using Python (Recommended)
```bash
python3 server.py
```
This will automatically open your browser to `http://localhost:8001`

### Option 2: Using Node.js
If you have Node.js installed:
```bash
npx http-server -p 8001
```

### Option 3: Using PHP
If you have PHP installed:
```bash
php -S localhost:8001
```

### Option 4: Direct File Opening
Simply open `index.html` in your browser

## Responsive Behavior

### Mobile (320px - 788px)
- Single column layout
- Stacked content
- Full-width CTA button
- Fluid width with padding
- Optimized for touch interaction

### Tablet (789px - 1279px)
- SVG and description side-by-side
- Increased padding (48px)
- Custom 38px gap between elements
- Fixed container width (600px)
- Better use of horizontal space

### Desktop (1280px+)
- Side-by-side header and footer
- Horizontal card layout
- CTA button positioned on the right
- Content and CTA side-by-side using justify-between
- Maximum container width (1600px)
- Maintains design consistency across all large screens

## Browser Support

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## Customization

The design can be easily customized by:
- Modifying CSS variables in `:root`
- Adjusting breakpoints in media queries
- Changing colors, typography, or spacing
- Adding new interactive elements

## License

This project is open source and available under the MIT License.
