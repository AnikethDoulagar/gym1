# Fitness Rewired - Complete Project Documentation

## Project Overview
**Fitness Rewired** - Premium Performance Ecosystem
A 10-page responsive website for a premium fitness brand with 3D interactions, modern design, and conversion-focused architecture.

---

## Tech Stack
- **HTML5** - Semantic markup, accessibility compliant
- **CSS3** - Custom properties, Flexbox/Grid, 3D transforms, animations
- **Vanilla JavaScript** - ES6 modules, IntersectionObserver, 3D carousel logic
- **Google Fonts** - Anton (display), Barlow Condensed (body)
- **No frameworks/build tools** - Zero dependencies, runs directly in browser

---

## File Structure
```
/Users/anikethdoulagar/fitness-rewired/
├── index.html              # Homepage with 3D hero stack
├── philosophy.html         # Brand philosophy & methodology
├── programs.html           # 3-tier program comparison
├── transformations.html    # Case studies & testimonials
├── founders.html           # Archana & Minansha bios
├── membership.html         # Community benefits & tiers
├── blog.html               # Insights/articles archive
├── contact.html            # Contact form + FAQ
├── checkout.html           # 3-step payment flow
├── landing.html            # Ad-funnel landing page
├── shared/
│   ├── styles.css          # Complete design system (692 lines)
│   └── app.js              # All interactive logic (403 lines)
├── images/
│   ├── hero-1.jpeg         # Homepage stack layer 1 (front)
│   ├── hero-2.jpeg         # Homepage stack layer 2
│   ├── hero-3.jpeg         # Homepage stack layer 3
│   ├── hero-4.jpeg         # Homepage stack layer 4
│   └── hero-5.jpeg         # Homepage stack layer 5 (back)
└── PROJECT_DOCUMENTATION.md
```

---

## Pages Detail

### 1. Homepage (`index.html`)
- **Hero Section**: Split layout - copy left, 3D image stack right
- **3D Image Stack**: 5 images (hero-1 through hero-5) in perspective depth
- **Auto-carousel**: 5-second interval, pauses on hover
- **Dot navigation**: 5 indicators, click to switch
- **Parallax tilt**: Mouse-follow on active image
- **Sections**: Problem → What Is → Three Pillars → Who For → Programs Preview → Founders Preview → CTA

### 2. Philosophy (`philosophy.html`)
- Core problem: Fragmented fitness approach
- Three pillars deep-dive: Body, Breath, Mind
- Multiplier effect visualization (1x → 3x → 10x)
- "What We Don't Do" vs "What We Do" comparison

### 3. Programs (`programs.html`)
- **Comparison table**: 11 features × 3 tiers
- **Foundation**: ₹5,000/mo - Beginners, habit formation
- **Performance**: ₹15,000/3mo - Intermediate, body recomposition
- **Elite**: ₹50,000/6mo - Advanced, total integration
- Monthly breakdowns & 6-month roadmap

### 4. Transformations (`transformations.html`)
- 3 featured case studies (Rahul/Priya/Amit)
- Aggregate metrics: 94% completion, 8.2kg avg, 9.4/10 satisfaction
- 4 testimonials with roles

### 5. Founders (`founders.html`)
- **Archana**: Founder, Les Mills certified, mental/emotional focus
- **Minansha**: Co-founder, IFBB/Amateur Olympia competitor
- Combined approach: Group fitness + competitive precision

### 6. Membership (`membership.html`)
- 6 core benefits with icons
- 30-day journey visualization
- Community features (forum, challenges, Q&A)
- 3 access tiers mirroring programs

### 7. Blog (`blog.html`)
- 4 categories: Training, Nutrition, Breath, Mindset
- 6 article cards with thumbnails
- Newsletter signup form

### 8. Contact (`contact.html`)
- Form: Name, Email, Phone, Interest (dropdown), Message
- Contact cards: WhatsApp, Email, Phone, Location
- 4 FAQ accordion items

### 9. Checkout (`checkout.html`)
- **Step 1**: Program selector (3 cards)
- **Step 2**: Payment form (UPI/Card/NetBanking)
- **Step 3**: Success confirmation
- SessionStorage for program persistence

### 9. Landing (`landing.html`)
- Ad-funnel optimized single page
- Hero: "Stop Starting Over"
- 4-value grid, 3 programs, founders, social proof
- WhatsApp CTA + direct checkout link

---

## Design System (`shared/styles.css`)

### CSS Custom Properties
```css
--bg: #060605;
--bg-raised: #111008;
--accent: #D8FF3E;
--on-accent: #0D1206;
--ink: #F5F3EA;
--ink-muted: #ACA99B;
--line: #221F17;
--skew: -6deg;
--maxw: 1180px;
--font-display: "Anton", "Arial Narrow", sans-serif;
--font-body: "Barlow Condensed", "Arial Narrow", sans-serif;
```

### Key Components
- **Buttons**: `.btn`, `.btn--secondary`, `.btn-3d`
- **Cards**: `.card`, `.card--featured`, `.card-badge`
- **Grid**: `.grid-2`, `.grid-3`, `.grid-4` (responsive)
- **Typography**: `.kicker`, `.section-title`, `.hero-title`
- **Forms**: `.form-group`, `.form-check`
- **Utilities**: Spacing, colors, flexbox, grid, 3D transforms

### 3D Utilities
- Perspective containers: `.perspective-1000`, `.perspective-500`
- Card effects: `.card-3d`, `.card-3d-selected`
- Stack positions: `.stack-pos-0` through `.stack-pos-4`
- Float animation: `.float-3d`
- Reveal animations: `.reveal-3d`, `.stagger-3d`
- Buttons: `.btn-3d`, `.payment-method-3d`
- Orb backgrounds: `.orb-3d`

---

## JavaScript (`shared/app.js`)

### Modules
1. **Navigation Toggle** - Burger menu, mobile close on link click
2. **Scroll Reveal** - IntersectionObserver, `.reveal` → `.is-visible`
3. **Card Tilt** - Mouse-follow 3D tilt on `.card` (desktop only)
4. **Smooth Scroll** - Anchor links with pushState
5. **Program Data** - `FR_PROGRAMS` object (3 programs)
6. **WhatsApp Helper** - `FR.openWhatsApp(message)`
6. **Checkout Helper** - `FR.goToCheckout(programId)` + sessionStorage
7. **Hero Stack 3D** - Auto-play (5s), dots, parallax, auto-pause
8. **Legacy Carousel** - Backup carousel logic

### Key Functions
```javascript
FR.goToCheckout('foundation')  // → checkout.html with program pre-selected
FR.openWhatsApp(message)       // → wa.me link with encoded message
```

---

## 3D Hero Stack Implementation

### HTML Structure
```html
<div class="hero-image-stack perspective-1000" id="heroImageStack">
  <div class="stack-image-3d active stack-pos-0"><img src="images/hero-1.jpeg"></div>
  <div class="stack-image-3d stack-pos-1"><img src="images/hero-2.jpeg"></div>
  <div class="stack-image-3d stack-pos-2"><img src="images/hero-3.jpeg"></div>
  <div class="stack-image-3d stack-pos-3"><img src="images/hero-4.jpeg"></div>
  <div class="stack-image-3d stack-pos-4"><img src="images/hero-5.jpeg"></div>
</div>
<div class="stack-nav-3d">
  <button class="stack-dot-3d active" data-index="0"></button>
  ...
</div>
```

### Stack Positions (CSS)
```css
.stack-pos-0 { transform: translateZ(0) rotateX(0) rotateY(0) scale(1); z-index: 5; }
.stack-pos-1 { transform: translateZ(-60px) translateY(20px) rotateX(5deg) rotateY(-5deg) scale(0.92); z-index: 4; }
.stack-pos-2 { transform: translateZ(-120px) translateY(40px) rotateX(10deg) rotateY(-10deg) scale(0.85); z-index: 3; }
.stack-pos-3 { transform: translateZ(-180px) translateY(60px) rotateX(15deg) rotateY(-15deg) scale(0.78); z-index: 2; }
.stack-pos-4 { transform: translateZ(-240px) translateY(80px) rotateX(20deg) rotateY(-20deg) scale(0.7); z-index: 1; }
```

### Auto-play Logic (5s interval)
```javascript
autoPlayInterval = setInterval(nextImage, 5000);
// Pauses on mouseenter, resumes on mouseleave
// Dot clicks reset timer
// Pauses on prefers-reduced-motion
```

### Parallax Tilt
```javascript
// Mouse move on active image
rotateX = -py * 8;  // vertical
rotateY = px * 8;   // horizontal
translateZ = depth;
```

---

## Images
| File | Size | Use |
|------|------|-----|
| hero-1.jpeg | 90KB | Stack layer 1 (front) |
| hero-2.jpeg | 95KB | Stack layer 2 |
| hero-3.jpeg | 57KB | Stack layer 3 |
| hero-4.jpeg | 115KB | Stack layer 4 |
| hero-5.jpeg | 122KB | Stack layer 5 (back) |

---

## Validation
```bash
npx --yes html-validate *.html
# Result: EXIT=0 (zero errors across all 10 pages)
```

---

## Deployment Notes
- **Static hosting**: Netlify, Vercel, GitHub Pages, any static host
- **No build step**: Direct file serving
- **HTTPS required** for WhatsApp links, payment forms
- **Custom domain**: Configure DNS → hosting provider

---

## GitHub Setup
```bash
cd /Users/anikethdoulagar/fitness-rewired
git init
git add .
git commit -m "Initial commit: Fitness Rewired 10-page site with 3D hero stack"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fitness-rewired.git
git push -u origin main
```

---

## Future Enhancements
- [ ] Add remaining images (founders, transformations, blog) from "images fit" folder
- [ ] Implement real payment gateway (Stripe/Razorpay)
- [ ] Add blog CMS or markdown-based posts
- [ ] User dashboard with progress tracking
- [ ] Multi-language support
- [ ] PWA/offline support
- [ ] Analytics integration (GA4, Hotjar)
- [ ] A/B testing for landing page variants