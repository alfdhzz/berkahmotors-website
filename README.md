# Berkah Motorss — Landing Page

Website landing page resmi untuk **Berkah Motorss (Mas Saepul Bengkel)**, bengkel & service motor di Tambun Utara, Bekasi (Depan SMA/SMK Yadika 13).

## Tech Stack
- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- Zero heavy UI/icon libraries (custom lightweight SVG icons)

## Menjalankan Secara Lokal

```bash
# Install dependencies
npm install

# Jalankan server development
npm run dev

# Build production (output ke folder dist/)
npm run build

# Preview hasil production build
npm run preview
```

## Kustomisasi Cepat
- **Data Bengkel (WA, Alamat, Harga CVT, Shopee, Sosmed):** edit [src/data/workshop.js](src/data/workshop.js)
- **Logo & Foto Bengkel:** ganti file di folder `public/`:
  - `public/logo-berkah-motor.jpg`
  - `public/hero-bengkel.jpg`
  - `public/cvt-service.jpg`

## Deploy ke Vercel
1. Push repository ini ke GitHub.
2. Buka [Vercel Dashboard](https://vercel.com/new) dan import repository GitHub.
3. Vercel otomatis mendeteksi **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Klik **Deploy**.
