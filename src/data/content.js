// All site copy lives here. Edit this file to update the portfolio.
import portrait from '../assets/personal/portrait.png';
import salesorder from '../assets/projects/sales-order.jpg';
import misVendor from '../assets/projects/mis-vendor.jpg';
import intranet from '../assets/projects/internal-management.jpg';
import misInternal from '../assets/projects/mis-internal.jpg';
import peparprov from '../assets/projects/peparprov.jpg';
import portfolioV2 from '../assets/projects/portfolio-v2.jpg';
import nookspace from '../assets/projects/nookspace.jpg';

export const profile = {
  name: 'Sindunata',
  role: 'Application Developer',
  focus: 'Backend & Fullstack',
  location: 'Jakarta, Indonesia',
  cityCode: 'JKT',
  timeZone: 'Asia/Jakarta',
  timeZoneLabel: 'WIB',
  email: 'sindunata61@gmail.com',
  github: 'https://github.com/sindunataa',
  resume:
    'https://drive.google.com/file/d/1G9KhjRssbindCTIWgdlSlHaHVatXjIib/view?usp=sharing',
  portrait,
  portraitSize: '1451 × 1668',
};

export const navLinks = [
  { no: '01', id: 'work', label: 'Work' },
  { no: '02', id: 'archive', label: 'Archive' },
  { no: '03', id: 'career', label: 'Career' },
  { no: '04', id: 'about', label: 'About' },
  { no: '05', id: 'contact', label: 'Contact' },
];

// Order here = order on the site (numbering N°001 … follows it).
export const projects = [
  {
    id: 'sales-order',
    name: 'Sales Order & Billing',
    subtitle: 'Automated sales, billing and payment management',
    category: 'Professional',
    type: 'Financial System',
    period: '2024 — Now',
    company: 'PT Bali Towerindo Sentra Tbk',
    image: salesorder,
    size: '2400 × 1500',
    redacted: true,
    description:
      'Automated end-to-end sales, billing and payment reconciliation with ERP integration.',
    stack: ['Laravel', 'CodeIgniter', 'MySQL', 'ERP Integration'],
    features: [
      'Sales automation',
      'ERP integration',
      'Auto billing',
      'Payment tracking',
      'Invoice generation',
    ],
    contributions: [
      'Built the Sales Order, Billing and Payment recording modules',
      'Provided ERP and finance system APIs for automated invoicing',
      'Developed the payment reconciliation and monitoring dashboard',
    ],
    impact: [
      { value: '90%', label: 'Billing automated' },
      { value: '95%', label: 'Fewer invoice errors' },
    ],
  },
  {
    id: 'nookspace',
    name: 'Nookspace',
    subtitle: 'Self-hosted AI agent workspace for teams',
    category: 'Personal',
    type: 'AI Product',
    period: '2026 — Now',
    company: 'Independent product',
    image: nookspace,
    size: '2400 × 1500',
    demoData: true,
    description:
      'A self-hosted pixel office where each teammate hands work to Claude Code agents sitting at their desks. Every write to an outside system waits behind an approval card, and every code change is reviewed as a before/after diff.',
    stack: ['Python', 'Claude Code', 'SQLite', 'systemd'],
    contributions: [
      'Designed the agent runtime: each desk runs Claude Code headless with its own tools and allow / deny rules per project',
      'Built the approval flow: the agent drafts, the system dry-runs, and nothing executes until the owner approves',
      'Built change-set review with per-block diffs, conflict warnings and a read-only QA agent',
      'Added team budgets in USD: a guaranteed minimum per user plus a shared pool, with an admin usage dashboard',
      'Ships as a one-command installer with internal-CA HTTPS and daily backups, using only the Python standard library',
    ],
    impact: [
      { value: '0', label: 'Third-party packages' },
      { value: '100%', label: 'Writes human-approved' },
    ],
  },
  {
    id: 'api-internal',
    name: 'API Internal',
    subtitle: 'Mobile backend services',
    category: 'Professional',
    type: 'Backend API',
    period: '2024 — Now',
    company: 'PT Bali Towerindo Sentra Tbk',
    description:
      'RESTful API backend for mobile operations, optimised for low-signal field environments.',
    stack: ['PHP', 'REST API', 'Auth', 'Caching'],
    features: [
      'REST API',
      'Secure auth',
      'Low-signal optimised',
      'Offline cache',
      'Data sync',
    ],
    contributions: [
      'Designed REST APIs for field mobile applications',
      'Implemented the authentication and authorisation layer',
      'Optimised for low signal with caching and offline support',
    ],
    impact: [
      { value: '<200ms', label: 'Response time' },
      { value: '500+', label: 'Concurrent users' },
    ],
  },
  {
    id: 'mis-vendor',
    name: 'MIS Vendor',
    subtitle: 'Inventory movement system',
    category: 'Professional',
    type: 'Enterprise System',
    period: '2024 — Now',
    company: 'PT Bali Towerindo Sentra Tbk',
    image: misVendor,
    size: '2400 × 1500',
    redacted: true,
    description:
      'End-to-end inventory movement across internal warehouses and vendors, integrated with Oracle DB.',
    stack: ['Oracle DB', 'CodeIgniter', 'REST API', 'Node.js'],
    features: [
      'Material tracking',
      'Approval workflow',
      'Audit trail',
      'MR system',
      'Finance sync',
    ],
    contributions: [
      'Built the inventory movement module between internal warehouses and vendors',
      'Integrated Oracle DB for real-time stock and transaction consistency',
      'Implemented the MR approval workflow and goods issuance',
      'Developed audit trail and reporting for compliance',
    ],
    impact: [
      { value: '98%', label: 'Stock accuracy' },
      { value: '60%', label: 'Faster approvals' },
    ],
  },
  {
    id: 'api-ikr',
    name: 'API IKR',
    subtitle: 'Cable installation field API',
    category: 'Professional',
    type: 'Field Operations API',
    period: '2024 — Now',
    company: 'PT Bali Towerindo Sentra Tbk',
    description:
      'Mobile API for technician cable installation with real-time field reporting and customer sync.',
    stack: ['PHP', 'MySQL', 'Real-time Sync'],
    features: [
      'Installation flow',
      'Field report sync',
      'Customer updates',
      'Photo upload',
      'Digital signature',
    ],
    contributions: [
      'Built the API for IKR technician installation operations',
      'Implemented real-time field report sync for customer status updates',
      'Built photo upload and digital signature as installation proof',
    ],
    impact: [
      { value: '100%', label: 'Digital documentation' },
      { value: 'Live', label: 'Field tracking' },
    ],
  },
  {
    id: 'intranet',
    name: 'Internal Management',
    subtitle: 'Employee & ticketing platform',
    category: 'Professional',
    type: 'Internal Platform',
    period: '2024 — Now',
    company: 'PT Bali Towerindo Sentra Tbk',
    image: intranet,
    size: '2400 × 1500',
    redacted: true,
    description:
      'Internal service platform with SLA-based ticketing and SSO authentication for every department.',
    stack: ['CodeIgniter', 'SSO', 'SLA Tracking', 'RBAC'],
    features: [
      'Ticket management',
      'SLA tracking',
      'SSO auth',
      'Role-based access',
      'Multi-department support',
    ],
    contributions: [
      'Built the internal ticketing system for employee service requests',
      'Implemented SLA tracking for measurable response and resolution time',
      'Integrated SSO and role-based authorisation',
    ],
    impact: [
      { value: '70%', label: 'Faster response' },
      { value: '95%', label: 'SLA compliance' },
      { value: '4.5/5', label: 'Satisfaction' },
    ],
  },
  {
    id: 'e-budget',
    name: 'E-Budget System',
    subtitle: 'Budget planning & monitoring',
    category: 'Professional',
    type: 'Financial Planning',
    period: '2024 — Now',
    company: 'PT Bali Towerindo Sentra Tbk',
    description:
      'Enterprise budgeting with real-time tracking, multi-level approval and division-wide reporting.',
    stack: ['CodeIgniter', 'MySQL', 'Finance Integration'],
    features: [
      'Department budget planning',
      'Budget vs actual',
      'Multi-level approval',
      'Variance analysis',
      'Reallocation',
    ],
    contributions: [
      'Built budget planning and departmental submission modules',
      'Automated spending-vs-budget matching to prevent overspend',
      'Integrated multi-level approval (Manager → Finance → BoD)',
      'Developed division-wide budget realisation reports',
    ],
    impact: [
      { value: '80%', label: 'More efficient approvals' },
      { value: 'Full', label: 'Budget transparency' },
    ],
  },
  {
    id: 'peparprov',
    name: 'PEPARPROV Jateng 2023',
    subtitle: 'Paralympic sports event website',
    category: 'Personal',
    type: 'Event Website',
    period: '2023',
    company: 'Freelance',
    image: peparprov,
    size: '2400 × 1500',
    description:
      'Website for the Central Java Province Paralympic Week IV sports event, held in Pati Regency in 2023.',
    stack: ['React', 'MongoDB', 'Tailwind CSS'],
    repo: 'https://github.com/sindunataa/npc-jateng',
    demo: 'https://peparprov.npcjateng.com/',
  },
  {
    id: 'mis-internal',
    name: 'MIS Internal',
    subtitle: 'Inter-site inventory transfer',
    category: 'Professional',
    type: 'Inventory System',
    period: '2024 — Now',
    company: 'PT Bali Towerindo Sentra Tbk',
    image: misInternal,
    size: '2400 × 1500',
    redacted: true,
    description:
      'Site-to-site inventory transfer with condition tracking, field audit support and full traceability.',
    stack: ['PHP', 'Oracle DB', 'Audit Trail'],
    features: [
      'Inter-site transfer',
      'Field audit',
      'Stock opname',
      'Condition tracking',
      'Full history',
    ],
    contributions: [
      'Built a structured inter-site stock transfer workflow',
      'Implemented item condition tracking (Good / Repair / Scrap)',
      'Developed full movement history and traceability per item',
    ],
    impact: [
      { value: '100%', label: 'Audit trail coverage' },
      { value: '50%', label: 'Faster transfers' },
    ],
  },
  {
    id: 'portfolio-v2',
    name: 'Portfolio v2',
    subtitle: 'Previous personal site',
    category: 'Personal',
    type: 'Personal Website',
    period: 'Personal',
    company: 'Personal project',
    image: portfolioV2,
    size: '2400 × 1500',
    description:
      'An earlier version of this portfolio, built with Next.js and Supabase.',
    stack: ['Next.js', 'Supabase', 'CSS'],
    repo: 'https://github.com/sindunataa/next-porto',
    demo: 'https://natacode.netlify.app/',
  },
].map((project, index) => ({
  ...project,
  no: String(index + 1).padStart(3, '0'),
}));

export const experiences = [
  {
    period: 'Mar 2024 — Now',
    title: 'Application Developer',
    company: 'PT Bali Towerindo Sentra Tbk',
    note: 'Sales order, billing, inventory and budgeting systems; mobile APIs for field operations; internal AI agent tooling.',
    current: true,
  },
  {
    period: 'Mar 2023 — Sep 2023',
    title: 'Fullstack Developer',
    company: 'PT Semesta Ruang Inovasi',
    note: 'Freelance. Built and shipped web applications end to end.',
  },
  {
    period: 'Sep 2022 — Jan 2023',
    title: 'Backend Developer Intern',
    company: 'PT Semesta Ruang Inovasi',
    note: 'Internship. Backend services and database work.',
  },
];

export const about = {
  statement:
    'I build the quiet systems a business runs on: the order that turns into an invoice, the stock that moves between sites, the API a technician opens in the field.',
  body: [
    'I am an application developer at PT Bali Towerindo Sentra Tbk, where I work across sales order, billing, inventory and budgeting platforms and the APIs that connect them to ERP and finance.',
    'I care about data that reconciles, workflows people can follow and code the next developer can read. Before Bali Tower I worked as a fullstack freelancer and backend intern at PT Semesta Ruang Inovasi.',
  ],
  services: [
    'Backend & API development',
    'Fullstack web applications',
    'Internal systems & ERP integration',
    'Database design & SQL',
    'AI agent tooling & automation',
    'UI implementation',
  ],
  stack: [
    { group: 'Languages', items: ['PHP', 'JavaScript', 'Python', 'SQL'] },
    {
      group: 'Frameworks',
      items: ['Laravel', 'CodeIgniter', 'React', 'Next.js', 'Node.js', 'Tailwind CSS'],
    },
    { group: 'Data', items: ['MySQL', 'Oracle DB', 'MongoDB', 'Supabase'] },
    { group: 'Tools', items: ['Git', 'REST APIs', 'Claude Code', 'MCP', 'Figma'] },
  ],
};
