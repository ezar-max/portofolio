import type { NavSectionId } from '../types/models';

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang Saya' },
  { id: 'pendidikan', label: 'Pendidikan' },
  { id: 'prestasi', label: 'Prestasi' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'keahlian', label: 'Keahlian' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'cita-cita', label: 'Cita-Cita' },
  { id: 'kontak', label: 'Kontak' },
];

export interface GitHubProject {
  slug: string;
  name: string;
  category: string;
  year: string;
  description: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
}

export const GITHUB_PROFILE = {
  username: 'ezar-max',
  url: 'https://github.com/ezar-max',
  avatarUrl: 'https://avatars.githubusercontent.com/u/225702481?v=4',
  school: 'SMKN 1 Gunung Putri',
  department: 'Rekayasa Perangkat Lunak (RPL)',
  location: 'Bogor, Jawa Barat, Indonesia',
  repoCount: 6,
};

export const GITHUB_PROJECTS: GitHubProject[] = [
  {
    slug: 'absensi-guru',
    name: 'Aplikasi Absensi Guru Sekolah',
    category: 'Mobile & Web System',
    year: '2026',
    description:
      'Sistem pencatatan kehadiran guru per jam pelajaran di SMKN 1 Gunungputri oleh sekretaris kelas lewat aplikasi mobile Android, lengkap dengan panel admin web real-time dan notifikasi pengingat.',
    highlights: [
      'Aplikasi mobile Android (Expo / React Native TypeScript)',
      'Backend REST API Laravel & panel admin web pemantauan real-time',
      'Rekapitulasi laporan kehadiran dan manajemen data master',
    ],
    stack: ['Laravel', 'PHP', 'TypeScript', 'Expo / React Native', 'Blade'],
    repoUrl: 'https://github.com/ezar-max/absensi-guru',
  },
  {
    slug: 'lentera-pustaka',
    name: 'Lentera Pustaka — Perpustakaan Digital',
    category: 'Full-Stack + AI',
    year: '2026',
    description:
      'Sistem informasi perpustakaan digital dengan persetujuan keanggotaan admin, alur sirkulasi peminjaman 7 tahap, sistem poin denda, grafik statistik, laporan PDF, serta Chatbot AI Gemini & Live Chat.',
    highlights: [
      'Sirkulasi 7 tahap transaksional & manajemen stok akurat',
      'Integrasi Chatbot AI Gemini & Live Chat petugas/admin',
      'Ekspor laporan PDF (DomPDF) dan statistik interaktif Chart.js',
    ],
    stack: ['Laravel 13', 'PHP 8.3', 'Blade', 'Alpine.js', 'Chart.js', 'Gemini AI'],
    repoUrl: 'https://github.com/ezar-max/lentera-pustaka',
  },
  {
    slug: 'lspv3',
    name: 'Sistem Informasi LSP P-1 SMKN 1 Gunungputri',
    category: 'Enterprise Web App',
    year: '2026',
    description:
      'Platform manajemen Lembaga Sertifikasi Profesi (LSP) P-1 sekolah untuk mendigitalisasi proses pendaftaran asesi, formulir APL.01 & APL.02, penugasan asesor, hingga pencatatan hasil asesmen.',
    highlights: [
      'Manajemen asesi, dokumen persyaratan, & formulir APL.01/APL.02',
      'Penugasan asesor dan verifikasi kelengkapan sertifikasi',
      'Kontrol hak akses berbasis peran pengguna (RBAC)',
    ],
    stack: ['Laravel 11', 'PHP 8.2', 'Blade', 'Tailwind CSS v4', 'Vite'],
    repoUrl: 'https://github.com/ezar-max/lspv3',
  },
  {
    slug: 'katombaa',
    name: 'Katoomba Greenpark — Web Wisata & CMS',
    category: 'Laravel + React SPA',
    year: '2026',
    description:
      'Website promosi destinasi wisata Katoomba Greenpark (Gunung Putri, Bogor) beserta CMS Admin Dashboard SPA menggunakan arsitektur Laravel backend API dan React 19.',
    highlights: [
      'Landing page destinasi wisata dengan desain visual modern',
      'Dashboard admin SPA terintegrasi REST API Laravel',
      'Dibangun dengan React 19, Tailwind CSS v4, dan Vite',
    ],
    stack: ['Laravel', 'PHP 8.3', 'React 19', 'JavaScript', 'Tailwind CSS v4'],
    repoUrl: 'https://github.com/ezar-max/katombaa',
  },
  {
    slug: 'teksika',
    name: 'Teksika — Pemesanan Jasa Tukang',
    category: 'Service Platform',
    year: '2026',
    description:
      'Aplikasi web untuk memudahkan pengguna mencari, memilih, dan memesan layanan jasa tukang profesional secara terstruktur lengkap dengan pembuatan dokumen PDF.',
    highlights: [
      'Alur pencarian dan pemesanan layanan jasa berbasis web',
      'Pembuatan dokumen & laporan otomatis menggunakan DomPDF',
      'Antarmuka bersih dengan Tailwind CSS v4 & Axios',
    ],
    stack: ['Laravel 12', 'PHP 8.2', 'Blade', 'Tailwind CSS v4', 'DomPDF'],
    repoUrl: 'https://github.com/ezar-max/teksika',
  },
  {
    slug: 'gunungputri-square',
    name: 'Gunung Putri Square',
    category: 'React + Laravel Web',
    year: '2026',
    description:
      'Proyek website properti modern & responsif yang memadukan antarmuka berbasis komponen React 19 dengan fondasi backend Laravel yang rapi dan mudah dikembangkan.',
    highlights: [
      'Komponen UI React 19 reusable & layout responsif',
      'Integrasi frontend modern dengan struktur backend Laravel 13',
      'Fokus pada konsistensi visual dan maintainability kode',
    ],
    stack: ['React 19', 'Laravel 13', 'JavaScript', 'Tailwind CSS v4', 'Lucide'],
    repoUrl: 'https://github.com/ezar-max/gunungputri-square',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Backend & Database',
    tag: 'SERVER',
    items: ['PHP 8.2 / 8.3', 'Laravel 11–13', 'REST API Design', 'Eloquent ORM', 'MySQL / SQLite', 'DomPDF', 'RBAC & Auth'],
  },
  {
    title: 'Frontend & 3D Web',
    tag: 'CLIENT',
    items: ['React 19', 'TypeScript', 'JavaScript (ES6+)', 'Blade & Alpine.js', 'Tailwind CSS v4', 'Three.js / R3F', 'Framer Motion', 'Chart.js'],
  },
  {
    title: 'Mobile & Integrasi',
    tag: 'CROSS-PLATFORM',
    items: ['React Native', 'Expo (TypeScript)', 'Gemini AI Integration', 'SweetAlert2', 'Axios', 'Vite'],
  },
  {
    title: 'Engineering & Tooling',
    tag: 'WORKFLOW',
    items: ['Git & GitHub', 'PHPUnit', 'Laravel Pint', 'Composer & npm', 'Modular Architecture'],
  },
];

export const EDUCATION_ITEMS = [
  {
    period: 'Sekolah Menengah Kejuruan',
    institution: 'SMKN 1 Gunung Putri',
    major: 'Kompetensi Keahlian Rekayasa Perangkat Lunak (RPL)',
    location: 'Gunung Putri, Kab. Bogor',
    description:
      'Aktif mengembangkan sistem informasi berbasis web & mobile untuk kebutuhan nyata sekolah—termasuk sistem absensi guru dan platform sertifikasi LSP P-1—serta mengasah fondasi algoritma, basis data, dan rekayasa aplikasi full-stack.',
  },
  {
    period: 'Eksplorasi Mandiri',
    institution: 'Full-Stack & Interactive 3D Web',
    major: 'Laravel API + React 19 + Mobile Expo + Three.js',
    location: 'GitHub (@ezar-max)',
    description:
      'Mengembangkan 6+ proyek terstruktur di GitHub yang menggabungkan backend Laravel modern, SPA React 19, aplikasi Android Expo, integrasi Gemini AI, hingga showcase 3D interaktif berbasis React Three Fiber.',
  },
];

export const ACHIEVEMENTS = [
  {
    badge: 'SOLUSI SEKOLAH',
    title: 'Digitalisasi Absensi Guru & Sertifikasi LSP P-1',
    detail:
      'Merancang dan membangun repositori absensi-guru (Android Expo + Laravel API) serta lspv3 (manajemen APL.01/APL.02 & asesmen) yang menargetkan operasional nyata di lingkungan SMKN 1 Gunungputri.',
  },
  {
    badge: 'ARSITEKTUR KOMPLEKS',
    title: 'Alur Transaksional 7 Tahap & Chatbot AI Hibrida',
    detail:
      'Mengimplementasikan PeminjamanService 7 tahap dengan kontrol stok database presisi, sistem poin denda, ekspor DomPDF, serta integrasi Gemini AI pada proyek lentera-pustaka.',
  },
  {
    badge: 'MODERN STACK',
    title: 'Integrasi Multi-Platform (Laravel, React 19, Mobile & 3D)',
    detail:
      'Menguasai transisi mulus antara backend PHP/Laravel dan frontend modern React 19, TypeScript, Tailwind CSS v4, Expo mobile, hingga WebGL 3D interaktif.',
  },
];

export const EXPERIENCES = [
  {
    role: 'Full-Stack Web Developer (Proyek Sekolah & Mandiri)',
    period: '2025 – Sekarang',
    summary:
      'Membangun aplikasi web end-to-end mulai dari perancangan skema database, migrasi & seeder Laravel, REST API, kontrol akses peran (RBAC), hingga antarmuka Blade/Alpine dan React 19.',
    tags: ['Laravel', 'React 19', 'Tailwind v4', 'REST API'],
  },
  {
    role: 'Mobile & 3D Web Explorer',
    period: '2025 – Sekarang',
    summary:
      'Mengembangkan aplikasi mobile pendamping berbasis Expo/React Native TypeScript untuk pencatatan absensi guru di kelas serta mengeksplorasi pengalaman 3D interaktif di browser dengan Three.js dan React Three Fiber.',
    tags: ['Expo', 'TypeScript', 'Three.js', 'WebGL'],
  },
];

export const ASPIRATIONS = [
  {
    phase: 'Target Terdekat',
    title: 'Production-Ready Full-Stack & Mobile Engineer',
    detail:
      'Memperdalam clean architecture, automated testing (PHPUnit/Playwright), optimasi performa query & aset frontend, serta merilis lebih banyak produk digital yang siap dipakai pengguna nyata.',
  },
  {
    phase: 'Visi Jangka Panjang',
    title: 'Software Engineer & Creative Technologist',
    detail:
      'Menciptakan platform digital berskala luas yang memadukan keandalan sistem backend, kecerdasan AI praktis, serta pengalaman antarmuka 3D/interaktif berstandar industri.',
  },
];
