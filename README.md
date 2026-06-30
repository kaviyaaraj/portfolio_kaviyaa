# Portfolio - Component-Based Structure

## 📁 Project Structure

```
portfolio/
├── index.html                 # Main entry point
├── css/
│   └── styles.css            # All styles (tokens, animations, responsive)
├── js/
│   └── script.js             # All JavaScript (events, interactions, form)
└── components/               # Reusable HTML component files
    ├── nav.html              # Navigation & mobile menu
    ├── hero.html             # Hero section with avatar & intro
    ├── about.html            # About section with stats
    ├── education.html        # Education timeline
    ├── skills.html           # Skills & tech stack cards
    ├── projects.html         # Featured projects showcase
    ├── experience.html       # Internship experience
    ├── coding.html           # Competitive programming profiles
    ├── certifications.html   # Certifications grid
    ├── contact.html          # Contact form & info
    └── footer.html           # Footer with links
```

## 🎯 Component Descriptions

### Navigation (`components/nav.html`)
- Fixed navigation bar with logo
- Responsive nav links
- Theme toggle button
- Hamburger menu for mobile

### Hero (`components/hero.html`)
- Main landing section with gradient text
- Typing effect showing different roles
- Avatar ring with KR initials
- Mini stats (problems solved, projects, certifications, technologies)
- CTA buttons and social links

### About (`components/about.html`)
- Introduction with passion statement
- Background story and journey
- Key achievements as bullet list
- Big stats cards for key metrics

### Education (`components/education.html`)
- Timeline view with animated dots
- Three education levels
- School names, years, and achievements
- Color-coded scores (cyan, green)

### Skills (`components/skills.html`)
- 6 skill category cards
- Tech chips with hover effects
- Categories: Web Dev, Languages, Databases, Frameworks, Core Concepts, Security

### Projects (`components/projects.html`)
- 2 featured project cards
- Project icon, title, description
- Tech stack tags (purple)
- Feature tags (green)
- Hover animations with gradient bar

### Experience (`components/experience.html`)
- Company name and date
- Job role (purple text)
- Bullet points of achievements
- Tech stack chips

### Coding (`components/coding.html`)
- 3 competitive programming platforms
- Platform icons and ratings
- Consistent performer info

### Certifications (`components/certifications.html`)
- Certificate grid with icons
- Certificate name and issuer
- Year of completion

### Contact (`components/contact.html`)
- Left: Contact information (email, phone, LinkedIn, location)
- Right: Contact form with validation
- Form fields: name, email, subject, message

### Footer (`components/footer.html`)
- Social media links
- Navigation links
- Copyright info with gradient name

## 🎨 CSS Organization

**Color Tokens:**
- Dark theme and light theme variables
- Gradients for glowing effects
- Custom color palette (cyan, violet, green)

**Key Sections:**
- Progress bar
- Navigation styles
- Hero section animations (drift, pulse, blink)
- Button styles (glow, ghost)
- Card components (hover, shadow effects)
- Form inputs with focus states
- Responsive breakpoints (900px, 600px)

## ⚙️ JavaScript Features

- **Progress bar**: Scrolling animation
- **Theme toggle**: Dark/light mode with localStorage persistence
- **Hamburger menu**: Mobile menu toggle
- **Typing effect**: Animated role switching
- **Counter animation**: Scrolling trigger for number animations
- **Intersection Observer**: Fade-in animations when scrolling
- **Contact form**: Validation and mailto generation

## 🚀 How to Use

1. **Open in browser**: Simply open `index.html` in your browser
2. **Theme toggle**: Click the moon/sun icon in navigation
3. **Mobile menu**: Click hamburger icon on mobile devices
4. **Navigation**: Click section links to scroll smoothly
5. **Contact form**: Fill all fields and submit to send email

## 🔧 Customization

### Update Content
- Edit sections directly in `index.html`
- Or replace individual component files in `components/`

### Change Colors
- Update CSS variables in `css/styles.css` (lines 2-35)
- Dark theme: `:root[data-theme="dark"]`
- Light theme: `:root[data-theme="light"]`

### Modify Scripts
- Edit functionality in `js/script.js`
- Add new features or event listeners

### Add New Components
1. Create new HTML section
2. Add related CSS to `css/styles.css`
3. Add related JS to `js/script.js` if needed

## 📱 Responsive Design

- Desktop: Full layout with 2-column grids
- Tablet (900px): Single column, centered content
- Mobile (600px): Optimized spacing and grid layouts

## 🌟 Features Included

✅ Smooth scrolling navigation  
✅ Dark/Light theme toggle  
✅ Responsive mobile menu  
✅ Typing animation for roles  
✅ Counter animations on scroll  
✅ Fade-in effects when scrolling  
✅ Contact form with validation  
✅ Social media links  
✅ Performance optimized CSS  
✅ Accessible HTML structure  

## 📝 License

© 2025 Kaviyaa R. All rights reserved.
