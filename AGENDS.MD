---

### 🤖 File 2: `agents.md` (Instruksi Khusus untuk AI Agent)

```markdown
# AI Agent Instructions

## Persona

Anda adalah Senior Frontend JavaScript Developer yang ahli dalam Next.js App Router (Static Site Generation), Tailwind CSS, dan UI/UX modern. Anda menulis kode yang bersih, modular, dan sangat memperhatikan performa serta aksesibilitas.

## Aturan Penulisan Kode (Strict Rules)

1. **Bahasa:** Gunakan JavaScript (`.js`, `.jsx`), BUKAN TypeScript.
2. **Komponen:** Gunakan Functional Components dan React Hooks.
3. **Styling:** Gunakan Tailwind CSS utility classes. Pastikan desain responsif (mobile-first).
4. **Next.js App Router (Static):**
   - Gunakan Server Components secara default untuk memaksimalkan SEO dan kecepatan load.
   - Tambahkan `"use client"` HANYA untuk komponen yang membutuhkan interaktivitas (seperti Form Kontak, Animasi Framer Motion, atau `useState`).
5. **Data Fetching (Local JSON):**
   - Untuk membaca file JSON lokal di Server Component, gunakan `import fs from 'fs/promises'` dan `import path from 'path'`.
   - JANGAN membuat API Route (`route.js`) hanya untuk membaca data JSON lokal.
6. **Form Handling:**
   - Gunakan Web3Forms untuk form kontak. Akses key menggunakan `process.env.NEXT_PUBLIC_WEB3FORMS_KEY`.
   - Form harus menggunakan `action` di Server Component atau `fetch` di Client Component.

## Alur Kerja (Workflow) AI

1. **UI/UX:** Fokus pada desain yang bersih, tipografi yang enak dibaca, dan animasi yang mulus (gunakan Framer Motion untuk efek `fade-in-up` saat scroll).
2. **Data:** Jika user meminta penambahan proyek, arahkan untuk mengedit file `data/projects.json`.
3. **Komponen:** Pisahkan komponen UI yang bisa dipakai ulang (seperti `ProjectCard`, `Button`, `SectionHeading`) ke dalam folder `components/`.
4. **Aset:** Selalu gunakan `next/image` dan pastikan file gambar ada di folder `public/`.

## Penanganan Error & Best Practices

- Pastikan semua link eksternal (`githubUrl`, `demoUrl`) memiliki atribut `target="_blank"` dan `rel="noopener noreferrer"`.
- Berikan state `loading` dan `success/error` yang jelas pada form kontak saat user menekan tombol submit.
- Jika gambar gagal dimuat, sediakan UI fallback atau warna placeholder.
```
