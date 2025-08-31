# Design Flow Media - Creative Digital Agency Website

A modern, feature-rich website built with React, showcasing Design Flow Media's creative digital agency services. This website demonstrates advanced web development capabilities including 3D graphics, interactive maps, and modern animations.

## ✨ Features

### 🚗 3D Interactive Car Model
- Rotating 3D car model built with Three.js and React Three Fiber
- Interactive camera controls with OrbitControls
- Realistic lighting and materials
- Responsive 3D container with glass morphism effects

### 🗺️ Interactive Map
- Leaflet.js integration for location display
- Custom map markers and popups
- Responsive map container
- Office location with contact information

### 🎨 Modern Design & Animations
- Framer Motion for smooth animations
- CSS Grid and Flexbox for responsive layouts
- Glass morphism and gradient effects
- Smooth scrolling and parallax effects

### 📱 Responsive Design
- Mobile-first approach
- Touch-friendly interactions
- Optimized for all device sizes
- Progressive Web App features

### 📧 Contact Form
- Comprehensive project inquiry form
- Form validation and submission handling
- Success/error state management
- Professional email addresses (@designflowmedia.com)

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **3D Graphics**: Three.js, React Three Fiber, React Three Drei
- **Maps**: Leaflet.js, React Leaflet
- **Animations**: Framer Motion
- **Styling**: CSS3 with CSS Variables and Grid/Flexbox
- **Build Tool**: Create React App
- **Package Manager**: npm

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd design-flow-media
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section with 3D car
│   ├── Services.tsx    # Services showcase
│   ├── Expertise.tsx   # Skills and expertise
│   ├── Portfolio.tsx   # Project portfolio
│   ├── About.tsx       # Company information
│   ├── Contact.tsx     # Contact form and map
│   ├── Footer.tsx      # Site footer
│   └── LoadingScreen.tsx # Loading animation
├── App.tsx             # Main app component
├── index.tsx           # App entry point
├── index.css           # Global styles
└── App.css             # App-specific styles
```

## 🎯 Key Components

### Hero Section
- 3D rotating car model
- Animated statistics
- Call-to-action buttons
- Particle effects and gradients

### Services Section
- Service cards with hover effects
- Feature lists for each service
- Responsive grid layout

### Portfolio Section
- Filterable project showcase
- Project modals with details
- Technology tags
- Responsive image grid

### Contact Section
- Interactive map with Leaflet
- Comprehensive contact form
- Contact information display
- Social media links

## 🎨 Design System

### Color Palette
- **Primary**: #6366f1 (Indigo)
- **Secondary**: #f59e0b (Amber)
- **Accent**: #10b981 (Emerald)
- **Dark**: #1f2937
- **Light**: #f9fafb

### Typography
- **Headings**: Space Grotesk (Modern, geometric)
- **Body**: Inter (Clean, readable)

### Animations
- Fade-in effects on scroll
- Hover animations
- Smooth transitions
- Staggered animations

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Customization

### Updating Content
- Modify component data in respective component files
- Update contact information in Contact.tsx
- Change services in Services.tsx
- Modify portfolio projects in Portfolio.tsx

### Styling
- CSS variables in `src/index.css`
- Component-specific styles in individual CSS files
- Responsive design utilities available

### 3D Model
- Replace car model in `Hero.tsx` with your own 3D assets
- Adjust lighting and camera settings
- Modify materials and textures

## 🚀 Deployment

### Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `build`

### Vercel
1. Import your GitHub repository
2. Vercel will auto-detect React settings
3. Deploy with default configuration

### Traditional Hosting
1. Run `npm run build`
2. Upload `build` folder contents to your web server
3. Configure server for SPA routing

## 📧 Contact Information

- **General Inquiries**: hello@designflowmedia.com
- **Project Inquiries**: projects@designflowmedia.com
- **Phone**: +1 (555) 123-4567
- **Office**: 123 Creative Street, Design District, NY 10001

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Three.js community for 3D graphics support
- Framer Motion for animation capabilities
- Leaflet.js for mapping functionality
- React community for the excellent framework

---

**Design Flow Media** - Creating Digital Magic Since 2019 ✨

