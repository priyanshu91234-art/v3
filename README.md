# Jay Alkhdhani Car World v2 🚘
**Next.js 14 + TypeScript + Tailwind CSS + Framer Motion**
Premium used car dealership website – Jetpur, Gujarat

---

## 🚀 Deploy to Vercel

### Option A — GitHub (Recommended, 3 steps)
1. Push this folder to a new GitHub repo
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import repo
3. Click **Deploy** — done ✅

### Option B — Vercel CLI
```bash
npm install -g vercel
cd jay-alkhdhani-car-world
npm install
vercel
```

### Run Locally
```bash
npm install
npm run dev        # dev server at localhost:3000
npm run build      # production build
npm start          # serve production build
```

---

## 📁 Project Structure

```
pages/
  index.tsx          ← Homepage (Hero, Brands, About, Cars Preview, Booking, Contact)
  cars.tsx           ← /cars  — Full browse page with filters, search, modals
  _app.tsx           ← Custom cursor + global toast provider
  _document.tsx      ← SEO meta, Google Fonts

components/
  Navbar.tsx         ← Animated fixed nav + mobile menu
  Hero.tsx           ← Fullscreen hero with floating ring, particles
  Brands.tsx         ← Infinite scrolling brand marquee
  About.tsx          ← Scroll-triggered slide-in section
  CarsPreview.tsx    ← 6 featured cars on homepage
  CarCard.tsx        ← Reusable card with hover animations
  Booking.tsx        ← Booking form with success animation
  Contact.tsx        ← Map embed + WhatsApp
  Footer.tsx         ← Links + copyright
  carData.ts         ← All car data (edit here to change inventory)

styles/
  globals.css        ← Tailwind + keyframes + custom cursor + utilities
```

---

## ✨ Animations Included

| Feature | Details |
|---|---|
| Custom Cursor | Red ring cursor that expands on hover |
| Hero | Staggered fade-up entrance, floating ring, particles |
| Navbar | Slides in from top on load |
| Scroll Reveals | All sections animate in on scroll |
| Car Cards | Lift + glow on hover, image zoom |
| Marquee | Infinite brand logo scroll with edge fade |
| Booking Form | Success animation with spring motion |
| Browse Page | Filter pills, grid/list toggle, detail modal |
| Modals | Spring-physics open/close animations |

---

## ✏️ Update Car Inventory

Edit `components/carData.ts`:

```ts
{
  id: 'my-new-car',
  name: 'Maruti Baleno',
  brand: 'Maruti',
  price: '₹8,20,000',
  priceNum: 820000,
  year: 2023,
  fuel: 'Petrol',
  type: 'Hatchback',
  km: '18,000 km',
  transmission: 'Automatic',
  tag: 'New Arrival',
  tagColor: '#3b82f6',
  image: 'https://images.unsplash.com/photo-...?w=800&q=85',
  features: ['Heads-Up Display', 'Sunroof', 'Arkamys Sound', '360 Camera'],
  description: 'Premium hatchback with bold new design.',
  color: '#1a1a3a',
},
```

---

## 📞 Business Info
- **Name:** Jay Alkhdhani Car World
- **Location:** Jetpur, Gujarat, India  
- **Phone:** +91 81286 24071
- **Note:** No loan facility provided
