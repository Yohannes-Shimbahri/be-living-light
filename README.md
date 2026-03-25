# Be-Living Marketing Agency — Website v2

Modern blue & white Next.js website with real industry images.

---

## 🚀 Quick Start

### Requirements
- Node.js v18+ → https://nodejs.org

### 1. Install
```bash
npm install
```

### 2. Run locally
```bash
npm run dev
```
Open: **http://localhost:3000**

### 3. Build for production
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
be-living-v2/
├── app/
│   ├── layout.js             # Root layout (Navbar + Footer)
│   ├── globals.css           # Global styles + CSS variables (colors here)
│   ├── page.js               # Home
│   ├── about/page.js
│   ├── services/page.js
│   ├── portfolio/page.js
│   ├── industries/page.js
│   └── contact/page.js
├── components/
│   ├── Navbar.js / .module.css
│   ├── Footer.js / .module.css
│   └── AnimatedCard.js
├── lib/
│   └── data.js               # ⭐ ALL content lives here
└── jsconfig.json
```

---

## ✏️ How to Edit

### Content → `lib/data.js`
- `SITE` → email, phone, location
- `STATS` → 4 numbers on homepage
- `SERVICES` → all 7 service cards
- `PORTFOLIO` → 6 case study cards + images
- `INDUSTRIES` → 6 industry cards + images
- `VALUES` → About page values
- `PROCESS` → About page process steps

### Colors → `app/globals.css` (top of file)
```css
--blue:       #1A56DB;   /* Main brand color */
--blue-dark:  #1040B0;   /* Hover / darker */
--blue-light: #EBF2FF;   /* Light backgrounds */
--accent:     #06B6D4;   /* Cyan pop color */
```
Change `--blue` to any hex color to retheme the whole site.

### Replace Images
In `lib/data.js`, each PORTFOLIO and INDUSTRIES item has an `image` field.
Replace the Unsplash URL with your own image URL or a local path like `/images/myimage.jpg`
(place local images in the `public/` folder).

---

## 🌐 Deploy to Vercel (Free)

1. Push to GitHub
2. Go to https://vercel.com → Add New Project → Import your repo
3. Click Deploy — done. Auto-deploys on every `git push`.

---

## 🐍 Optional Python Backend

See previous README for FastAPI contact form setup.
