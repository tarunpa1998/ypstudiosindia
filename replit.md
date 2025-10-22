# YP Studios - Wedding Photography Website

## Project Overview
A modern, aesthetically pleasing React.js website for YP Studios, an Indian wedding photography studio. The website features beautiful animations, SEO optimization, and multiple pages showcasing the studio's portfolio and services.

## Recent Changes
- **2025-01-22**: Initial project setup with complete frontend implementation
  - Implemented all 4 main pages (Home, Portfolio, About, Contact)
  - Added theme toggle for light/dark mode with persistence
  - Integrated Framer Motion for smooth animations
  - Added image lightbox for portfolio viewing
  - Implemented floating chatbot with FAQ
  - Set up SEO with React Helmet
  - Configured design system with Playfair Display, Inter, and Cormorant Garamond fonts

## Project Architecture

### Tech Stack
- **Frontend**: React 18.3.1 with TypeScript, Vite
- **Routing**: Wouter
- **Styling**: Tailwind CSS with shadcn/ui components
- **Animations**: Framer Motion
- **State Management**: React Context API (theme), TanStack Query (data fetching)
- **Forms**: React Hook Form with Zod validation
- **Image Lightbox**: Yet Another React Lightbox
- **SEO**: React Helmet Async
- **Icons**: Lucide React, React Icons (for social media)

### Key Features Implemented

#### 1. Multi-Page Navigation
- Home: Hero section with video, featured work, testimonials, CTA
- Portfolio: Three viewing styles (couple-focused, masonry grid, bride/groom sections)
- About: Studio story, team profiles, statistics
- Contact: Form with validation, interactive map, click-to-call/email/WhatsApp

#### 2. Theme System
- Light and dark mode toggle
- Persistent theme selection via localStorage
- Smooth transitions between themes
- Design tokens configured in index.css

#### 3. Portfolio Features
- **Style 1 - Couple Focused**: Gallery cards with couple names, click to view portfolio
- **Style 2 - Masonry Grid**: All images in responsive masonry layout
- **Style 3 - Bride/Groom Sections**: Tabbed interface to separate categories
- Image lightbox for full-screen viewing with navigation

#### 4. Interactive Components
- Floating chatbot with predefined FAQ
- Animated scroll effects using Framer Motion
- Hover effects and transitions on all interactive elements
- Mobile-responsive navigation with slide-in menu

#### 5. Contact Page
- Validated contact form (name, email, phone, wedding date, message)
- Embedded Google Maps for studio location
- Quick contact options: WhatsApp, Instagram, Facebook
- Click-to-call phone numbers
- Click-to-email functionality

#### 6. SEO Optimization
- Unique meta titles and descriptions for each page
- Open Graph tags for social sharing
- Semantic HTML structure
- Lazy loading for images

### Design System

#### Colors (Wedding Photography Theme)
- **Primary**: Rose/Burgundy (#345 65% 55% in light mode)
- **Background**: Warm whites and deep charcoals
- **Typography**: Foreground colors with hierarchy (primary, secondary, muted)

#### Fonts
- **Headings**: Playfair Display (serif, elegant)
- **Body**: Inter (sans-serif, readable)
- **Accent**: Cormorant Garamond (for couple names, special text)
- **Mono**: JetBrains Mono (code/technical)

#### Spacing
- Consistent spacing scale: 2, 4, 8, 12, 16, 20, 24, 32
- Section padding: py-24 to py-32
- Container: max-w-7xl with responsive padding

### File Structure
```
client/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn components
│   │   ├── Navigation.tsx   # Main navigation with theme toggle
│   │   ├── Footer.tsx       # Site footer
│   │   └── Chatbot.tsx      # Floating FAQ chatbot
│   ├── contexts/
│   │   └── ThemeContext.tsx # Light/dark theme provider
│   ├── pages/
│   │   ├── Home.tsx         # Landing page
│   │   ├── Portfolio.tsx    # Portfolio with 3 viewing styles
│   │   ├── About.tsx        # Studio & team information
│   │   ├── Contact.tsx      # Contact form & info
│   │   └── not-found.tsx    # 404 page
│   ├── App.tsx              # Main app with routing
│   ├── index.css            # Global styles & design tokens
│   └── main.tsx             # Entry point
├── index.html
shared/
└── schema.ts                # Data models for portfolio, team, testimonials, contact
server/
├── routes.ts                # API routes (to be implemented)
└── storage.ts               # Data storage interface (to be implemented)
```

## User Preferences
- Modern, elegant design with focus on photography
- Warm color palette suitable for wedding photography
- Smooth animations and transitions
- Mobile-first responsive design
- Professional yet approachable aesthetic

## Development Guidelines
- Follow design_guidelines.md for all UI implementations
- Use shadcn components consistently
- Implement proper TypeScript types from shared/schema.ts
- Add data-testid attributes to all interactive elements
- Ensure accessibility (ARIA labels, keyboard navigation)
- Optimize images with lazy loading

## Next Steps
1. Backend API implementation for contact form submission
2. Portfolio data management via JSON or database
3. Integration of frontend with backend APIs
4. Testing and QA
5. Performance optimization
6. Deployment preparation

## Asset Management
- Wedding photos stored in attached_assets/stock_images/
- Images imported using @assets alias in Vite
- Placeholder images from stock photo libraries
- Ready for client to replace with actual wedding photography

## Known Technical Notes
- Using embedded Google Maps iframe (react-leaflet has React 19 dependency conflict)
- Lightbox library: yet-another-react-lightbox (modern, lightweight)
- Theme persistence via localStorage with key "yp-studios-theme"
- All forms use React Hook Form with Zod validation schemas

## Performance Considerations
- Lazy loading for all non-hero images
- Code splitting by route with React.lazy (future enhancement)
- Framer Motion animations optimized with once: true for scroll triggers
- Responsive images with proper aspect ratios
- Minimal bundle size with tree-shaking

## Accessibility Features
- Semantic HTML throughout
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus states on all interactive elements
- Sufficient color contrast ratios
- Alt text on all images
