# Zouma AI — CX Landing (Vite + React + Tailwind)

A simple, single‑page landing site for a company providing AI‑powered CX management. Built with Vite, React, TailwindCSS, Framer Motion, and Lucide icons.

## 🚀 Quickstart

```bash
# 1) Install deps
npm install

# 2) Start dev server
npm run dev

# 3) Build for production
npm run build

# 4) Preview production build
npm run preview
```

## 🧱 Stack

- React 18 + Vite
- TailwindCSS 3
- Framer Motion (subtle animations)
- Lucide icons
- No server code; pure static front‑end

## 🗂️ Structure

```
zouma-ai-cx-landing/
├─ public/
├─ src/
│  ├─ components/ui/
│  │  ├─ button.jsx
│  │  └─ card.jsx
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
└─ vite.config.js
```

## 🔧 Notes

- Replace images in `IMAGES` (in `src/App.jsx`) with your own URLs.- To deploy, host the contents of the `dist/` folder after `npm run build` on any static hosting (Vercel, Netlify, S3, your server's Nginx, etc.).
