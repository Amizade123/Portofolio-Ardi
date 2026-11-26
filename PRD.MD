# PRD: Next.js Static Portfolio

## 1. Ringkasan Proyek
Membangun website portofolio statis (Static Site Generation) yang sangat cepat, ringan, dan modern menggunakan Next.js (App Router) dan Tailwind CSS. Data proyek disimpan secara lokal di dalam file JSON, dan form kontak menggunakan layanan pihak ketiga (Web3Forms). Website akan di-deploy ke Vercel.

## 2. Tech Stack (WAJIB DIPATUHI)
- **Framework:** Next.js 14+ (App Router) - Full Static Export
- **Bahasa:** JavaScript (JS/JSX) - *Tanpa TypeScript.*
- **Styling:** Tailwind CSS
- **Animasi:** Framer Motion
- **Icons:** Lucide React
- **Data Source:** Local JSON file (`data/projects.json`)
- **Contact Form:** Web3Forms (Mengirim email langsung tanpa backend sendiri)
- **Deployment:** Vercel

## 3. Aturan Arsitektur (PENTING)
- **TIDAK ADA BACKEND / DATABASE:** Tidak ada Prisma, tidak ada Express.js, dan TIDAK ADA Next.js API Routes (`app/api/...`).
- **Data Fetching:** Data proyek dibaca langsung dari file JSON lokal menggunakan `fs/promises` di dalam Server Components.
- **Form Handling:** Form kontak langsung melakukan submit ke endpoint Web3Forms.
- **Image Optimization:** WAJIB menggunakan komponen `<Image />` dari `next/image`. Simpan semua gambar proyek di folder `public/images/`.

## 4. Struktur Data (JSON)
File: `data/projects.json`
```json
[
  {
    "id": 1,
    "title": "E-Commerce Dashboard",
    "description": "Dashboard admin untuk manajemen produk dan analitik penjualan.",
    "imageUrl": "/images/project1.png",
    "githubUrl": "https://github.com/user/repo",
    "demoUrl": "https://demo.com",
    "tags": ["Next.js", "Tailwind", "Chart.js"]
  }
]