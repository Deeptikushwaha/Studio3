# Studio 3 - Creative Marketplace

A modern, responsive e-commerce platform for artists and creative professionals. Built with React, Vite, and Tailwind CSS.

## Features

- 🎨 **Modern Design**: Clean, Instagram + Etsy inspired interface
- 🛍️ **E-commerce**: Product browsing, filtering, shopping cart, and checkout
- 📱 **Responsive**: Works perfectly on desktop, tablet, and mobile
- 🎭 **Artist Discovery**: Pinterest-style content discovery and sharing
- 🎨 **Creative Tools**: Post creation and community features
- ⚡ **Fast**: Built with Vite for lightning-fast development and builds

## Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Notifications**: Sonner
- **Rich Text**: React Quill

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Radix UI)
│   ├── discover/       # Discovery page components
│   ├── marketplace/    # Marketplace components
│   ├── AnimatedBackground.jsx
│   └── ModernHeader.jsx
├── pages/              # Main application pages
│   ├── Marketplace.jsx
│   ├── Discover.jsx
│   ├── Layout.jsx
│   └── ...
├── services/           # Data services and mock APIs
│   └── dataService.js
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
└── utils/              # Helper functions
```

## Features Overview

### Marketplace

- Product browsing with advanced filtering
- Shopping cart with localStorage persistence
- Product detail modals with reviews
- Checkout process with form validation
- Responsive grid layouts

### Discover

- Pinterest-style masonry grid
- Post creation with rich text editor
- Search and filtering
- Artist profiles and content sharing

### Design System

- Orange-based color scheme (#ea580c)
- Custom CSS variables
- Animated background elements
- Modern typography with Inter font
- Consistent spacing and components

## Customization

### Colors

The app uses a custom color system defined in `src/index.css`. You can modify the CSS variables to change the color scheme:

```css
:root {
  --color-primary: #ea580c; /* Orange primary */
  --color-background: #ffffff; /* White background */
  --color-foreground: #0a0a0a; /* Dark text */
  /* ... more variables */
}
```

### Adding New Products

Edit `src/services/dataService.js` to add new mock products or integrate with a real API.

### Styling

The app uses Tailwind CSS with custom configuration. Modify `tailwind.config.js` for theme changes.

## Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue on GitHub.
