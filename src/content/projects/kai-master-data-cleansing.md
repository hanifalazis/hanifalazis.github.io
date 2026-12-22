---
title: "Master Data Governance, Tier-2 DB Support & RHI Architecture"
titleEn: "Master Data Governance, Tier-2 DB Support & RHI Architecture"
summary: "Tata kelola master data relasional armada nasional pada aplikasi New ROSCHA, audit SQL CTE pra-produksi, dukungan Tier-2 di lapisan log database, serta arsitektur pemetaan Rollingstock Healthiness Index (RHI)."
summaryEn: "Nationwide rolling stock relational master data governance in New ROSCHA, pre-production SQL CTE auditing, Tier-2 database-layer troubleshooting, and Rollingstock Healthiness Index (RHI) mapping architecture."
category: "database-infra"
kind: "case-study"
date: "2026-07"
period: "Feb 2025 – Okt 2026"
periodEn: "Feb 2025 – Oct 2026"
featured: true
order: 2
techStack:
  - "PostgreSQL"
  - "SQL CTE"
  - "Relational Modeling"
  - "Tier-2 DB Support"
  - "DBeaver"
  - "Data Governance"
highlights:
  - "Memetakan skema relasional master data armada nasional (lokomotif, kereta, dan gerbong) di aplikasi New ROSCHA."
  - "Dukungan produksi Tier-2 terpusat: inspeksi log database, perbaikan akar masalah data, revert entri kritis, dan tata kelola akses multi-role NIPP."
  - "Menyusun framework pemetaan data dan kamus data yang menghubungkan data pemeliharaan operasional ke arsitektur Rollingstock Healthiness Index (RHI)."
highlightsEn:
  - "Mapped relational master data schemas for nationwide rolling stock assets (locomotives, carriages, and wagons) in New ROSCHA."
  - "Centralized Tier-2 production support: database log investigation, data-layer root cause fixes, critical entry reversals, and multi-role NIPP access governance."
  - "Established data mapping frameworks and data dictionaries connecting raw operational maintenance data to the Rollingstock Healthiness Index (RHI) architecture."
---

## Konteks & Progresi Peran

Proyek transformasi digital ekosistem pemeliharaan armada **PT Kereta Api Indonesia (Persero)** di Bandung — dimulai sebagai **Data Cleansing Engineer** melalui vendor *PT Fan Integrasi Teknologi* hingga bertransisi menjadi **Direct Individual Contractor** sebagai **Master Data Specialist** (`Feb 2025 – Okt 2026`).

> **Catatan privasi:** Data internal, skema tabel asli, serta konfigurasi operasional sensitif tidak dipublikasikan.

## Alur Arsitektur Data

```text
[ Operational Assets: Nationwide ]
                  │
     [ Relational Schema Mapping ]  ── Tasklists, Checksheets, Roles, Locations
                  │
    [ SQL CTE Audit & Patching ]    ── Resolusi konflik logika & validasi baseline
                  │
      [ New ROSCHA Production ]     ◄── Tier-2 DB Log Troubleshooting & Governance
                  │
   [ RHI Mapping & Data Dictionary ]
```

## 1. Relational Master Data Preparation & Governance

- **End-to-End Schema Mapping:** Memetakan dan menyusun master data operasional armada nasional (lokomotif, kereta, dan gerbong) di aplikasi pemeliharaan internal **New ROSCHA**.
- **Multi-Entity Relationship Modeling:** Menghubungkan `tasklist`, `checksheet`, jabatan, role pengguna, dan lokasi kerja ke dalam satu skema relasional terpadu agar setiap unit lapangan tahu persis tugas yang dikerjakan, di bawah role apa, dan di fasilitas mana.
- **Data Patching & Template Design:** Menstandarisasi data operasional eksisting (~90% baseline siap mapping) sekaligus melengkapi atribut yang kurang, memperbaiki anomali, dan membangun template checksheet serta tasklist baru dari nol saat data awal belum lengkap.
- **SQL Optimization & Pre-Production Auditing:** Menjalankan pembaruan **SQL CTE** kompleks dan audit database untuk menyelesaikan konflik logika, mengeliminasi anomali data, serta memvalidasi integritas baseline sebelum migrasi ke lingkungan produksi.

## 2. Application & Database Production Support (Tier-2)

- **Centralized Operational Helpdesk:** Menjadi titik dukungan teknis kantor pusat bagi tim depo dan balaiyasa di berbagai wilayah yang menggunakan sistem pemeliharaan sarana internal.
- **Database Log Investigation & Troubleshooting:** Mendiagnosis error aplikasi dari laporan pengguna dengan memeriksa log database, melacak akar masalah langsung di lapisan data, dan menerapkan perbaikan ketika masih dalam cakupan wewenang.
- **Data Remediation & Reversals:** Memperbaiki kesalahan input kritis dari lapangan—termasuk mengembalikan (*revert*) entri pemeliharaan yang keliru disetujui dan membutuhkan intervensi kantor pusat.
- **Access Governance & Change Management:** Menangani pengecualian multi-role **NIPP** rutin (untuk personel yang merangkap peran di lapangan) dan panduan penggunaan secara mandiri, serta mengeskalasi perubahan data atau hak akses berisiko tinggi ke manajemen untuk persetujuan.

## 3. Rollingstock Healthiness Index (RHI) Architecture

- **Data Mapping Frameworks:** Menyusun framework pemetaan data dan kamus data (*data dictionary*) yang menghubungkan data pemeliharaan operasional mentah ke arsitektur **Rollingstock Healthiness Index (RHI)**.
