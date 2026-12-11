# XMET - Configurator Garduri și Porți din Aluminiu

Un site web modern și interactiv pentru configurarea și solicitarea de oferte pentru garduri și porți din aluminiu premium.

## 🚀 Caracteristici

### Landing Page
- **Hero Section** - Prezentare impactantă cu CTA principal
- **Galerie Proiecte** - Showcase cu proiecte finalizate
- **Proces de Lucru** - Vizualizare pas cu pas a procesului
- **Testimoniale** - Recenzii clienți cu rating și video
- **Contact Section** - Informații de contact și CTA final

### Configurator Multi-Step
- **Step 1: Selecție Model** - Orizontal, Vertical, Mixt, Perforat
- **Step 2: Dimensiuni** - Lungime totală gard
- **Step 3: Produse** - Panouri, Poartă Pietonală, Poartă Auto
- **Step 4: Culoare** - 6 culori standard + preview live
- **Step 5: Contact** - Formular cu validare

### Design & Animații
- ✨ Animații fluide cu Framer Motion
- 🎨 Glass morphism effects
- 📱 Responsive design (mobile-first)
- ⚡ Performance optimizat
- 🎯 Conversie-focused UI/UX

### Analytics
- Microsoft Clarity - Session recording & heatmaps
- Google Analytics - Traffic & conversions tracking

## 🛠️ Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn-ui + Radix UI
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Form Handling**: React Hook Form + Zod
- **Routing**: React Router DOM

## 📦 Instalare

1. **Instalează dependențele:**
```bash
npm install
```

2. **Configurează Analytics:**

Editează `index.html` și adaugă ID-urile pentru:
- Microsoft Clarity: înlocuiește `YOUR_CLARITY_ID`
- Google Analytics: înlocuiește `YOUR_GA_ID`

3. **Pornește serverul de development:**
```bash
npm run dev
```

Aplicația va rula pe `http://localhost:5173`

## 🏗️ Build pentru Producție

```bash
npm run build
```

Fișierele pentru producție vor fi generate în folderul `dist/`.

## 📤 Configurare Email

Formularul trimite emailuri prin `public/api/send-email.php` folosind SMTP Hostico. Setează `XMET_SMTP_PASSWORD` în mediul de execuție PHP.

Dacă hostingul nu permite setarea variabilei, creează fișierul `xmet-smtp-password` în directorul părinte al rădăcinii publice (de exemplu `~/xmet-smtp-password` dacă site-ul se află în `~/public_html`). Pune în fișier doar parola și acordă acces la citire numai contului care rulează PHP. Păstrează fișierul în afara Git și a pachetului de deploy.

## 🎨 Personalizare

### Culori Principale

Culoarea principală (galben - #FCD000) poate fi modificată în `tailwind.config.js`:

```js
primary: {
  DEFAULT: "hsl(var(--primary))",
  foreground: "hsl(var(--primary-foreground))",
}
```

### Logo

Înlocuiește logo-ul temporar din `Header.tsx` cu logo-ul XMET:
1. Adaugă fișierul PNG transparent în `/public/logo.png`
2. Actualizează componenta Header

### Imagini Galerie

Adaugă imagini în `/public` și actualizează array-ul `projects` din `GallerySection.tsx`.

## 📁 Structură Proiect

```
XMET/
├── src/
│   ├── components/
│   │   ├── ui/              # Componente shadcn-ui
│   │   ├── sections/        # Secțiuni landing page
│   │   ├── configurator/    # Pași configurator
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   └── ConfiguratorPage.tsx
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
└── package.json
```

## 🚀 Deploy

### Netlify / Vercel (Recomandat)

1. Conectează repository-ul
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy!

### Manual

1. Rulează `npm run build`
2. Uploadează conținutul folderului `dist/` pe server
3. Configurează server-ul pentru SPA routing

## 📝 Checklist Pre-Launch

- [ ] Înlocuiește logo-ul temporar cu logo XMET
- [ ] Adaugă imagini reale în galerie
- [ ] Configurează Microsoft Clarity ID
- [ ] Configurează Google Analytics ID
- [ ] Configurează sistemul de email
- [ ] Adaugă numerele de telefon reale
- [ ] Testează formularele
- [ ] Testează responsive pe mobile
- [ ] Verifică SEO (meta tags, descriptions)
- [ ] Testează viteza de încărcare
- [ ] Configurează domeniul (xmet-configurator.ro)

## 🎯 Conversie & SEO

- Meta tags optimizate în `index.html`
- Semantic HTML
- Lazy loading pentru imagini
- Animații performante (GPU-accelerated)
- Call-to-Action strategice plasate
- Social proof (testimoniale, statistici)
- Trust indicators (garanție, experiență)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Suport

Pentru întrebări tehnice sau asistență, contactează echipa de development.

## 📄 Licență

© 2024 XMET. Toate drepturile rezervate.

