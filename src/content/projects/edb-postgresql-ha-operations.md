---
title: "Enterprise PostgreSQL / EDB High Availability & DR Operations"
titleEn: "Enterprise PostgreSQL / EDB High Availability & DR Operations"
summary: "Operasional & dukungan database PostgreSQL/EDB di atas Red Hat Enterprise Linux (RHEL): konfigurasi HA dengan EFM, connection pooling PgBouncer, backup/recovery Barman, serta monitoring PEM."
summaryEn: "Enterprise PostgreSQL/EDB database support on Red Hat Enterprise Linux (RHEL): HA setups with EFM, PgBouncer connection pooling, Barman backup/recovery, and PEM monitoring."
category: "database-infra"
kind: "case-study"
date: "2026-10"
period: "Okt 2026 – Sekarang"
periodEn: "Oct 2026 – Present"
featured: true
order: 1
techStack:
  - "PostgreSQL"
  - "EnterpriseDB (EDB)"
  - "RHEL"
  - "EFM"
  - "PEM"
  - "Barman"
  - "PgBouncer"
highlights:
  - "Menjaga ketersediaan sistem database client melalui topologi High Availability (HA) dengan EDB Failover Manager (EFM)."
  - "Optimalisasi koneksi aplikasi menggunakan PgBouncer dan strategi backup/recovery terstandar dengan Barman."
  - "Monitoring kesehatan database melalui Postgres Enterprise Manager (PEM) serta menjadi titik kontak teknis utama klien."
highlightsEn:
  - "Maintain client database availability via High Availability (HA) topologies using EDB Failover Manager (EFM)."
  - "Optimize application connections with PgBouncer and manage standardized backup/recovery workflows with Barman."
  - "Monitor database health through Postgres Enterprise Manager (PEM) and act as primary technical point of contact for clients."
---

## Konteks & Peran

Sebagai **Database Engineer** *(Customer Service & Support — Data ITM)* di **PT IT Group Indonesia**, fokus utama saya adalah memastikan sistem database enterprise client berbasis **PostgreSQL & EnterpriseDB (EDB)** di atas **Red Hat Enterprise Linux (RHEL)** berjalan stabil, aman, dan selalu tersedia (*continuous system availability*).

> **Catatan privasi:** Studi kasus ini disusun secara umum tanpa menyertakan nama klien, alamat IP, kredensial, maupun konfigurasi rahasia perusahaan.

## Arsitektur Stack Utama

```text
[ Client Applications ]
          │
     [ PgBouncer ]  ── Connection pooling & concurrency control
          │
   ┌──────┴──────────────────────┐
   │  EDB / PostgreSQL on RHEL   │
   │  Primary  ◄── EFM ──► Standby (Streaming Replication & Failover)
   └──────┬──────────────────────┘
          │
   ┌──────┴─────────┐       ┌──────────────┐
   │     Barman     │       │     PEM      │
   │ Backup & PITR  │       │  Monitoring  │
   └────────────────┘       └──────────────┘
```

## Tanggung Jawab Teknis

- **High Availability & Resilience:** Mendukung operasional cluster Primary–Standby menggunakan **EDB Failover Manager (EFM)** untuk deteksi gangguan dan mekanisme failover terkendali.
- **Connection Pooling:** Membantu pengelolaan **PgBouncer** agar beban koneksi aplikasi terhadap instance database tetap efisien dan stabil.
- **Backup, Archival & Disaster Recovery:** Menjalankan backup terjadwal, retensi WAL, dan menjaga prosedur recovery berbasis **Barman** untuk meminimalkan waktu pemulihan (*RTO/RPO*).
- **Monitoring & Observability:** Memantau metrik performa, replikasi, dan status server melalui **Postgres Enterprise Manager (PEM)** (dan mulai mengeksplorasi Grafana untuk visualisasi metrik).
- **Administrasi, Keamanan & Migrasi:** Menangani manajemen user, privilege & permission, security patching, upgrade/migrasi database, serta menjawab kebutuhan teknis dan query dari tim klien.

## Mengapa Ini Menjadi Fondasi Menuju Data Engineering

Pengalaman langsung mengoperasikan database OLTP enterprise di production membentuk pemahaman mendalam tentang **reliabilitas storage, replikasi, connection management, performa SQL, dan disiplin backup/recovery** — fondasi penting sebelum merancang arsitektur ETL/ELT dan data platform skala besar.
