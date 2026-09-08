# AI Agent Governance Rules — Design System Policy

## 1. Context & Architecture
- **Framework:** Jekyll Static Site Generator.
- **Style Source of Truth:** `assets/css/tokens.css` dan `docs/design-system-audit.md`.
- **Tech Stack:** Vanilla CSS (`style.css`, `projects.css`, `cookie-consent.css`) yang terhubung dengan variabel global `tokens.css`.

## 2. Allowed & Forbidden Scopes
- **Allowed Component & UI Scope (Safe to Refactor/Edit):**
  - `_data/`
  - `_layouts/`
  - `_projects/`
  - `assets/`
  - `index.html`
- **Forbidden Paths (DO NOT MODIFY OR REFRAIN FROM EDITING):**
  - Folder `service/` (beserta seluruh sub-file di dalamnya)
  - File halaman statis/konfig: `README.md`, `CNAME`, `robots.txt`, `.pages.yml`, `_config.yml`

## 3. UI Refactoring Rules
Saat membuat komponen baru atau me-refactor komponen lama:

1. **NO HARDCODED VALUES:**
   - Dilarang menulis warna hex (`#2a5da8`), ukuran pixel spacing, atau border radius manual.
   - Selalu gunakan variabel CSS dari `assets/css/tokens.css`.

2. **Aturan Warna Semantik:**
   - Background: `var(--color-bg-primary)`, `var(--color-bg-secondary)`, `var(--color-bg-tertiary)`
   - Teks: `var(--color-text-primary)`, `var(--color-text-secondary)`, `var(--color-text-muted)`
   - Utama/Aksi: `var(--color-primary)`, `var(--color-primary-hover)`, `var(--color-primary-active)`
   - Border: `var(--color-border)`, `var(--color-border-hover)`

3. **Aturan Layout & Spacing:**
   - Gunakan token spacing (`var(--space-xs)` sampai `var(--space-2xl)`) untuk padding/margin internal komponen.
   - Jaga padding berbasis persentase (seperti `1.5rem 7%`) pada wrapper section utama agar tampilan tetap responsif.

4. **Typography & Visual Style:**
   - Gunakan token fluid typography (`var(--fs-body)`, `var(--fs-h1)`, dll.).
   - Pertahankan estetika glassmorphism (`backdrop-filter`, background `rgba()` transparan).
   - Pastikan mendukung penuh mode gelap dan terang (`html[data-theme='light']`).

5. **Mencegah UI Drift:**
   - Gunakan animasi interaksi dan transisi yang sudah ada (`var(--duration-base)`).
   - Dilarang merombak ulang (*redesign*) tata letak visual halaman kecuali diminta secara eksplisit.