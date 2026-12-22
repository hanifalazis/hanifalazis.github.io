export interface BilingualText {
  id: string;
  en: string;
}

export interface ExperienceSection {
  heading: BilingualText;
  bullets: { id: string[]; en: string[] };
}

export interface ExperienceItem {
  id: string;
  role: BilingualText;
  subtitle?: BilingualText;
  company: string;
  location: string;
  period: BilingualText;
  bullets?: { id: string[]; en: string[] };
  sections?: ExperienceSection[];
  tags: string[];
  badge?: BilingualText;
}

export interface SkillItem {
  name: string;
  iconLight?: string;
  iconDark?: string;
  monogram?: string;
}

export interface SkillGroup {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  items: SkillItem[];
}

export const SITE = {
  name: 'Muhammad Hanif Al Azis',
  brand: 'Hifaliz',
  url: 'https://hifaliz.com',
  email: 'hanif@hifaliz.com',
  linkedinUrl: 'https://linkedin.com/in/hanifalazis',
  githubUrl: 'https://github.com/hanifalazis',
  cvUrl: '/assets/files/Muhammad_Hanif_Al_Azis_CV.pdf',
  profileImage: '/assets/images/profile.webp',
  location: 'Bekasi / Jakarta, Indonesia',
} as const;

export const MOS_BADGE = {
  title: 'Microsoft Office Specialist: Excel Expert (Microsoft 365 Apps)',
  url: 'https://www.credly.com/badges/c255fd56-d58f-4cb8-9e71-7ee6591e59de/public_url',
  image: '/assets/images/microsoft-office-specialist-excel-expert-microsoft-365-apps.png',
} as const;

export const CORE_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'itgroup',
    role: {
      id: 'Database Engineer',
      en: 'Database Engineer',
    },
    subtitle: {
      id: 'Posisi resmi: Customer Service & Support Engineer (Data ITM)',
      en: 'Official title: Customer Service & Support Engineer (Data ITM)',
    },
    company: 'PT IT Group Indonesia',
    location: 'Jakarta Selatan',
    period: {
      id: 'Okt 2026 – Sekarang',
      en: 'Oct 2026 – Present',
    },
    badge: {
      id: 'Saat Ini',
      en: 'Current',
    },
    bullets: {
      id: [
        'Menangani dukungan dan operasional database enterprise client (PostgreSQL / EDB) di atas Red Hat Enterprise Linux (RHEL) untuk menjaga ketersediaan sistem.'
      ],
      en: [
        'Provide enterprise database support and operations (PostgreSQL / EDB) on Red Hat Enterprise Linux (RHEL) to ensure continuous system availability.'
      ],
    },
    tags: ['PostgreSQL', 'EDB', 'RHEL', 'EFM', 'PEM', 'Barman', 'PgBouncer'],
  },
  {
    id: 'kai',
    role: {
      id: 'Master Data Specialist / Data Cleansing Engineer',
      en: 'Master Data Specialist / Data Cleansing Engineer',
    },
    subtitle: {
      id: 'Transisi dari Vendor (PT Fan Integrasi Teknologi) ke Direct Individual Contractor',
      en: 'Transitioned from Vendor – PT Fan Integrasi Teknologi to Direct Individual Contractor',
    },
    company: 'PT Kereta Api Indonesia (Persero)',
    location: 'Bandung',
    period: {
      id: 'Feb 2025 – Okt 2026',
      en: 'Feb 2025 – Oct 2026',
    },
    sections: [
      {
        heading: {
          id: '1. Relational Master Data Preparation & Governance',
          en: '1. Relational Master Data Preparation & Governance',
        },
        bullets: {
          id: [
            'End-to-End Schema Mapping: Memetakan dan menyusun master data operasional armada sarana nasional (lokomotif, kereta, dan gerbong) pada aplikasi pemeliharaan internal New ROSCHA.',
            'Multi-Entity Relationship Modeling: Menghubungkan tasklist, checksheet, jabatan, role pengguna, dan lokasi kerja ke dalam skema relasional terpadu agar setiap unit lapangan tahu persis tugas, role, dan lokasi pengerjaannya.',
            'Data Patching & Template Design: Menstandarisasi data operasional eksisting (~90% baseline siap mapping) sekaligus melengkapi atribut kosong, memperbaiki anomali, dan membuat template checksheet serta tasklist baru dari nol saat data awal belum lengkap.',
            'SQL Optimization & Pre-Production Auditing: Menjalankan pembaruan SQL CTE kompleks dan audit database untuk menyelesaikan konflik logika, menghilangkan anomali data, dan memvalidasi integritas baseline sebelum migrasi ke produksi.',
          ],
          en: [
            'End-to-End Schema Mapping: Mapped and structured operational master data across nationwide rolling stock assets (locomotives, carriages, and wagons) within the internal New ROSCHA maintenance application.',
            'Multi-Entity Relationship Modeling: Linked tasklists, checksheets, job titles, user roles, and work locations into a unified relational schema—ensuring every field unit knew precisely what task to perform, under which role, and at which facility.',
            'Data Patching & Template Design: Standardized existing operational records (~90% baseline ready for mapping) while proactively patching missing attributes, correcting anomalies, and building new checksheet and tasklist templates from scratch whenever existing data was incomplete.',
            'SQL Optimization & Pre-Production Auditing: Executed complex SQL CTE updates and database audits to resolve logic conflicts, eliminate data anomalies, and validate baseline integrity prior to live production migration.',
          ],
        },
      },
      {
        heading: {
          id: '2. Application & Database Production Support (Tier-2)',
          en: '2. Application & Database Production Support (Tier-2)',
        },
        bullets: {
          id: [
            'Centralized Operational Helpdesk: Menjadi titik dukungan teknis kantor pusat bagi tim depo dan balaiyasa di berbagai wilayah yang menggunakan sistem pemeliharaan sarana internal.',
            'Database Log Investigation & Troubleshooting: Mendiagnosis error aplikasi dari laporan pengguna dengan memeriksa log database, melacak akar masalah langsung di lapisan data, dan menerapkan perbaikan sesuai cakupan wewenang.',
            'Data Remediation & Reversals: Memperbaiki kesalahan input kritis dari lapangan—seperti mengembalikan (revert) entri pemeliharaan yang keliru disetujui dan membutuhkan intervensi tingkat kantor pusat.',
            'Access Governance & Change Management: Menangani pengecualian multi-role NIPP rutin (bagi personel yang merangkap peran di lapangan) dan panduan penggunaan secara mandiri, serta mengeskalasi perubahan data atau hak akses berisiko tinggi ke manajemen untuk persetujuan.',
          ],
          en: [
            'Centralized Operational Helpdesk: Served as the headquarters technical support point for regional depo and balaiyasa teams using the internal rolling stock maintenance system.',
            'Database Log Investigation & Troubleshooting: Diagnosed user-reported application errors by inspecting database logs, tracing root causes directly at the data layer, and applying fixes when within scope.',
            'Data Remediation & Reversals: Corrected critical input errors from the field—such as reverting mistakenly approved maintenance entries that required headquarters-level intervention.',
            'Access Governance & Change Management: Handled routine multi-role NIPP exceptions (for personnel covering dual roles in the field) and usage guidance independently, while escalating high-risk data or permission modifications to management for approval.',
          ],
        },
      },
      {
        heading: {
          id: '3. Rollingstock Healthiness Index (RHI) Architecture',
          en: '3. Rollingstock Healthiness Index (RHI) Architecture',
        },
        bullets: {
          id: [
            'Data Mapping Frameworks: Menyusun framework pemetaan data dan kamus data (data dictionary) yang menghubungkan data pemeliharaan operasional mentah ke arsitektur Rollingstock Healthiness Index (RHI).',
          ],
          en: [
            'Data Mapping Frameworks: Established data mapping frameworks and data dictionaries connecting raw operational maintenance data to the Rollingstock Healthiness Index (RHI) architecture.',
          ],
        },
      },
    ],
    tags: [
      'PostgreSQL',
      'SQL CTE',
      'Relational Modeling',
      'Master Data Governance',
      'Tier-2 DB Support',
      'DBeaver',
      'New ROSCHA',
      'RHI',
    ],
  },
];

export const EARLIER_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'aetozee',
    role: { id: 'Person in Charge (PIC)', en: 'Person in Charge (PIC)' },
    company: 'Aetozee Aesthetic Galaxy',
    location: 'Bekasi',
    period: { id: 'Jun 2024 – Sep 2024', en: 'Jun 2024 – Sep 2024' },
    bullets: {
      id: [
        'Menyusun dan menganalisis laporan keuangan (laba rugi & neraca), merancang sistem faktur, serta berkoordinasi dengan distributor untuk efisiensi supply chain.',
      ],
      en: [
        'Prepared financial statements (P&L and balance sheet), implemented a streamlined invoicing workflow, and coordinated with distributors on supply chain efficiency.',
      ],
    },
    tags: ['Financial Reporting', 'Supply Chain'],
  },
  {
    id: 'bsba',
    role: { id: 'Manajer Operasional', en: 'Operations Manager' },
    company: 'Bakso Sehat Bakso Atom (PT Citra Tirta Alam Buana)',
    location: 'Bekasi',
    period: { id: 'Sep 2023 – Sep 2024', en: 'Sep 2023 – Sep 2024' },
    bullets: {
      id: [
        'Mengelola operasional multi-outlet & meluncurkan 2 cabang baru, menganalisis penjualan mingguan/bulanan, serta mengoptimalkan inventaris untuk menekan waste.',
      ],
      en: [
        'Managed multi-outlet operations and launched 2 new branches, analyzed weekly/monthly sales data, and optimized inventory to reduce waste.',
      ],
    },
    tags: ['Operations', 'Inventory Analytics'],
  },
  {
    id: 'beifimil',
    role: { id: 'Co-Founder', en: 'Co-Founder' },
    company: "Bei'fimil Skincare",
    location: 'Bekasi',
    period: { id: 'Okt 2022 – Mar 2024', en: 'Oct 2022 – Mar 2024' },
    bullets: {
      id: [
        'Menyusun rencana bisnis, legalitas (termasuk HKI), cetak biru operasional, dan kolaborasi pengembangan produk dengan pihak maklon.',
      ],
      en: [
        'Led business planning, legal setup (including IPR), operational blueprints, and product development with third-party manufacturers.',
      ],
    },
    tags: ['Business Planning', 'Product Development'],
  },
  {
    id: 'unggul',
    role: { id: 'Marketing Staff', en: 'Marketing Staff' },
    company: 'Unggul Generasi Propertindo',
    location: 'Bekasi',
    period: { id: 'Jul 2021 – Jul 2022', en: 'Jul 2021 – Jul 2022' },
    bullets: {
      id: [
        'Mengelola kampanye iklan berbayar media sosial, menganalisis performa kampanye, dan melatih anggota tim baru.',
      ],
      en: [
        'Managed paid social media ad campaigns, analyzed campaign performance for optimization, and trained new team members.',
      ],
    },
    tags: ['Digital Marketing', 'Performance Analysis'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'core',
    title: {
      id: 'Database & Infrastruktur',
      en: 'Database & Infrastructure',
    },
    subtitle: {
      id: 'Operasional database enterprise, arsitektur relasional, dan tata kelola data.',
      en: 'Enterprise database operations, relational architecture, and data governance.',
    },
    items: [
      {
        name: 'PostgreSQL',
        iconLight: 'https://cdn.simpleicons.org/postgresql',
        iconDark: 'https://cdn.simpleicons.org/postgresql/ffffff',
      },
      { name: 'EnterpriseDB (EDB)', monogram: 'EDB' },
      { name: 'EDB Failover Manager (EFM)', monogram: 'EFM' },
      { name: 'Postgres Enterprise Manager (PEM)', monogram: 'PEM' },
      { name: 'Barman', monogram: 'BM' },
      { name: 'PgBouncer', monogram: 'PGB' },
      {
        name: 'Red Hat Enterprise Linux (RHEL)',
        iconLight: 'https://cdn.simpleicons.org/redhat',
        iconDark: 'https://cdn.simpleicons.org/redhat/ffffff',
      },
      {
        name: 'SQL (CTE & Indexing)',
        iconLight: '/assets/icons/database-svgrepo-com.svg',
        iconDark: '/assets/icons/database-1-svgrepo-com.svg',
      },
      { name: 'Relational Data Modeling', monogram: 'ERD' },
      { name: 'Data Governance & QA', monogram: 'DQA' },
      {
        name: 'DBeaver',
        iconLight: 'https://cdn.simpleicons.org/dbeaver',
        iconDark: 'https://cdn.simpleicons.org/dbeaver/ffffff',
      },
    ],
  },
  {
    id: 'analytics',
    title: {
      id: 'Data Analytics & BI',
      en: 'Data Analytics & BI',
    },
    subtitle: {
      id: 'Analisis data, transformasi spreadsheet, dan visualisasi pelaporan bisnis.',
      en: 'Data analysis, spreadsheet transformation, and business intelligence reporting.',
    },
    items: [
      {
        name: 'Microsoft Excel (MOS Expert)',
        iconLight: '/assets/icons/brand-microsoft-excel-svgrepo-com.svg',
      },
      { name: 'Power Query', monogram: 'PQ' },
      {
        name: 'Google Sheets',
        iconLight: 'https://cdn.simpleicons.org/googlesheets',
        iconDark: 'https://cdn.simpleicons.org/googlesheets/ffffff',
      },
      {
        name: 'Python',
        iconLight: '/assets/icons/python-icon.svg',
      },
      {
        name: 'Pandas',
        iconLight: 'https://cdn.simpleicons.org/pandas',
        iconDark: 'https://cdn.simpleicons.org/pandas/ffffff',
      },
      {
        name: 'NumPy',
        iconLight: 'https://cdn.simpleicons.org/numpy',
        iconDark: 'https://cdn.simpleicons.org/numpy/ffffff',
      },
      {
        name: 'Matplotlib',
        iconLight: '/assets/icons/matplotlib.svg',
      },
      {
        name: 'MySQL',
        iconLight: 'https://cdn.simpleicons.org/mysql',
        iconDark: 'https://cdn.simpleicons.org/mysql/ffffff',
      },
      {
        name: 'BigQuery',
        iconLight: 'https://cdn.simpleicons.org/googlebigquery',
        iconDark: 'https://cdn.simpleicons.org/googlebigquery/ffffff',
      },
      {
        name: 'Power BI',
        iconLight: '/assets/icons/Power-BI.svg',
        iconDark: '/assets/icons/powerbi-svgrepo-com.svg',
      },
      {
        name: 'Tableau',
        iconLight: '/assets/icons/tableau-icon-svgrepo-com.svg',
      },
      {
        name: 'Looker Studio',
        iconLight: '/assets/icons/looker-icon-svgrepo-com.svg',
      },
    ],
  },
  {
    id: 'familiar',
    title: {
      id: 'Tools Pendukung',
      en: 'Additional Tools',
    },
    subtitle: {
      id: 'Lingkungan lab, otomasi ringan, dan proyek mandiri.',
      en: 'Lab environments, scripting, and personal projects.',
    },
    items: [
      {
        name: 'Linux (Ubuntu)',
        iconLight: 'https://cdn.simpleicons.org/ubuntu',
        iconDark: 'https://cdn.simpleicons.org/ubuntu/ffffff',
      },
      {
        name: 'Bash',
        iconLight: 'https://cdn.simpleicons.org/gnubash',
        iconDark: 'https://cdn.simpleicons.org/gnubash/ffffff',
      },
      {
        name: 'Docker',
        iconLight: 'https://cdn.simpleicons.org/docker',
        iconDark: 'https://cdn.simpleicons.org/docker/ffffff',
      },
      { name: 'Microsoft Azure VM', monogram: 'AZ' },
      {
        name: 'Git & GitHub Actions',
        iconLight: 'https://cdn.simpleicons.org/githubactions',
        iconDark: 'https://cdn.simpleicons.org/githubactions/ffffff',
      },
      {
        name: 'Grafana',
        iconLight: 'https://cdn.simpleicons.org/grafana',
        iconDark: 'https://cdn.simpleicons.org/grafana/ffffff',
      },
      {
        name: 'Redis',
        iconLight: 'https://cdn.simpleicons.org/redis',
        iconDark: 'https://cdn.simpleicons.org/redis/ffffff',
      },
    ],
  },
];
