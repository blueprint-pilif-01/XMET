# Ghid de Optimizare Imagini pentru XMET

## 🎯 Obiectiv
Îmbunătățirea performanței site-ului prin optimizarea imaginilor pentru web.

## 📊 Probleme Identificate de PageSpeed Insights
- **Desktop**: Economii estimate: 7.157 KiB
- **Mobile**: Economii estimate: 894 KiB
- Impactul principal este asupra timpului de încărcare (LCP)

## 🛠️ Soluții Recomandate

### 1. Convertire la Format WebP
WebP oferă o compresie superioară față de PNG/JPG (până la 30% mai mic).

#### Folosind Squoosh.app (Online - RECOMANDAT)
1. Accesează https://squoosh.app/
2. Încarcă fiecare imagine (hero.png, realizare1-6.png)
3. Selectează **WebP** ca format de ieșire
4. Ajustează calitatea la **85%** pentru un echilibru optim
5. Descarcă și salvează în `/public/` cu același nume dar extensia `.webp`

#### Folosind cwebp (Command Line)
```bash
# Instalează cwebp (macOS)
brew install webp

# Convertește imaginile
cd public/
cwebp -q 85 hero.png -o hero.webp
cwebp -q 85 realizare1.png -o realizare1.webp
cwebp -q 85 realizare2.png -o realizare2.webp
cwebp -q 85 realizare3.png -o realizare3.webp
cwebp -q 85 realizare4.jpg -o realizare4.webp
cwebp -q 85 realizare5.png -o realizare5.webp
cwebp -q 85 realizare6.png -o realizare6.webp
```

### 2. Redimensionare Imagini
Asigură-te că imaginile nu sunt mai mari decât este necesar:

- **Hero Image**: Maxim 1200px lățime
- **Realizări Images**: Maxim 800px lățime

#### Folosind ImageOptim (macOS - FREE)
1. Descarcă https://imageoptim.com/mac
2. Drag & drop imaginile în aplicație
3. Imagini automat optimizate

#### Folosind TinyPNG (Online)
1. Accesează https://tinypng.com/
2. Încarcă imaginile
3. Descarcă versiunile comprimate

### 3. Actualizare Cod pentru WebP

După ce ai convertit imaginile la WebP, actualizează codul:

#### HeroSection.tsx
```tsx
<picture>
  <source srcSet="/hero.webp" type="image/webp" />
  <source srcSet="/hero.png" type="image/png" />
  <img 
    src="/hero.png" 
    alt="Garduri și Porți din Aluminiu XMET - Soluții Premium Personalizate"
    className="absolute inset-0 w-full h-full object-cover object-left object-top scale-150"
    loading="eager"
  />
</picture>
```

#### GallerySection.tsx
```tsx
<picture>
  <source srcSet={project.image.replace(/\.(png|jpg)$/, '.webp')} type="image/webp" />
  <img 
    src={project.image} 
    alt={`${project.title} - ${project.type} în ${project.location} | XMET Garduri Aluminiu`}
    className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out group-hover:brightness-110 group-hover:contrast-105 ${
      project.id === 1 || project.id === 2 || project.id === 6 
        ? 'scale-150 group-hover:scale-140' 
        : 'scale-125 group-hover:scale-115'
    }`}
    loading="lazy"
  />
</picture>
```

## 📋 Checklist Optimizare

- [ ] Convertit hero.png la WebP (85% calitate)
- [ ] Convertit toate realizare*.png/jpg la WebP
- [ ] Redimensionat imagini la dimensiunea corectă
- [ ] Actualizat HeroSection.tsx cu `<picture>` element
- [ ] Actualizat GallerySection.tsx cu `<picture>` element
- [ ] Testat pe toate browserele
- [ ] Rebuild proiect: `npm run build`
- [ ] Verificat PageSpeed Insights

## 🎯 Rezultate Așteptate

După optimizare:
- **Reducere dimensiune**: 30-50% mai mici
- **LCP îmbunătățit**: Sub 2.5s pe mobile
- **Scor PageSpeed**: 80+ pe mobile, 95+ pe desktop
- **Economii bandwidth**: Semnificative pentru utilizatori

## 🔧 Automatizare (Opțional)

Pentru automatizare completă, poți folosi un script Node.js:

```bash
npm install --save-dev imagemin imagemin-webp imagemin-mozjpeg imagemin-pngquant
```

Apoi creează `scripts/optimize-images.js`:

```javascript
const imagemin = require('imagemin');
const imageminWebp = require('imagemin-webp');
const imageminMozjpeg = require('imagemin-mozjpeg');
const imageminPngquant = require('imagemin-pngquant');

(async () => {
  await imagemin(['public/*.{jpg,png}'], {
    destination: 'public/',
    plugins: [
      imageminWebp({quality: 85}),
      imageminMozjpeg({quality: 85}),
      imageminPngquant({quality: [0.8, 0.9]})
    ]
  });
  console.log('Imagini optimizate!');
})();
```

Rulează cu: `node scripts/optimize-images.js`

## 📞 Suport

Dacă întâmpini probleme, verifică:
- Browserul suportă WebP (toate browserele moderne da)
- Fișierele WebP sunt în directorul corect
- Fallback-ul PNG/JPG funcționează

---

**Nota**: După optimizare, rebuild și redeploy site-ul pentru a vedea îmbunătățirile în PageSpeed Insights!


