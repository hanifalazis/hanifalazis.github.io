# Portfolio Website — Muhammad Hanif Al-Azis

Website portofolio pribadi Muhammad Hanif Al-Azis ([hifaliz.com](https://hifaliz.com)) — **Database Engineer** yang berfokus pada operasional database Enterprise PostgreSQL / EDB di atas RHEL, Master Data Governance, dan Business Intelligence.

## Tech Stack

- **Framework:** [Astro](https://astro.build/) 7
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) v4 (`@tailwindcss/vite`) + custom CSS di `src/styles/global.css`
- **Bahasa:** TypeScript & Astro Components
- **Konten Proyek:** Astro Content Collections (`src/content/projects/*.md`)
- **SEO & Sitemap:** `@astrojs/sitemap` (`sitemap-index.xml`) + `public/robots.txt`
- **Deployment:** GitHub Actions → GitHub Pages (Node.js 24)

## Fitur Utama

- **Bilingual (ID/EN):** Dropdown pemilih bahasa yang memperbarui teks antarmuka secara langsung melalui `src/data/i18n.ts` dan `src/data/profile.ts`.
- **Dark/Light Mode Interaktif:** Toggle tema dengan full-screen *celestial transition* (matahari, bulan, dan bintang) serta persistensi di `localStorage`.
- **Navigasi & UX:** Scroll-spy aktif (garis bawah desktop & indikator kiri mobile), URL bersih tanpa `#hash`, smooth scroll, logo gulir ke atas tanpa reload, mobile drawer responsif, dan tombol *Back-to-Top*.
- **Custom Inline SVG Cursor & Particle Trail:** Panah *dart* (default) dan tangan menunjuk (hover interaktif) yang adaptif light/dark dengan hotspot presisi, disertai jejak partikel biru. Otomatis nonaktif pada perangkat sentuh dan saat `prefers-reduced-motion` aktif.
- **Detail Visual & Animasi:** Aura ring + orbit gradient ring pada foto profil, typing effect di hero, shimmer hover pada badge MOS Excel Expert 365, efek snow-particle pada tech stack chips, dan scroll reveal ringan.
- **Projects Showcase:** 8 studi kasus dan proyek berbasis Markdown Content Collections dengan halaman detail (`/projects/[slug]`) serta filter kategori.
- **Pratinjau CV PDF:** Tombol CV membuka file PDF langsung di tab baru (`public/assets/files/Muhammad_Hanif_Al_Azis_CV.pdf`).

## Struktur Proyek

```text
├── .github/
│   └── workflows/
│       └── deploy.yml                # Workflow build & deploy ke GitHub Pages
├── public/
│   ├── CNAME                         # Custom domain (hifaliz.com)
│   ├── robots.txt                    # Aturan crawler & tautan sitemap-index.xml
│   └── assets/
│       ├── files/                    # File CV PDF
│       ├── icons/                    # Favicon, bendera bahasa, dan ikon tech stack
│       └── images/                   # Foto profil, badge sertifikasi, screenshot proyek
├── src/
│   ├── content.config.ts             # Skema Content Collections
│   ├── components/
│   │   ├── About.astro
│   │   ├── Experience.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── Metrics.astro
│   │   ├── Projects.astro
│   │   └── Skills.astro
│   ├── content/
│   │   └── projects/                 # 8 file Markdown proyek & studi kasus
│   ├── data/
│   │   ├── i18n.ts                   # Kamus terjemahan ID/EN
│   │   └── profile.ts                # Data profil, pengalaman, metrik, dan tech stack
│   ├── layouts/
│   │   └── BaseLayout.astro          # Shell HTML, meta SEO, tema, i18n, dan skrip UX
│   ├── pages/
│   │   ├── 404.astro                 # Halaman error kustom
│   │   ├── index.astro               # Halaman utama
│   │   └── projects/
│   │       └── [slug].astro          # Halaman detail proyek dinamis
│   └── styles/
│       └── global.css                # Tailwind v4, variabel tema, animasi, dan kursor SVG
├── AGENTS.md                         # Aturan tata kelola untuk AI coding agent
├── astro.config.mjs                  # Konfigurasi Astro, Vite Tailwind, dan sitemap
├── package.json                      # Dependensi & skrip npm
└── tsconfig.json                     # Konfigurasi TypeScript
```

## Menjalankan Secara Lokal

Prasyarat: **Node.js `>= 22.23.4`** (disarankan Node.js 24).

```powershell
# Instal dependensi
npm install

# Jalankan dev server di http://localhost:4321
npm run dev

# Build produksi ke folder dist/
npm run build

# Pratinjau hasil build produksi
npm run preview
```

## Deployment

Deployment berjalan otomatis ke GitHub Pages melalui [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) setiap kali ada push ke branch `main`.

Pastikan pada repositori GitHub:
**Settings → Pages → Build and deployment → Source** disetel ke **GitHub Actions**.

## Lisensi

Seluruh konten dan kode sumber dibuat untuk keperluan portofolio pribadi. Silakan gunakan sebagai referensi; untuk penggunaan ulang penuh, harap hubungi pemilik repositori terlebih dahulu.
