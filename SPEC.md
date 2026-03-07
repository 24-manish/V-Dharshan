# Dharshan V - CA Final Candidate Portfolio Website

## Project Overview
- **Project Name**: Dharshan V Portfolio
- **Type**: Professional Portfolio Website (Single Page Application)
- **Core Functionality**: Showcase professional background, services, experience, and contact information for a CA Final candidate
- **Target Users**: Potential clients, employers, and professional networking contacts

## Tech Stack
- React 18 with Vite
- Tailwind CSS
- Framer Motion (animations)
- React Icons (iconography)
- React Hook Form (form handling)
- React Helmet (SEO)
- Lucide React (additional icons)

## UI/UX Specification

### Color Palette
- **Primary**: #0F172A (Dark Navy)
- **Secondary**: #1E293B
- **Accent**: #0EA5E9 (Professional Blue)
- **Background**: #F8FAFC
- **Text Primary**: #111827
- **Text Secondary**: #6B7280
- **White**: #FFFFFF

### Typography
- **Headings**: Inter (Google Fonts)
- **Body**: Inter (Google Fonts)
- **Font Sizes**:
  - Hero Name: 4rem (64px)
  - Section Titles: 2.5rem (40px)
  - Subsection: 1.5rem (24px)
  - Body: 1rem (16px)
  - Small: 0.875rem (14px)

### Layout Structure
- Max Width: 1280px (container)
- Sections: Full width with contained content
- Spacing: 80px between sections (desktop), 40px (mobile)

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Visual Effects
- Card shadows: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
- Hover transitions: 300ms ease
- Scroll animations: Fade in up with Framer Motion
- Card hover: Scale 1.02 with shadow increase

## Component Specifications

### 1. Navbar
- Sticky position with backdrop blur
- Logo: "Dharshan V" with accent color
- Links: Home, About, Services, Experience, Skills, Achievements, Contact
- Mobile: Hamburger menu with slide-in drawer
- Active link: Accent color underline

### 2. Hero Section
- Full viewport height (100vh)
- Centered content
- Name: Dharshan V (Large, bold)
- Title: CA Final Candidate | Audit, Taxation & Financial Advisory
- Tagline: Brief professional summary
- CTA Buttons: "Contact Me" (Primary), "View Services" (Outline)
- Background: Gradient overlay on subtle pattern

### 3. About Section
- Two column layout (Image + Text)
- Professional summary
- Key highlights with icons

### 4. Services Section
- Grid: 2 columns (desktop), 1 column (mobile)
- Card components with:
  - Icon (colored)
  - Title
  - Description
  - Hover animation

### 5. Experience Section
- Vertical timeline layout
- Company name, role, duration, location
- Bullet points for responsibilities

### 6. Education Section
- Card layout for each qualification
- Institution, degree, marks/grade, year

### 7. Skills Section
- Three categories: Technical Tools, Financial Skills, Business Skills
- Animated progress bars or skill tags
- Grid layout

### 8. Achievements Section
- Card grid layout
- Icon + Title + Description
- Hover effects

### 9. Contact Section
- Two columns: Form + Contact Info
- Form fields: Name, Email, Message
- Submit button with loading state
- Contact details with icons

### 10. Footer
- Dark background (Primary color)
- Logo, tagline, quick links
- Social links
- Copyright

## Functionality Specification

### Navigation
- Smooth scroll to sections
- Active section highlighting
- Mobile menu toggle

### Animations
- Page load: Staggered fade-in
- Scroll: Elements fade in when visible
- Hover: Scale and shadow transitions

### Form Handling
- React Hook Form validation
- Required fields: Name, Email, Message
- Email format validation
- Success/Error feedback
- Integration ready for EmailJS/Formspree

### SEO
- React Helmet for meta tags
- Proper heading hierarchy
- Alt text for images
- Semantic HTML

## Acceptance Criteria

### Visual Checkpoints
- [ ] Professional, corporate aesthetic
- [ ] Consistent color scheme throughout
- [ ] Proper typography hierarchy
- [ ] Responsive on all breakpoints
- [ ] Smooth animations
- [ ] Clean card designs

### Functional Checkpoints
- [ ] All navigation links work
- [ ] Mobile menu functions correctly
- [ ] Form validates inputs
- [ ] Smooth scroll behavior
- [ ] Page loads under 2 seconds

### Content Verification
- [ ] All sections present
- [ ] Accurate professional information
- [ ] Complete service descriptions
- [ ] Correct experience timeline
- [ ] Proper education details

## File Structure
```
/portfolio
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Skills.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   └── assets/
│       └── (images if needed)
```

