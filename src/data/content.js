// All site copy lives here. Edit this file to update the portfolio.
// Text that changes with the language is written as { en, id }; the
// useLang() hook (src/i18n.jsx) picks the active one.
import portrait from '../assets/personal/portrait.png';
import salesorder from '../assets/projects/sales-order.jpg';
import misVendor from '../assets/projects/mis-vendor.jpg';
import intranet from '../assets/projects/internal-management.jpg';
import misInternal from '../assets/projects/mis-internal.jpg';
import peparprov from '../assets/projects/peparprov.jpg';
import portfolioV2 from '../assets/projects/portfolio-v2.jpg';
import nookspace from '../assets/projects/nookspace.jpg';

const BALI_TOWER = 'PT Bali Towerindo Sentra Tbk';

export const profile = {
  name: 'Sindunata',
  role: 'Application Developer',
  focus: 'Backend & Fullstack',
  since: '2022-09-01', // first day as a developer (internship)
  location: 'Jakarta, Indonesia',
  cityCode: 'JKT',
  timeZone: 'Asia/Jakarta',
  email: 'sindunata61@gmail.com',
  github: 'https://github.com/sindunataa',
  resume:
    'https://drive.google.com/file/d/1G9KhjRssbindCTIWgdlSlHaHVatXjIib/view?usp=sharing',
  portrait,
};

export const navLinks = [
  { no: '01', id: 'work', label: { en: 'Work', id: 'Karya' } },
  { no: '02', id: 'archive', label: { en: 'Archive', id: 'Arsip' } },
  { no: '03', id: 'career', label: { en: 'Career', id: 'Karier' } },
  { no: '04', id: 'about', label: { en: 'About', id: 'Tentang' } },
  { no: '05', id: 'contact', label: { en: 'Contact', id: 'Kontak' } },
];

// Order here = order on the site (numbering N°001 … follows it).
const projectList = [
  {
    id: 'sales-order',
    name: 'Sales Order & Billing',
    subtitle: {
      en: 'The platform every broadband sale is billed through',
      id: 'Platform tempat setiap penjualan broadband ditagihkan',
    },
    category: 'Professional',
    type: { en: 'Financial System', id: 'Sistem Keuangan' },
    period: '2024 — Now',
    company: BALI_TOWER,
    image: salesorder,
    redacted: true,
    description: {
      en: 'From signed order to recurring invoice to recorded payment, every broadband subscription at a listed telecom company runs through this platform. 90% of billing now runs on its own, invoice errors are down 95%, and 1,000+ transactions a month reconcile with finance and ERP.',
      id: 'Dari order yang ditandatangani, tagihan bulanan, sampai pembayaran tercatat, setiap langganan broadband di perusahaan telekomunikasi terbuka ini berjalan di platform ini. 90% proses billing kini berjalan otomatis, kesalahan invoice turun 95%, dan 1.000+ transaksi per bulan selalu cocok dengan data finance dan ERP.',
    },
    stack: ['Laravel', 'CodeIgniter', 'MySQL', 'PostgreSQL', 'ERP Integration'],
    contributions: {
      en: [
        'Built the sales order, recurring billing and payment recording modules the business bills from every month',
        'Exposed ERP and finance APIs so invoices are created automatically instead of by hand',
        'Traced billing discrepancies on 265 flagged accounts with Finance in a single monthly cycle, down to the root cause of each',
        'Ran production schema migrations with pre- and post-checks on live billing data',
      ],
      id: [
        'Membangun modul sales order, billing bulanan, dan pencatatan pembayaran yang dipakai bisnis untuk menagih setiap bulan',
        'Menyediakan API ke ERP dan finance sehingga invoice terbentuk otomatis, tidak lagi manual',
        'Menelusuri selisih tagihan 265 akun bersama tim Finance dalam satu siklus bulanan, sampai akar masalah tiap akun',
        'Menjalankan migrasi skema di database produksi dengan pengecekan sebelum dan sesudah pada data billing live',
      ],
    },
    impact: [
      { value: '90%', label: { en: 'Billing automated', id: 'Billing otomatis' } },
      { value: '95%', label: { en: 'Fewer invoice errors', id: 'Kesalahan invoice berkurang' } },
      { value: '1,000+', label: { en: 'Transactions a month', id: 'Transaksi per bulan' } },
    ],
  },
  {
    id: 'gsso',
    name: 'General Service Sales Order',
    subtitle: {
      en: 'One core service behind the whole sales order app',
      id: 'Satu service inti di balik seluruh aplikasi sales order',
    },
    category: 'Professional',
    type: { en: 'Core Service', id: 'Service Inti' },
    period: '2026 — Now',
    company: BALI_TOWER,
    description: {
      en: 'Years of business logic were spread across a legacy sales order system. This new service brings it into one place: the app now simply calls its APIs, so billing and payment processes run faster, follow one structure, and can be changed without touching the app.',
      id: 'Logika bisnis bertahun-tahun tersebar di sistem sales order lama. Service baru ini menyatukannya di satu tempat: aplikasi cukup memanggil API-nya, sehingga proses billing dan pembayaran berjalan lebih cepat, terstruktur, dan bisa diubah tanpa menyentuh aplikasinya.',
    },
    stack: ['Laravel', 'Vue', 'Horizon', 'PostgreSQL', 'MySQL', 'GitLab CI'],
    contributions: {
      en: [
        'Moved core billing and payment processes out of the legacy system into one central service',
        'Exposed them as APIs, so the sales order app calls the service instead of carrying the logic itself',
        'Moved heavy jobs to scheduled background queues, so no user waits on a billing run',
        'Added safeguards, logging and live monitoring alerts, so every run can be traced and problems surface before users notice',
      ],
      id: [
        'Memindahkan proses inti billing dan pembayaran dari sistem lama ke satu service pusat',
        'Menyediakan proses itu sebagai API, sehingga aplikasi sales order tinggal memanggil service, tanpa menyimpan logikanya sendiri',
        'Memindahkan proses berat ke antrean terjadwal di background, jadi tidak ada user yang menunggu proses billing',
        'Menambahkan pengaman, logging, dan alert monitoring live, sehingga setiap proses bisa dilacak dan masalah ketahuan sebelum user merasakannya',
      ],
    },
    impact: [
      { value: '1', label: { en: 'Central service', id: 'Service pusat' } },
      { value: '100%', label: { en: 'API-based access', id: 'Akses lewat API' } },
      { value: '0', label: { en: 'Heavy jobs in requests', id: 'Proses berat di request' } },
    ],
  },
  {
    id: 'nookspace',
    name: 'Nookspace',
    subtitle: {
      en: 'Self-hosted multi-agent workspace for teams',
      id: 'Ruang kerja multi-agent AI untuk tim, di server sendiri',
    },
    category: 'Personal',
    type: { en: 'AI Product', id: 'Produk AI' },
    period: '2026 — Now',
    company: { en: 'Independent product', id: 'Produk independen' },
    image: nookspace,
    demoData: true,
    description: {
      en: 'A self-hosted pixel office where a whole team works with AI agents. Each person gets up to 10 Claude Code agents, each set up for a project, working in parallel: reading code, preparing changes, writing reports. A secretary agent routes every request to the right desk, a QA agent checks the work, and nothing touches a real system until a human approves it.',
      id: 'Kantor pixel di server sendiri, tempat satu tim bekerja bersama agent AI. Tiap orang punya sampai 10 agent Claude Code, masing-masing untuk satu project, yang bekerja paralel: membaca kode, menyiapkan perubahan, menulis laporan. Agent Sekretaris meneruskan setiap permintaan ke meja yang tepat, agent QA memeriksa hasilnya, dan tidak ada yang menyentuh sistem asli sebelum disetujui manusia.',
    },
    stack: ['Python', 'Claude Code', 'SQLite', 'systemd'],
    contributions: {
      en: [
        'Multi-agent office: up to 10 agent desks per person, each scoped to a project with its own tools and allow / deny rules, all running at the same time',
        'Secretary agent that reads a plain request and hands it to the agent that fits, so one message can start work across several projects',
        'Read-only QA agent that reviews a change set before it is committed, or traces how a feature flows through the code, without changing anything',
        'Approval cards for every write: the agent drafts, the system dry-runs, and only an approved card runs. Commits land on their own branch, ready for a pull request',
        'Change review with before / after diffs per block, plus automatic warnings when two change sets touch the same file or the base branch has moved',
        'Agents produce ready-to-download Word, Excel and PDF files from chat, read attachments, and can use up to 3 other projects as read-only reference',
        'Team controls: roles and per-project access, a USD budget with a guaranteed minimum per user and a shared pool, usage dashboard and audit log',
        'Runs on your own server: one-command installer, internal-CA HTTPS, daily backups, works with an Anthropic API key, AWS Bedrock or Google Vertex AI, using only the Python standard library',
      ],
      id: [
        'Kantor multi-agent: sampai 10 meja agent per orang, masing-masing untuk satu project dengan tool dan aturan izin sendiri, semuanya berjalan bersamaan',
        'Agent Sekretaris yang membaca permintaan biasa lalu meneruskannya ke agent yang cocok, jadi satu pesan bisa memulai kerja di beberapa project',
        'Agent QA read-only yang mereview change set sebelum di-commit, atau menelusuri alur fitur di kode, tanpa mengubah apa pun',
        'Kartu persetujuan untuk setiap aksi tulis: agent menyusun draft, sistem menjalankan dry-run, dan hanya kartu yang disetujui yang dijalankan. Commit masuk ke branch sendiri, siap dibuat pull request',
        'Review perubahan dengan diff before / after per blok, plus peringatan otomatis saat dua change set mengubah file yang sama atau branch dasar sudah berubah',
        'Agent bisa membuat file Word, Excel, dan PDF yang langsung diunduh dari chat, membaca lampiran, dan memakai sampai 3 project lain sebagai referensi read-only',
        'Kontrol tim: peran dan akses per project, anggaran USD dengan minimum terjamin per user dan kolam bersama, dashboard pemakaian, dan audit log',
        'Berjalan di server sendiri: installer satu perintah, HTTPS dengan CA internal, backup harian, bisa memakai API key Anthropic, AWS Bedrock, atau Google Vertex AI, hanya dengan library standar Python',
      ],
    },
    impact: [
      { value: '10', label: { en: 'Agents in parallel per user', id: 'Agent paralel per user' } },
      { value: '100%', label: { en: 'Writes human-approved', id: 'Aksi tulis disetujui manusia' } },
      { value: '0', label: { en: 'Third-party packages', id: 'Paket pihak ketiga' } },
    ],
  },
  {
    id: 'api-internal',
    name: 'API Internal',
    subtitle: {
      en: 'Backend that keeps field apps fast on a weak signal',
      id: 'Backend yang menjaga aplikasi lapangan tetap cepat walau sinyal lemah',
    },
    category: 'Professional',
    type: { en: 'Backend API', id: 'Backend API' },
    period: '2024 — Now',
    company: BALI_TOWER,
    description: {
      en: 'Field teams work where the signal drops. This REST backend answers in under 200 ms, serves 500+ users at the same time, and keeps working offline through caching and sync, so the work in the field never stops for the network.',
      id: 'Tim lapangan bekerja di tempat yang sinyalnya sering hilang. Backend REST ini menjawab di bawah 200 ms, melayani 500+ user sekaligus, dan tetap jalan offline lewat cache dan sinkronisasi, jadi pekerjaan di lapangan tidak berhenti karena jaringan.',
    },
    stack: ['PHP', 'REST API', 'Auth', 'Caching'],
    contributions: {
      en: [
        'Designed the REST APIs behind the field mobile applications',
        'Built the authentication and authorisation layer that guards every request',
        'Tuned for low signal with caching, offline support and data sync',
      ],
      id: [
        'Merancang REST API di balik aplikasi mobile lapangan',
        'Membangun lapisan autentikasi dan otorisasi yang menjaga setiap request',
        'Dioptimalkan untuk sinyal lemah dengan cache, dukungan offline, dan sinkronisasi data',
      ],
    },
    impact: [
      { value: '<200ms', label: { en: 'Response time', id: 'Waktu respons' } },
      { value: '500+', label: { en: 'Concurrent users', id: 'User bersamaan' } },
    ],
  },
  {
    id: 'mis-vendor',
    name: 'MIS Vendor',
    subtitle: {
      en: 'Every item tracked from warehouse to vendor and back',
      id: 'Setiap barang terlacak dari gudang ke vendor dan kembali',
    },
    category: 'Professional',
    type: { en: 'Enterprise System', id: 'Sistem Enterprise' },
    period: '2024 — Now',
    company: BALI_TOWER,
    image: misVendor,
    redacted: true,
    description: {
      en: 'Material moves between internal warehouses and vendors every day. This system tracks each movement against Oracle in real time, so stock on screen matches stock on the shelf 98% of the time, and approvals that used to take days now move 60% faster.',
      id: 'Material berpindah antara gudang internal dan vendor setiap hari. Sistem ini mencatat setiap perpindahan ke Oracle secara real time, sehingga stok di layar cocok dengan stok di rak 98% dan persetujuan yang dulu makan waktu berhari-hari kini 60% lebih cepat.',
    },
    stack: ['Oracle DB', 'CodeIgniter', 'REST API', 'Node.js'],
    contributions: {
      en: [
        'Built the inventory movement module between internal warehouses and vendors',
        'Integrated Oracle DB for real-time stock and transaction consistency',
        'Implemented the material request approval workflow and goods issuance',
        'Developed the audit trail and reporting compliance relies on',
      ],
      id: [
        'Membangun modul perpindahan inventori antara gudang internal dan vendor',
        'Mengintegrasikan Oracle DB agar stok dan transaksi konsisten secara real time',
        'Mengimplementasikan alur persetujuan material request dan pengeluaran barang',
        'Membangun audit trail dan laporan yang menjadi pegangan tim compliance',
      ],
    },
    impact: [
      { value: '98%', label: { en: 'Stock accuracy', id: 'Akurasi stok' } },
      { value: '60%', label: { en: 'Faster approvals', id: 'Persetujuan lebih cepat' } },
    ],
  },
  {
    id: 'api-ikr',
    name: 'API IKR',
    subtitle: {
      en: 'Paperless proof for every cable installation',
      id: 'Bukti tanpa kertas untuk setiap pemasangan kabel',
    },
    category: 'Professional',
    type: { en: 'Field Operations API', id: 'API Operasional Lapangan' },
    period: '2024 — Now',
    company: BALI_TOWER,
    description: {
      en: 'Technicians install cable at customer homes and report from the field. With this API, every installation is documented digitally, with photos and a customer signature, and the customer status updates live while the technician is still on site.',
      id: 'Teknisi memasang kabel di rumah pelanggan dan melapor dari lapangan. Dengan API ini, setiap pemasangan terdokumentasi digital lengkap dengan foto dan tanda tangan pelanggan, dan status pelanggan langsung ter-update saat teknisi masih di lokasi.',
    },
    stack: ['PHP', 'MySQL', 'Real-time Sync'],
    contributions: {
      en: [
        'Built the API behind the IKR technician installation flow',
        'Implemented real-time field report sync that updates customer status on the spot',
        'Built photo upload and digital signature as proof of installation',
      ],
      id: [
        'Membangun API di balik alur pemasangan teknisi IKR',
        'Mengimplementasikan sinkronisasi laporan lapangan real time yang langsung meng-update status pelanggan',
        'Membangun upload foto dan tanda tangan digital sebagai bukti pemasangan',
      ],
    },
    impact: [
      { value: '100%', label: { en: 'Digital documentation', id: 'Dokumentasi digital' } },
      { value: 'Live', label: { en: 'Field tracking', id: 'Pelacakan lapangan' } },
    ],
  },
  {
    id: 'intranet',
    name: 'Internal Management',
    subtitle: {
      en: 'Service desk for every department, measured by SLA',
      id: 'Layanan internal untuk semua departemen, terukur dengan SLA',
    },
    category: 'Professional',
    type: { en: 'Internal Platform', id: 'Platform Internal' },
    period: '2024 — Now',
    company: BALI_TOWER,
    image: intranet,
    redacted: true,
    description: {
      en: 'Employees raise a ticket, the right team picks it up, and the clock is visible to everyone. With SLA tracking and single sign-on across departments, responses are 70% faster, 95% of tickets close within SLA, and users rate it 4.5 out of 5.',
      id: 'Karyawan membuat tiket, tim yang tepat menanganinya, dan waktunya terlihat oleh semua orang. Dengan pelacakan SLA dan single sign-on lintas departemen, respons 70% lebih cepat, 95% tiket selesai dalam SLA, dan pengguna memberi nilai 4,5 dari 5.',
    },
    stack: ['CodeIgniter', 'SSO', 'SLA Tracking', 'RBAC'],
    contributions: {
      en: [
        'Built the internal ticketing system for employee service requests',
        'Implemented SLA tracking so response and resolution times are measured, not guessed',
        'Integrated single sign-on and role-based access across departments',
      ],
      id: [
        'Membangun sistem tiket internal untuk permintaan layanan karyawan',
        'Mengimplementasikan pelacakan SLA agar waktu respons dan penyelesaian terukur, bukan ditebak',
        'Mengintegrasikan single sign-on dan akses berbasis peran lintas departemen',
      ],
    },
    impact: [
      { value: '70%', label: { en: 'Faster response', id: 'Respons lebih cepat' } },
      { value: '95%', label: { en: 'SLA compliance', id: 'Kepatuhan SLA' } },
      { value: '4.5/5', label: { en: 'Satisfaction', id: 'Kepuasan' } },
    ],
  },
  {
    id: 'e-budget',
    name: 'E-Budget System',
    subtitle: {
      en: 'Budgets planned, approved and tracked in one place',
      id: 'Anggaran direncanakan, disetujui, dan dipantau di satu tempat',
    },
    category: 'Professional',
    type: { en: 'Financial Planning', id: 'Perencanaan Keuangan' },
    period: '2024 — Now',
    company: BALI_TOWER,
    description: {
      en: 'Departments plan their budget, managers, Finance and the board approve it, and spending is matched against it automatically. Approvals are 80% more efficient, and every division sees exactly where its budget stands.',
      id: 'Departemen menyusun anggaran, manajer, Finance, dan direksi menyetujuinya, lalu setiap pengeluaran dicocokkan otomatis. Persetujuan 80% lebih efisien, dan setiap divisi tahu persis posisi anggarannya.',
    },
    stack: ['CodeIgniter', 'MySQL', 'Finance Integration'],
    contributions: {
      en: [
        'Built the budget planning and departmental submission modules',
        'Automated spending-vs-budget matching to stop overspend before it happens',
        'Integrated multi-level approval (Manager → Finance → Board)',
        'Developed division-wide budget realisation reports',
      ],
      id: [
        'Membangun modul perencanaan anggaran dan pengajuan per departemen',
        'Mengotomatiskan pencocokan pengeluaran dengan anggaran untuk mencegah overspend sebelum terjadi',
        'Mengintegrasikan persetujuan bertingkat (Manajer → Finance → Direksi)',
        'Membangun laporan realisasi anggaran untuk seluruh divisi',
      ],
    },
    impact: [
      { value: '80%', label: { en: 'More efficient approvals', id: 'Persetujuan lebih efisien' } },
      { value: 'Full', label: { en: 'Budget transparency', id: 'Transparansi anggaran' } },
    ],
  },
  {
    id: 'peparprov',
    name: 'PEPARPROV Jateng 2023',
    subtitle: {
      en: 'Official website of a provincial Paralympic games',
      id: 'Website resmi pekan paralimpiade tingkat provinsi',
    },
    category: 'Personal',
    type: { en: 'Event Website', id: 'Website Event' },
    period: '2023',
    company: 'Freelance',
    image: peparprov,
    description: {
      en: 'The official website for the Central Java Province Paralympic Week IV, held in Pati Regency in 2023.',
      id: 'Website resmi Pekan Paralimpiade Provinsi Jawa Tengah IV di Kabupaten Pati tahun 2023.',
    },
    stack: ['React', 'MongoDB', 'Tailwind CSS'],
    repo: 'https://github.com/sindunataa/npc-jateng',
    demo: 'https://peparprov.npcjateng.com/',
  },
  {
    id: 'mis-internal',
    name: 'MIS Internal',
    subtitle: {
      en: 'Every transfer between sites, traceable to the item',
      id: 'Setiap perpindahan antar site, terlacak sampai per barang',
    },
    category: 'Professional',
    type: { en: 'Inventory System', id: 'Sistem Inventori' },
    period: '2024 — Now',
    company: BALI_TOWER,
    image: misInternal,
    redacted: true,
    description: {
      en: 'Equipment moves between sites, and auditors need to know where every item went and in what condition. This system records each transfer with full history, giving 100% audit trail coverage and transfers that finish 50% faster.',
      id: 'Peralatan berpindah antar site, dan auditor perlu tahu ke mana setiap barang pergi dan bagaimana kondisinya. Sistem ini mencatat setiap transfer lengkap dengan riwayatnya, dengan cakupan audit trail 100% dan transfer yang selesai 50% lebih cepat.',
    },
    stack: ['PHP', 'Oracle DB', 'Audit Trail'],
    contributions: {
      en: [
        'Built a structured inter-site stock transfer workflow',
        'Implemented item condition tracking (Good / Repair / Scrap)',
        'Developed full movement history and traceability per item',
      ],
      id: [
        'Membangun alur transfer stok antar site yang terstruktur',
        'Mengimplementasikan pelacakan kondisi barang (Baik / Perbaikan / Scrap)',
        'Membangun riwayat perpindahan lengkap dan keterlacakan per barang',
      ],
    },
    impact: [
      { value: '100%', label: { en: 'Audit trail coverage', id: 'Cakupan audit trail' } },
      { value: '50%', label: { en: 'Faster transfers', id: 'Transfer lebih cepat' } },
    ],
  },
  {
    id: 'portfolio-v2',
    name: 'Portfolio v2',
    subtitle: { en: 'Previous personal site', id: 'Situs pribadi sebelumnya' },
    category: 'Personal',
    type: { en: 'Personal Website', id: 'Website Pribadi' },
    period: 'Personal',
    company: { en: 'Personal project', id: 'Project pribadi' },
    image: portfolioV2,
    description: {
      en: 'An earlier version of this portfolio, built with Next.js and Supabase.',
      id: 'Versi sebelumnya dari portfolio ini, dibuat dengan Next.js dan Supabase.',
    },
    stack: ['Next.js', 'Supabase', 'CSS'],
    repo: 'https://github.com/sindunataa/next-porto',
    demo: 'https://natacode.netlify.app/',
  },
];

export const projects = projectList.map((project, index) => ({
  ...project,
  no: String(index + 1).padStart(3, '0'),
}));

export const experiences = [
  {
    period: { en: 'Mar 2024 — Now', id: 'Mar 2024 — Sekarang' },
    title: 'Application Developer',
    company: BALI_TOWER,
    current: true,
  },
  {
    period: 'Mar 2023 — Sep 2023',
    title: 'Fullstack Developer',
    company: 'PT Semesta Ruang Inovasi',
  },
  {
    period: 'Sep 2022 — Jan 2023',
    title: { en: 'Backend Developer Intern', id: 'Magang Backend Developer' },
    company: 'PT Semesta Ruang Inovasi',
  },
];

export const about = {
  statement: {
    en: 'I build the quiet systems a business runs on: the order that turns into an invoice, the stock that moves between sites, the API a technician opens in the field.',
    id: 'Saya membangun sistem senyap yang menopang bisnis: order yang menjadi invoice, stok yang berpindah antar site, API yang dibuka teknisi di lapangan.',
  },
  stack: [
    { group: { en: 'Languages', id: 'Bahasa' }, items: ['PHP', 'JavaScript', 'Python', 'SQL'] },
    {
      group: 'Frameworks',
      items: ['Laravel', 'CodeIgniter', 'React', 'Vue', 'Next.js', 'Node.js', 'Tailwind CSS'],
    },
    { group: 'Data', items: ['MySQL', 'PostgreSQL', 'Oracle DB', 'MongoDB', 'Supabase'] },
    { group: 'Tools', items: ['Git', 'REST APIs', 'Claude Code', 'MCP', 'Figma'] },
  ],
};
