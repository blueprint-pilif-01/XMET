# XMET Website - Project Plan & Design Document

## 📋 Executive Summary

**Project Name:** XMET Configurator Website  
**Client:** XMET - Garduri și Porți din Aluminiu  
**Primary Goal:** Lead Generation & Conversion  
**Target Action:** Get users to complete the configurator form  
**Timeline:** Immediate deployment ready  
**Tech Stack:** Custom-coded (React + TypeScript, NOT WordPress)

---

## 🎯 Business Objectives

### Primary Goal
Convert website visitors into qualified leads by:
1. Building trust and credibility
2. Showcasing quality and expertise
3. Making the quote request process easy and intuitive

### Key Metrics
- Form completion rate
- Time to complete configurator
- User engagement (scroll depth, time on page)
- Contact form submissions
- Session recordings analysis (Clarity)

---

## 🗺️ Sitemap

```
XMET Configurator Website
│
├── / (Landing Page - One Page Scroll)
│   ├── #home (Hero Section)
│   ├── #gallery (Projects Gallery)
│   ├── #process (Our Process)
│   ├── #testimonials (Client Reviews)
│   └── #contact (CTA Section)
│
└── /configurator (Multi-Step Form)
    ├── Step 1: Model Selection
    ├── Step 2: Dimensions
    ├── Step 3: Products
    ├── Step 4: Color
    ├── Step 5: Contact Info
    └── Success Screen
```

---

## 📄 Page 1: Landing Page (Homepage)

### Design Philosophy
- **Premium & Professional** - Reflects high-quality aluminum products
- **Clean & Modern** - Light theme, glass morphism effects
- **Trust-Building** - Social proof throughout
- **Conversion-Focused** - Clear CTAs at strategic points

### Section Breakdown

#### 1. Header/Navigation
**Purpose:** Brand identity and easy navigation

**Elements:**
- XMET logo (left)
- Navigation menu (center/right):
  - Acasă
  - Galerie
  - Proces
  - Testimoniale
  - Contact
- Primary CTA Button: "Configurator" (prominent, yellow)
- Sticky on scroll with glass morphism effect

**Behavior:**
- Smooth scroll to sections
- Mobile hamburger menu
- Scroll-triggered transparency change

---

#### 2. Hero Section
**Purpose:** Immediate impact, clear value proposition, primary CTA

**Layout:** 2-column (text left, visual right)

**Left Content:**
- Main headline: "Garduri și Porți din Aluminiu"
- Sub-headline: Quality, customization, durability message
- Trust indicators (pills):
  - 🛡️ Garanție 10 ani
  - 🏆 Calitate Premium
  - 🔧 Montaj Profesional
- **Primary CTA:** "Configurează-ți Gardul" (large, yellow button)
- Secondary CTA: "Vezi Proiectele Noastre"

**Right Content:**
- Hero image (premium fence/gate photo)
- Floating stat cards:
  - "500+ Proiecte Finalizate"
  - "100% Satisfacție Client"

**Animations:**
- Fade in from sides
- Floating animation on image
- Animated background gradients
- Scroll indicator (animated mouse)

---

#### 3. Gallery Section
**Purpose:** Build credibility through completed projects

**Layout:** 3-column grid (responsive to 2-col, 1-col)

**Content:**
- Section header with description
- 6+ project cards with:
  - High-quality image
  - Project type badge
  - Location
  - Hover overlay with details
- Trust indicators below:
  - Years of experience
  - Projects completed
  - Client satisfaction
  - 24/7 support

**Features:**
- Hover effects with smooth transitions
- Glass morphism on cards
- Staggered animations on scroll

---

#### 4. Process Section (Servicii Complete)
**Purpose:** Show the simple, professional workflow

**Layout:** 4-step horizontal timeline (responsive to vertical)

**Steps:**
1. **Măsurători**
   - Icon: 📏 Ruler
   - Description: Professional team visits for precise measurements
   
2. **Proiectare**
   - Icon: ✏️ Pencil
   - Description: Custom design matching your needs and style
   
3. **Producție**
   - Icon: ⚙️ Cog
   - Description: Manufacturing in modern workshop with quality materials
   
4. **Montaj**
   - Icon: 🔧 Wrench
   - Description: Professional installation with perfect finish

**Visual Design:**
- Numbered steps (1-4)
- Connecting line between steps
- Gradient colored icons
- Glass morphism cards
- Hover scale effects

---

#### 5. Testimonials Section
**Purpose:** Social proof and trust building

**Layout:** 2-column grid (responsive)

**Content per Testimonial:**
- 5-star rating (visual)
- Quote text (larger font)
- Customer name
- Location
- Date
- Video testimonial button (where available)

**Featured:**
- Overall rating display: "5.0 / 5.0"
- "Based on 500+ reviews"
- 100% recommendations stat
- Years of experience stat

**Design:**
- Quote icon watermark
- Glass morphism cards
- Smooth hover effects
- Video play button with icon

---

#### 6. Final CTA Section
**Purpose:** Last conversion opportunity before footer

**Layout:** 2-column (left: CTA, right: feature cards)

**Left Content:**
- Large headline: "Gata să Transformăm Proprietatea Ta?"
- Description text
- **Primary CTA:** "Configurează Acum" (extra large)
- Contact info:
  - 📞 Phone number
  - 📧 Email
  - 📍 Location

**Right Content:**
- 4 feature cards:
  - 💬 Consultație Gratuită
  - 📋 Ofertă Personalizată
  - ✅ Garanție 10 Ani
  - 🔧 Montaj Profesional

**Design:**
- Vibrant yellow gradient background
- White glass morphism cards
- Animated floating elements
- High contrast for maximum visibility

---

#### 7. Footer
**Purpose:** Additional navigation and legal info

**Content:**
- Logo and company description
- Quick links
- Social media icons (Facebook, Instagram)
- Contact information
- Copyright

---

## 📄 Page 2: Configurator

### Design Philosophy
- **Simple & Intuitive** - No overwhelming choices
- **Visual Progress** - Clear indication of where user is
- **Validation** - Prevent errors before submission
- **Encouraging** - Positive feedback at each step

### User Flow

```
Start
  ↓
Step 1: Model Selection → [4 visual cards]
  ↓
Step 2: Dimensions → [Simple input with helpers]
  ↓
Step 3: Products → [Checkboxes with conditional fields]
  ↓
Step 4: Color → [Visual color picker with preview]
  ↓
Step 5: Contact Info → [Form with validation]
  ↓
Submit → Email to XMET
  ↓
Success Screen → [Confirmation + next steps]
```

---

### Step-by-Step Breakdown

#### Progress Indicator (All Steps)
- Visual progress bar (0-100%)
- Step numbers (1-5) with checkmarks for completed
- Current step highlighted in yellow
- Previous steps marked complete
- Future steps grayed out

#### Navigation Buttons
- "Înapoi" button (left, outline style)
- "Continuă" button (right, primary yellow)
- Final step: "Trimite Cererea" with checkmark icon
- Buttons disabled if required fields empty

---

### Step 1: Model Selection

**Question:** "Selectează Modelul"  
**Description:** "Alege designul care se potrivește cel mai bine"

**Options:** (4 visual cards, 2x2 grid)
1. **Orizontal** - Modern horizontal slats design - 🏠
2. **Vertical** - Classic vertical slats - 🏢
3. **Mixt** - Elegant combination - 🏘️
4. **Perforat** - Modern perforated design - 🏗️

**Interaction:**
- Single selection (radio behavior)
- Selected card: yellow border + checkmark
- Hover: slight scale + shadow
- Large clickable areas

**Validation:** Must select one to continue

---

### Step 2: Dimensions

**Question:** "Dimensiuni"  
**Description:** "Introdu dimensiunile necesare pentru proiectul tău"

**Field:**
- Label: "Lungime Totală Gard (metri)"
- Input: Number field with "m" suffix
- Placeholder: "Ex: 50"
- Helper text: "Aproximativ cât este perimetrul"

**Quick Selections:** (Optional shortcuts)
- Buttons: 20m | 30m | 50m | 100m

**Info Box:**
- Note about professional measurements
- Reassurance that this is an estimate

**Validation:** Must have a positive number

---

### Step 3: Products

**Question:** "Produse Necesare"  
**Description:** "Selectează elementele de care ai nevoie"

**Options:** (Checkboxes, multiple selection allowed)

1. **Panouri de Gard** 🏗️
   - Simple checkbox, no additional fields

2. **Poartă Pietonală** 🚪
   - Checkbox to enable
   - If checked, reveal:
     - Width (m): Input field
     - Height (m): Input field

3. **Poartă Auto** 🚗
   - Checkbox to enable
   - If checked, reveal:
     - Type (radio buttons):
       - ○ Culisantă (slides)
       - ○ Batantă (swings)
       - ○ Autoportantă (no rail)
     - Width (m): Input field
     - Height (m): Input field

**Layout:**
- Each product in a card with glass morphism
- Expandable sections for additional inputs
- Smooth height animations

**Validation:** At least one product must be selected

---

### Step 4: Color Selection

**Question:** "Selectează Culoarea"  
**Description:** "Alege culoarea care se potrivește stilului tău"

**Live Preview:**
- Large visual preview at top
- Shows fence in selected color
- Updates on selection or hover

**Color Options:** (Grid of 6 colors)
1. **Antracit** - Dark gray (#374151)
2. **Negru** - Black (#1F2937)
3. **Alb** - White (#F3F4F6)
4. **Maro** - Brown (#92400E)
5. **Verde** - Green (#065F46)
6. **Gri** - Gray (#6B7280)

**Each Color Card:**
- Large color swatch
- Color name
- Description
- Selected: yellow border + checkmark
- Hover: preview in main visual

**Info Box:**
- Note about custom RAL colors available

**Validation:** Must select one color

---

### Step 5: Contact Information

**Question:** "Informații de Contact"  
**Description:** "Completează datele pentru a primi oferta"

**Fields:** (All required, marked with *)
1. **Nume Complet** 👤
   - Text input
   - Placeholder: "Ex: Ion Popescu"

2. **Telefon** 📞
   - Tel input
   - Placeholder: "Ex: 0712345678"
   - Format validation

3. **Email** 📧
   - Email input
   - Placeholder: "Ex: ion.popescu@email.com"
   - Email format validation

4. **Oraș / Locație** 📍
   - Text input
   - Placeholder: "Ex: București, Sector 3"

**Info Boxes:**

1. **Privacy Notice** (🔒):
   - "Your data is safe"
   - "Used only for quote"
   - "Not shared with third parties"

2. **What Happens Next:**
   - ✓ Immediate confirmation email
   - ✓ Team contacts within 24h
   - ✓ Schedule free measurement visit
   - ✓ Receive final personalized quote

**Validation:**
- All fields required
- Email format check
- Phone number format check
- Submit button disabled until valid

---

### Success Screen

**Visual:**
- Large success icon (checkmark, green)
- Confetti animation on load
- Celebration feel

**Content:**

**Main Message:**
- Headline: "Cererea Ta a Fost Trimisă!"
- Sub-text: "Mulțumim pentru încredere!"

**Summary Card:**
- All configured options displayed:
  - Model
  - Length
  - Products
  - Color
  - Contact name

**Next Steps (Numbered):**
1. 📧 Confirmation email (immediate)
2. 📞 We call you (max 24h)
3. 📐 Free measurement visit
4. 💰 Final personalized quote

**Urgent Contact:**
- Yellow card with phone and email
- "Ai întrebări urgente?"

**Actions:**
- "Înapoi la Acasă" button
- "Configurare Nouă" button

---

## 🎨 Design System

### Colors

**Primary Palette:**
- Primary Yellow: `#FCD000` (hsl(45 100% 51%))
- Background: White `#FFFFFF`
- Text Dark: `#111827`
- Text Medium: `#6B7280`
- Text Light: `#9CA3AF`

**Accent Colors:**
- Success Green: `#10B981`
- Error Red: `#EF4444`
- Info Blue: `#3B82F6`

### Typography

**Font Family:**
- Primary: 'Inter' (Google Fonts)
- Fallback: System fonts

**Hierarchy:**
- H1: 3.5rem (56px) - Bold 900
- H2: 2.5rem (40px) - Bold 900
- H3: 1.5rem (24px) - Bold 700
- Body: 1rem (16px) - Regular 400
- Small: 0.875rem (14px)

### Spacing
- Base: 4px
- Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96

### Border Radius
- Small: 0.5rem (8px)
- Medium: 1rem (16px)
- Large: 1.5rem (24px)
- XL: 2rem (32px)

### Shadows
- Small: `0 1px 3px rgba(0,0,0,0.1)`
- Medium: `0 4px 6px rgba(0,0,0,0.1)`
- Large: `0 10px 15px rgba(0,0,0,0.1)`
- XL: `0 20px 25px rgba(0,0,0,0.1)`

### Glass Morphism
```css
backdrop-blur: 12px
background: rgba(255,255,255,0.7)
border: 1px solid rgba(255,255,255,0.2)
shadow: 0 8px 32px rgba(0,0,0,0.1)
```

---

## ✨ Animations & Interactions

### Page Load
- Hero: Fade in + slide from sides (0.8s)
- Sections: Fade in + slide up on scroll (0.6s)
- Staggered delays for child elements

### Hover Effects
- Cards: Scale 1.02 + shadow increase
- Buttons: Scale 1.05 + shadow
- Images: Slight zoom + overlay fade in

### Scroll Animations
- Intersection Observer triggered
- Elements animate when 10% visible
- One-time animation (no repeat)

### Configurator
- Step transitions: Slide in from right
- Progress bar: Smooth width animation
- Checkmarks: Scale pop-in
- Success: Confetti burst

### Performance
- GPU-accelerated (transform, opacity)
- Reduced motion support
- 60fps target

---

## 📊 Analytics Integration

### Microsoft Clarity
**Purpose:** Session recording, heatmaps, behavior analysis

**Setup:**
- Script in `index.html`
- ID: `YOUR_CLARITY_ID` (to be replaced)

**Key Metrics:**
- Scroll depth on landing page
- Configurator drop-off points
- Click heatmaps on CTAs
- Rage clicks detection
- Dead clicks detection

### Google Analytics
**Purpose:** Traffic, conversions, user flow

**Setup:**
- GA4 script in `index.html`
- ID: `YOUR_GA_ID` (to be replaced)

**Events to Track:**
- Page views
- CTA button clicks
- Configurator step completions
- Form submissions
- Scroll depth milestones
- Time on page

---

## 📧 Form Submission

### Current Implementation
- Frontend: Form data collection + validation
- Console log output (formatted)
- Success screen display

### Production Options

**Option 1: EmailJS (Quick Start)**
- Pros: No backend needed, quick setup
- Cons: Exposed API keys, limited customization
- Cost: Free tier available

**Option 2: Backend API (Recommended)**
- Pros: Secure, scalable, full control
- Cons: Requires backend development
- Implementation:
  - Node.js/Express endpoint
  - Email service (SendGrid, Mailgun, AWS SES)
  - Database storage (optional)

**Option 3: Form Services**
- FormSpree, Netlify Forms, etc.
- Pros: Easy integration
- Cons: Limited customization

### Email Template (Sent to XMET)

```
Subject: [XMET] Nouă Cerere Configurator - [Client Name]

Nouă Cerere Configurator XMET
================================

MODEL: [Selected Model]
LUNGIME TOTALĂ: [Length]m

PRODUSE SELECTATE:
✓ [Products with dimensions]

CULOARE: [Selected Color]

CONTACT:
Nume: [Name]
Telefon: [Phone]
Email: [Email]
Locație: [Location]

Data: [Timestamp]
```

---

## 🚀 Technical Implementation

### Technology Stack
- **Frontend Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn-ui (Radix UI)
- **Animations:** Framer Motion
- **Routing:** React Router DOM
- **Form Handling:** React Hook Form + Zod
- **Icons:** Lucide React

### Performance Targets
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Time to Interactive: < 3.5s
- Lighthouse Score: > 90

### SEO Optimization
- Semantic HTML
- Meta tags (title, description, keywords)
- Open Graph tags
- Structured data (Organization, LocalBusiness)
- Image alt tags
- Fast loading times
- Mobile responsive

### Browser Support
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- iOS Safari
- Chrome Mobile

---

## 📱 Responsive Breakpoints

```
Mobile: < 640px (sm)
Tablet: 640px - 1024px (md/lg)
Desktop: > 1024px (xl/2xl)
```

### Mobile Adaptations
- Hamburger menu
- Single column layouts
- Larger touch targets (min 44px)
- Simplified animations
- Optimized images

---

## 🔒 Security Considerations

- Input validation (client + server)
- XSS protection
- CSRF tokens (if backend implemented)
- Rate limiting on form submissions
- HTTPS only
- Content Security Policy
- No sensitive data in client

---

## ✅ Pre-Launch Checklist

### Content
- [ ] Replace placeholder logo with actual XMET logo
- [ ] Add real project images to gallery (min 6)
- [ ] Update phone numbers
- [ ] Update email addresses
- [ ] Add real testimonials (text + optional video)
- [ ] Review all copy for accuracy

### Technical
- [ ] Configure Microsoft Clarity ID
- [ ] Configure Google Analytics ID
- [ ] Set up email submission system
- [ ] Test all forms with real data
- [ ] Test on multiple devices
- [ ] Test on multiple browsers
- [ ] Check all links work
- [ ] Verify mobile responsiveness
- [ ] Test page load speed
- [ ] Validate HTML/CSS
- [ ] Check for console errors

### SEO & Marketing
- [ ] Update meta descriptions
- [ ] Add Open Graph images
- [ ] Submit sitemap to Google
- [ ] Configure robots.txt
- [ ] Set up 301 redirects if needed
- [ ] Add schema.org markup
- [ ] Verify Google Search Console
- [ ] Set up conversion tracking

### Legal & Compliance
- [ ] Add privacy policy link
- [ ] Add terms of service
- [ ] GDPR compliance (if applicable)
- [ ] Cookie consent (if applicable)
- [ ] Contact information complete

### Domain & Hosting
- [ ] Purchase domain (e.g., xmet-configurator.ro)
- [ ] Configure DNS
- [ ] Set up SSL certificate
- [ ] Configure hosting (Netlify/Vercel recommended)
- [ ] Set up automatic deployments
- [ ] Configure environment variables

---

## 📈 Post-Launch Monitoring

### Week 1
- Monitor Clarity sessions daily
- Check GA traffic sources
- Review form submission rate
- Test all functionality
- Monitor error logs
- Check mobile usability

### Ongoing
- Weekly analytics review
- Monthly conversion rate analysis
- A/B testing opportunities
- User feedback collection
- Performance monitoring
- Security updates

---

## 🔄 Future Enhancements (V2+)

### Potential Features
- CRM integration (HubSpot, Salesforce)
- Live chat support
- 3D fence visualizer
- AR preview (mobile)
- Online payment/deposit
- Customer portal
- Appointment scheduling
- Photo upload capability
- Multi-language support
- Blog/Resources section

### A/B Testing Ideas
- Different CTA copy
- Hero image variations
- Form field order
- Color scheme variations
- Testimonial placement
- Trust badge variations

---

## 📞 Support & Maintenance

### Regular Tasks
- Update content as needed
- Monitor and fix broken links
- Update dependencies
- Security patches
- Performance optimization
- Backup website regularly

### Emergency Contacts
- Hosting Provider Support
- Domain Registrar
- Email Service Provider
- Development Team

---

## 📝 Notes

- This is Version 1 - Focus on launch, iterate based on data
- Client feedback incorporated throughout design
- Analytics will guide future improvements
- Mobile-first approach essential
- Conversion optimization is priority #1

---

**Document Version:** 1.0  
**Last Updated:** October 2024  
**Status:** Implementation Complete - Ready for Launch

