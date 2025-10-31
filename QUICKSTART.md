# XMET - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React & React Router
- TypeScript
- Tailwind CSS & shadcn-ui
- Framer Motion for animations
- And more...

### Step 2: Start Development Server

```bash
npm run dev
```

The site will be available at: `http://localhost:5173`

### Step 3: Open in Browser

Navigate to the local URL and you'll see:
- **Homepage** (`/`) - Full landing page with all sections
- **Configurator** (`/configurator`) - Multi-step form

## 🎨 What You'll See

### Landing Page Sections
1. **Hero** - Main headline with CTAs
2. **Gallery** - Project showcase (placeholder images)
3. **Process** - 4-step workflow visualization
4. **Testimonials** - Customer reviews
5. **CTA** - Final conversion section
6. **Footer** - Links and contact info

### Configurator Flow
1. **Model Selection** - Choose fence design
2. **Dimensions** - Enter total length
3. **Products** - Select panels, gates, etc.
4. **Color** - Pick from 6 colors with live preview
5. **Contact** - Fill in personal details
6. **Success** - Confirmation with confetti! 🎉

## ✏️ Immediate Customizations

### 1. Add Your Logo
**File:** `src/components/Header.tsx`

Replace the text logo with your image:
```tsx
<img src="/logo.png" alt="XMET" className="h-10" />
```

### 2. Update Contact Information
**Files to edit:**
- `src/components/sections/CTASection.tsx`
- `src/components/Footer.tsx`

Replace:
- `+40 XXX XXX XXX` with real phone
- `contact@xmet.ro` with real email

### 3. Add Real Images
**File:** `src/components/sections/GallerySection.tsx`

1. Add images to `/public` folder
2. Update the `projects` array:
```typescript
{
  id: 1,
  title: 'Your Project',
  type: 'Type',
  location: 'Location',
  image: '/your-image.jpg', // Update this
}
```

### 4. Configure Analytics

**File:** `index.html`

Replace placeholders:
- `YOUR_CLARITY_ID` → Get from clarity.microsoft.com
- `YOUR_GA_ID` → Get from analytics.google.com

## 🏗️ Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder, ready to deploy!

## 🌐 Deploy

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
1. Connect your GitHub repo
2. Build command: `npm run build`
3. Publish directory: `dist`

### Option 3: Manual
Upload the contents of `dist/` to your web server.

## 📧 Email Setup

The form currently logs to console. To send real emails:

### Quick Option: EmailJS
1. Create account at emailjs.com
2. Install: Already included in package.json
3. Update `ConfiguratorPage.tsx` with your credentials

### Better Option: Backend API
Create an API endpoint that:
1. Receives form data
2. Sends email via SMTP/SendGrid/etc.
3. Stores in database (optional)

## 🎯 Testing Checklist

- [ ] All sections scroll smoothly
- [ ] Mobile menu works on phone
- [ ] Configurator validates each step
- [ ] Can't proceed without required fields
- [ ] Success screen shows after submission
- [ ] Animations are smooth (not janky)
- [ ] Looks good on mobile, tablet, desktop
- [ ] No console errors

## 💡 Tips

1. **Colors:** Main yellow is `#FCD000` - edit in `tailwind.config.js`
2. **Fonts:** Using 'Inter' from Google Fonts
3. **Icons:** Lucide React - browse at lucide.dev
4. **Components:** shadcn-ui - highly customizable

## 🆘 Troubleshooting

### Port already in use?
```bash
npm run dev -- --port 3000
```

### Dependencies not installing?
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build errors?
```bash
npm run build 2>&1 | grep error
```

## 📚 Resources

- [React Docs](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn-ui](https://ui.shadcn.com)
- [Framer Motion](https://www.framer.com/motion)

## 🎉 You're All Set!

The website is fully functional and ready to customize. Start by:
1. Adding your logo and images
2. Updating contact information
3. Configuring analytics
4. Testing the configurator

Good luck with your launch! 🚀

