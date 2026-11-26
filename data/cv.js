// data/cv.js — satu-satunya sumber isi website. Semua teks berasal dari CV Ardi Pratama.
// Field yang masih kosong akan menyembunyikan elemen terkait di UI.

export const cv = {
  nama: 'Ardi Pratama',
  lokasi: 'Jakarta, Indonesia',
  subjudul: 'Lulusan S1 Sistem Informasi · UBSI 2026',
  headline: 'Frontend Developer & UI/UX Designer',
  ketersediaan: 'Mencari kesempatan entry-level atau magang',
  foto: '/images/profile/profile.png',

  kontak: {
    email: 'ardixbsf5123@gmail.com',
    telepon: '085697178154',
    whatsapp: '6285697178154',
    tampilkanTelepon: true,
    linkedin: 'https://www.linkedin.com/in/ardi-pratama-401641377',
    github: 'https://github.com/Amizade123',
    instagram: 'https://www.instagram.com/ardipratama28_',
    cvPdf: '/Cv/Ardi_Pratama_CV.pdf',
  },

  ringkasan:
    'Lulusan baru Sistem Informasi (IPK 3,86/4,00, UBSI, 2026) dengan pengalaman pada tujuh proyek akademik dan bootcamp di bidang UI/UX, frontend, dan analisis data. Menguasai Figma, HTML/CSS/JavaScript, serta pengalaman membangun dashboard Power BI dan model decision tree di RapidMiner. Bersertifikat BNSP dan ERP, terbiasa berkolaborasi lintas tim untuk menghasilkan sistem web yang responsif. Mencari kesempatan entry-level atau magang di bidang frontend development atau UI/UX design.',

  statistik: [
    { nilai: '3,86/4,00', label: 'IPK' },
    { nilai: '7', label: 'Proyek akademik & bootcamp' },
    { nilai: '3', label: 'Sertifikasi' },
  ],

  pendidikan: [
    {
      institusi: 'Universitas Bina Sarana Informatika (UBSI)',
      lokasi: 'Cengkareng, Jakarta Barat',
      periode: 'Sep 2022 – Agu 2026',
      program: 'S1 Sistem Informasi',
      ipk: '3,86/4,00',
      status: 'Lulus',
      poin: [
        'Menyelesaikan proyek analisis data pompa air menggunakan RapidMiner dan algoritma Decision Tree',
      ],
    },
    {
      institusi: 'SMK Kesatuan Jakarta',
      lokasi: 'Jakarta',
      periode: 'Jul 2019 – Jun 2022',
      program: 'Otomatisasi dan Tata Kelola Perkantoran',
      ipk: '',
      status: '',
      poin: [
        'Menyelesaikan program kerja lapangan selama 3 bulan, mengelola dokumen surat-menyurat, laporan keuangan, notulen rapat, dan arsip menggunakan Microsoft Office dan Google Workspace',
      ],
    },
  ],

  // Urutan = urutan tampil (terbaru → lama). Field opsional: jenis, unggulan, demo, kode, gambar.
  // kategori: "web" = Web Development, "uiux" = UI/UX, "data" = Data.
  // Foto proyek: taruh di public/images/projects/<id>/ (satu folder per proyek).
  // Folder tersedia: spbsj, kebakaran, desta, siap-mas, kekerasan-anak, peduli-diri, showroom-mobil.
  // ProjectsSection otomatis membaca gambar dari folder itu jika `gambar` kosong.
  // Foto pertama (urut nama file) dipakai sebagai cover. Isi `gambar` manual untuk override.
  // File sumber (PDF/screenshot asli) disimpan di design-source/projects/<id>/ dan tidak ikut deploy.
  proyek: [
    {
      id: 'spbsj',
      unggulan: true,
      judul: 'SPBSJ — Sistem Pengajuan Bantuan Bencana',
      jenis: 'Skripsi',
      peran: 'Full Stack Developer',
      periode: '2026',
      kategori: 'web',
      konteks: 'Sistem berbasis website untuk Suku Dinas Sosial, Jakarta Barat',
      tag: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
      poin: [
        'Membangun sistem end-to-end sebagai full stack developer (backend: Laravel, PHP, MySQL; frontend: Tailwind CSS) menggunakan metodologi Agile, sebagai bagian dari tim skripsi beranggotakan 3 orang',
        'Merancang skema database dan menyusun dokumentasi UML lengkap (Use Case, ERD, LRS, Class, Sequence, Activity)',
      ],
      demo: '',
      kode: '',
      gambar: [],
    },
    {
      id: 'kebakaran',
      judul: 'Visualisasi Kebakaran, Jakarta Barat (2023–2025)',
      peran: 'Data Analyst',
      periode: 'Jun 2025 – Jul 2025',
      kategori: 'data',
      konteks: 'Analisis Power BI menggunakan data Dinas Gulkarmat dan BPS DKI Jakarta',
      tag: ['Power BI'],
      poin: [
        'Membersihkan dan mengintegrasikan data kebakaran dari Dinas Gulkarmat dan BPS DKI Jakarta ke dashboard Power BI interaktif yang menganalisis frekuensi, tren waktu, dan distribusi lokasi',
      ],
      demo: '',
      kode: '',
      gambar: [],
    },
    {
      id: 'desta',
      judul: 'DesTa — Platform Pemesanan Trip Domestik',
      peran: 'UI/UX Designer',
      periode: 'Apr 2025 – Mei 2025',
      kategori: 'uiux',
      konteks: 'Sistem informasi berbasis prototype untuk pemesanan trip domestik',
      tag: ['Prototype'],
      poin: [
        'Merancang dan membangun sistem informasi berbasis prototype untuk pemesanan trip domestik di Indonesia',
      ],
      demo: '',
      kode: '',
      gambar: [],
    },
    {
      id: 'siap-mas',
      judul: 'SIAP MAS — Sistem Informasi Administrasi Pelayanan Masyarakat',
      peran: 'UI/UX Designer',
      periode: 'Sep 2024 – Nov 2024',
      kategori: 'uiux',
      konteks: 'Sistem administrasi berbasis website untuk data penduduk dan surat-menyurat',
      tag: ['ERD', 'Use Case Diagram', 'Activity Diagram', 'LRS'],
      poin: [
        'Merancang antarmuka dan artefak sistem (ERD, Use Case Diagram, Activity Diagram, LRS) untuk sistem administrasi pelayanan masyarakat berbasis website, mencakup data penduduk Jakarta dan luar Jakarta',
      ],
      demo: '',
      kode: '',
      gambar: [],
    },
    {
      id: 'kekerasan-anak',
      judul: 'Prediksi Kekerasan Anak',
      peran: 'Data Analyst',
      periode: 'Sep 2024 – Nov 2024',
      kategori: 'data',
      konteks: 'Pemodelan prediktif menggunakan RapidMiner dan algoritma Decision Tree C4.5',
      tag: ['RapidMiner', 'Decision Tree C4.5'],
      poin: [
        'Membangun model decision tree C4.5 di RapidMiner untuk memprediksi risiko kekerasan anak dari data (usia, status ekonomi, pendidikan orang tua) yang bersumber dari Satu Data Jakarta, serta mengekspor visualisasi model',
      ],
      demo: '',
      kode: '',
      gambar: [],
    },
    {
      id: 'peduli-diri',
      judul: 'Sistem Informasi Peduli Diri',
      jenis: 'IT Bootcamp',
      peran: 'Frontend Developer',
      periode: 'Mei 2024 – Jun 2024',
      kategori: 'web',
      konteks: 'Proyek akhir IT Bootcamp "Software Development"',
      tag: ['Wireframe', 'Prototype', 'Use Case Diagram', 'ERD'],
      poin: [
        'Merancang wireframe dan prototype responsif untuk tampilan pengguna/admin, lalu membangun modul login, registrasi, data kesehatan, dan pelacakan lokasi, serta Use Case Diagram dan ERD',
      ],
      demo: '',
      kode: '',
      gambar: [],
    },
    {
      id: 'showroom-mobil',
      judul: 'Sistem Informasi Showroom Mobil',
      peran: 'Web Developer',
      periode: 'Apr 2024 – Jun 2024',
      kategori: 'web',
      konteks: 'Website yang memungkinkan pelanggan menelusuri, mencari, dan memesan mobil',
      tag: ['HTML', 'CSS', 'JavaScript', 'SQL'],
      poin: [
        'Mengembangkan website showroom mobil responsif (HTML/CSS/JavaScript) dengan fitur pencarian, integrasi pembayaran online, dan database SQL untuk data pengguna dan transaksi',
      ],
      demo: '',
      kode: '',
      gambar: [],
    },
  ],

  keahlian: [
    { kelompok: 'Bahasa & Framework', item: ['Python', 'PHP', 'JavaScript', 'HTML', 'CSS', 'Laravel'] },
    { kelompok: 'Basis Data', item: ['MySQL', 'SQL'] },
    { kelompok: 'Desain & Prototyping', item: ['Figma', 'Canva'] },
    { kelompok: 'Analisis Data', item: ['RapidMiner', 'Power BI', 'Microsoft Excel'] },
    { kelompok: 'Tools Produktivitas', item: ['Microsoft Word', 'PowerPoint', 'Google Workspace (Docs, Drive, Sheets)'] },
    { kelompok: 'Soft Skills', item: ['Kolaborasi Tim', 'Agile', 'Komunikasi', 'Pemecahan Masalah', 'Kemampuan Beradaptasi'] },
  ],

  // Sertifikat utama tampil sebagai kartu terpisah, urut sesuai array.
  // Foto: public/images/certificates/<id>/ (bnsp, toefl), dibaca otomatis saat build.
  // Sertifikat pendukung: semua foto di public/images/certificates/pendukung/ tampil di slider.
  // Foto pertama (urut nama file) dipakai sebagai cover. Isi `gambar` manual untuk override.
  sertifikasi: [
    {
      id: 'bnsp',
      utama: true,
      nama: 'Sertifikasi Profesi BNSP — Analyst',
      penerbit: 'BNSP (Badan Nasional Sertifikasi Profesi)',
      // TODO(user): di CV, nama skema "Analyst" masih bertanda "perlu dikonfirmasi".
      // Jangan ubah teks ini sampai Ardi mengonfirmasi nama skema yang benar.
      gambar: [],
    },
    {
      id: 'toefl',
      utama: true,
      nama: 'TOEFL — Test of English as a Foreign Language',
      penerbit: 'Sertifikat kemampuan Bahasa Inggris',
      gambar: [],
    },
  ],

  bahasa: [
    { nama: 'Bahasa Indonesia', tingkat: 'Aktif/Native' },
    { nama: 'Bahasa Inggris', tingkat: 'Dasar' },
  ],
}
