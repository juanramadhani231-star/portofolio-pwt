# Portofolio — Juan Pria Ramadhani

Proyek *landing page* portofolio pribadi responsif yang dibangun murni menggunakan teknologi *frontend* tanpa *backend* maupun *database*. Dibuat untuk memenuhi tugas mata kuliah Pengembangan Web dengan fokus pada struktur HTML semantik, desain UI yang konsisten, responsivitas lintas perangkat, serta interaktivitas sisi klien.

## Repositori
- **Repositori Git:** `(https://github.com/juanramadhani231-star/portofolio-pwt.git)`

## Pratinjau Tampilan

## Fitur Utama & Interaktivitas (JavaScript)
Proyek ini mengimplementasikan beberapa fitur interaktif sisi browser:
1. **Hamburger Menu:** Navigasi responsif yang dapat dibuka dan ditutup pada layar *mobile* (±375 px).
2. **Dark Mode Toggle:** Penggantian tema terang dan gelap yang tersimpan selama sesi pengguna.
3. **Filter Proyek:** Menyaring daftar karya portofolio berdasarkan kategori teknologi atau jenis proyek.
4. **Validasi Formulir Kontak:** Simulasi pengiriman pesan dengan pengecekan input (nama, email, pesan) dan notifikasi berhasil tanpa *reload* halaman.

## Struktur Halaman
Seluruh bagian dibangun menggunakan tag HTML semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) serta atribut `alt` pada setiap gambar:
- **Header & Navigasi:** Logo/nama merek dan tautan navigasi antarbagian.
- **Hero Section:** *Headline*, deskripsi singkat profil, visual utama, dan tombol *Call to Action* (CTA).
- **Keunggulan / Keahlian:** Ringkasan *tech stack* dan layanan utama yang dikuasai.
- **Social Proof / Portofolio:** Cuplikan proyek terbaik, statistik singkat, dan tautan ke kode sumber/demo.
- **Form CTA Penutup:** Formulir kontak sederhana dengan respons interaktif.
- **Footer:** Informasi hak cipta dan tautan media sosial (GitHub, LinkedIn, Email).

## Teknologi yang Digunakan
- **HTML5** (Struktur semantik)
- **CSS3** (Flexbox, Grid, dan *Media Queries* untuk responsivitas 375 px – 1280 px tanpa *overflow*)
- **JavaScript (ES6+)** (Manipulasi DOM dan interaktivitas sisi klien)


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
