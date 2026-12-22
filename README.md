# Portofolio Pribadi — [Nama Lengkap Anda]

Proyek *landing page* portofolio pribadi responsif yang dibangun murni menggunakan teknologi *frontend* tanpa *backend* maupun *database*[cite: 1]. Dibuat untuk memenuhi tugas mata kuliah Pengembangan Web dengan fokus pada struktur HTML semantik, desain UI yang konsisten, responsivitas lintas perangkat, serta interaktivitas sisi klien.

## Demo & Repositori
- **Live Demo:** `[https://username.github.io/nama-repo]` *(opsional jika sudah di-deploy ke GitHub Pages / Vercel / Netlify)*[cite: 2]
- **Repositori Git:** `[https://github.com/username/nama-repo]`[cite: 2]

## Pratinjau Tampilan
![Preview Desktop](./screenshots/desktop.png)
![Preview Mobile](./screenshots/mobile.png)

## Fitur Utama & Interaktivitas (JavaScript)
Proyek ini mengimplementasikan beberapa fitur interaktif sisi browser[cite: 1]:
1. **Hamburger Menu:** Navigasi responsif yang dapat dibuka dan ditutup pada layar *mobile* (±375 px)[cite: 1].
2. **Dark Mode Toggle:** Penggantian tema terang dan gelap yang tersimpan selama sesi pengguna[cite: 1].
3. **Filter Proyek:** Menyaring daftar karya portofolio berdasarkan kategori teknologi atau jenis proyek[cite: 1].
4. **Validasi Formulir Kontak:** Simulasi pengiriman pesan dengan pengecekan input (nama, email, pesan) dan notifikasi berhasil tanpa *reload* halaman[cite: 1].

## Struktur Halaman
Seluruh bagian dibangun menggunakan tag HTML semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) serta atribut `alt` pada setiap gambar[cite: 1]:
- **Header & Navigasi:** Logo/nama merek dan tautan navigasi antarbagian[cite: 1].
- **Hero Section:** *Headline*, deskripsi singkat profil, visual utama, dan tombol *Call to Action* (CTA)[cite: 1].
- **Keunggulan / Keahlian:** Ringkasan *tech stack* dan layanan utama yang dikuasai[cite: 1].
- **Social Proof / Portofolio:** Cuplikan proyek terbaik, statistik singkat, dan tautan ke kode sumber/demo[cite: 1].
- **Form CTA Penutup:** Formulir kontak sederhana dengan respons interaktif[cite: 1].
- **Footer:** Informasi hak cipta dan tautan media sosial (GitHub, LinkedIn, Email)[cite: 1].

## Teknologi yang Digunakan
- **HTML5** (Struktur semantik)[cite: 1]
- **CSS3** (Flexbox, Grid, dan *Media Queries* untuk responsivitas 375 px – 1280 px tanpa *overflow*)[cite: 1]
- **JavaScript (ES6+)** (Manipulasi DOM dan interaktivitas sisi klien)[cite: 1]

*(Sesuaikan bagian ini jika kamu menambahkan Tailwind CSS, Bootstrap, React, atau Vue)*[cite: 1]

## Struktur Folder
```text
.
├── assets/
│   └── images/          # Foto profil, thumbnail proyek, dan ikon
├── screenshots/         # Tangkapan layar tampilan desktop & mobile untuk pengumpulan
├── css/
│   └── style.css        # Styling utama dan aturan responsif
├── js/
│   └── script.js        # Logika hamburger menu, filter, dark mode, & validasi form
├── index.html           # Halaman utama landing page
└── README.md            # Dokumentasi proyek
