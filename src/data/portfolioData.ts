export interface ProjectDossier {
  id: string;
  code: string;
  title: string;
  category: 'Mobile' | 'Full-Stack' | 'Security' | 'Web';
  stackTag: string;
  summary: string;
  architectureNote: string;
  technologies: string[];
  repoUrl?: string;
  liveUrl?: string;
  image?: string;
  status: string;
}

export interface ArchitectureDomain {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
}

export interface SecurityModule {
  code: string;
  title: string;
  scope: string;
  controls: string[];
}

export const FLAGSHIP_PROJECTS: ProjectDossier[] = [
  {
    id: 'euphony',
    code: 'SYS-01',
    title: 'Euphony',
    category: 'Mobile',
    stackTag: 'FLUTTER · DART',
    summary:
      '100% ad-free, open-source cross-platform music player engineered for distraction-free offline and background playback across Android, Linux, macOS, and Windows.',
    architectureNote:
      'Decoupled audio engine state management with local metadata indexing, gapless playback hooks, and zero ad/tracking SDK dependencies.',
    technologies: ['Flutter', 'Dart', 'Audio Service', 'Cross-Platform'],
    repoUrl: 'https://github.com/MohammedNihadv/Euphony',
    liveUrl: 'https://euphony.fedaration.in/',
    status: 'OPEN SOURCE',
  },
  {
    id: 'fedaration-erp',
    code: 'SYS-02',
    title: 'Fedaration ERP',
    category: 'Full-Stack',
    stackTag: 'NESTJS · ELECTRON · POSTGRES',
    summary:
      'Production-grade multi-tenant retail POS, GST invoicing, barcode inventory, and branch synchronization suite built for Fedaration Technologies.',
    architectureNote:
      'Row-isolated PostgreSQL schemas with JWT role boundaries, offline-resilient Electron POS client, and idempotent invoice ledger commits.',
    technologies: ['NestJS', 'TypeScript', 'PostgreSQL', 'Electron'],
    liveUrl: 'https://fedaration.in/',
    status: 'PRODUCTION',
  },
  {
    id: 'dotbus',
    code: 'SYS-03',
    title: 'DotBus',
    category: 'Full-Stack',
    stackTag: 'DJANGO · REACT · ETM',
    summary:
      'Real-time fleet dispatch, Electronic Ticketing Machine (ETM) telemetry ingestion, crew payroll, and transit audit platform.',
    architectureNote:
      'Ticket layout engine, operator console with flicker-free sync, crew settlement auditing, and strict endpoint validation.',
    technologies: ['Django', 'React', 'PostgreSQL', 'REST API'],
    liveUrl: 'https://dotbus.fedaration.in/',
    status: 'PRODUCTION',
  },
  {
    id: 'retreat-hms',
    code: 'SYS-04',
    title: 'Retreat HMS',
    category: 'Full-Stack',
    stackTag: 'NODE.JS · REACT · RBAC',
    summary:
      'End-to-end Hostel & Property Management System automating resident onboarding, room allocation matrices, fee billing, and staff permissions.',
    architectureNote:
      'Fine-grained RBAC middleware, immutable payment history ledgers, and responsive resident/warden dashboards.',
    technologies: ['Node.js', 'React', 'PostgreSQL', 'RBAC'],
    liveUrl: 'https://hostel.fedaration.in/',
    status: 'DEPLOYED',
  },
  {
    id: 'directclass',
    code: 'SYS-05',
    title: 'DirectClass',
    category: 'Full-Stack',
    stackTag: 'NEXT.JS · CERTIFICATIONS',
    summary:
      'Industry masterclasses and verified certification platform delivering cohort coursework across EV powertrains, lithium battery tech, and applied AI.',
    architectureNote:
      'Next.js app router architecture with structured course curricula, instructor modules, and verifiable learner credentials.',
    technologies: ['Next.js', 'TypeScript', 'React', 'Web Platform'],
    liveUrl: 'https://directclass.fedaration.in/',
    status: 'PRODUCTION',
  },
  {
    id: 'keralaseva',
    code: 'SYS-06',
    title: 'KeralaSeva',
    category: 'Full-Stack',
    stackTag: 'NODE · NEON POSTGRES · RBAC',
    summary:
      'Independent citizen-assistance cloud API and admin console serving district directories, Ask-Seva queries, grievances, and mobile OTA release feeds.',
    architectureNote:
      'Tiered RBAC governance (researcher, verifier, admin), Google OAuth authentication, asset presigning, and Neon Postgres audit logging.',
    technologies: ['Node.js', 'Neon Postgres', 'RBAC', 'OAuth'],
    liveUrl: 'https://keralaseva.fedaration.in/',
    status: 'PRODUCTION',
  },
  {
    id: 'leafdoctor',
    code: 'SYS-07',
    title: 'LeafDoctor',
    category: 'Mobile',
    stackTag: 'PYTHON · TENSORFLOW · FLUTTER',
    summary:
      'AI-assisted plant pathology diagnostics pipeline detecting crop leaf diseases from mobile camera captures with treatment guidance.',
    architectureNote:
      'On-device image preprocessing feeding convolutional inference models, paired with structured disease reference cards.',
    technologies: ['Python', 'TensorFlow', 'Flutter', 'Computer Vision'],
    repoUrl: 'https://github.com/MohammedNihadv',
    status: 'RESEARCH',
  },
  {
    id: 'brightify',
    code: 'SYS-08',
    title: 'Brightify Lighting',
    category: 'Web',
    stackTag: 'TYPESCRIPT · E-COMMERCE',
    summary:
      'Architectural lighting e-commerce storefront featuring interactive fixture filtering, product detail drawers, and responsive cart workflows.',
    architectureNote:
      'Clean component catalog indexing, crisp high-DPI product visuals, and accessible keyboard storefront navigation.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'UI Systems'],
    repoUrl: 'https://github.com/MohammedNihadv/Brightify-Ecommerce-Lighting-Platform',
    liveUrl: 'https://brightify.online/',
    status: 'SHIPPED',
  },
  {
    id: 'keylogger-v1',
    code: 'SEC-01',
    title: 'Keylogger (v1)',
    category: 'Security',
    stackTag: 'PYTHON · ENDPOINT RESEARCH',
    summary:
      'Python endpoint telemetry utility recording keystrokes, screen captures, and audio strictly for authorized security monitoring and consent-scoped testing.',
    architectureNote:
      'Modular Python listener hooks designed to study local OS capture vectors and validate defensive endpoint visibility.',
    technologies: ['Python', 'Security Testing', 'Audio Capture', 'EDR Study'],
    repoUrl: 'https://github.com/MohammedNihadv/Keylogger',
    status: 'RESEARCH',
  },
  {
    id: 'keylogger-v2',
    code: 'SEC-02',
    title: 'Keylogger v2',
    category: 'Security',
    stackTag: 'PYTHON · TELEMETRY & SOC',
    summary:
      'Expanded v2 security monitoring tool capturing keystrokes, screenshots, webcam frames, audio, mouse activity, and system performance metrics.',
    architectureNote:
      'Multi-threaded Python telemetry collector engineered for authorized security assessments and endpoint detection rule tuning.',
    technologies: ['Python', 'System Telemetry', 'SOC Research', 'Security'],
    repoUrl: 'https://github.com/MohammedNihadv/keylogger--v2',
    status: 'RESEARCH',
  },
  {
    id: 'cyber-demo',
    code: 'SEC-03',
    title: 'Cybersecurity Awareness Lab',
    category: 'Security',
    stackTag: 'OWASP · WEB SECURITY',
    summary:
      'Interactive educational lab demonstrating phishing vectors, session security boundaries, and practical defense hygiene.',
    architectureNote:
      'Controlled front-end attack simulation paired with step-by-step mitigation walkthroughs.',
    technologies: ['OWASP', 'XSS Defense', 'JavaScript'],
    repoUrl: 'https://github.com/MohammedNihadv/Cybersecurity-Awareness-Demonstration',
    status: 'OPEN SOURCE',
  },
  {
    id: 'tropical-tango',
    code: 'WEB-01',
    title: 'Tropical Tango',
    category: 'Web',
    stackTag: 'FRONTEND · BRANDING',
    summary:
      'Vibrant beverage & hospitality storefront showcasing animated product cards and responsive layout choreography.',
    architectureNote:
      'Lightweight semantic HTML/CSS build with clean grid breakpoints and custom typography.',
    technologies: ['HTML5', 'CSS3', 'Motion UI'],
    repoUrl: 'https://github.com/MohammedNihadv/Tropical-Tango',
    status: 'SHIPPED',
  },
];

export const ARCHIVE_REPOS: ProjectDossier[] = [
  {
    id: 'brightify-visual',
    code: 'VIS-01',
    title: 'Brightify Storefront Visual',
    category: 'Web',
    stackTag: 'UI SYSTEMS · STOREFRONT',
    summary:
      'Architectural lighting storefront catalog with visual ambience previews and responsive filter grid.',
    architectureNote: 'Responsive merchandising layout with structured category filtering.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    repoUrl: 'https://github.com/MohammedNihadv/Brightify-Ecommerce-Lighting-Platform',
    liveUrl: 'https://brightify.online/',
    image: './images/project_brightify.png',
    status: 'ARCHIVE',
  },
  {
    id: 'cyber-demo-visual',
    code: 'VIS-02',
    title: 'Security Awareness Visual',
    category: 'Security',
    stackTag: 'OWASP · WEB SECURITY',
    summary: 'Visual walkthrough interface for interactive web security & phishing hygiene labs.',
    architectureNote: 'Interactive educational module.',
    technologies: ['OWASP', 'XSS Defense', 'JavaScript'],
    repoUrl: 'https://github.com/MohammedNihadv/Cybersecurity-Awareness-Demonstration',
    image: './images/project_cyber_demo.png',
    status: 'ARCHIVE',
  },
  {
    id: 'keylogger-visual',
    code: 'VIS-03',
    title: 'Keystroke Telemetry Archive',
    category: 'Security',
    stackTag: 'PYTHON · ENDPOINT RESEARCH',
    summary: 'Authorized endpoint monitoring study visuals for EDR telemetry evaluation.',
    architectureNote: 'Python security lab reference.',
    technologies: ['Python', 'Endpoint Analysis', 'SOC'],
    repoUrl: 'https://github.com/MohammedNihadv/keylogger--v2',
    image: './images/project_keylogger.png',
    status: 'ARCHIVE',
  },
  {
    id: 'food-app',
    code: 'WEB-02',
    title: 'Culinary Order Web',
    category: 'Web',
    stackTag: 'JAVASCRIPT · UI',
    summary:
      'Interactive restaurant storefront with curated menu categories, filter tabs, and reservation CTAs.',
    architectureNote: 'Modular category filtering and accessible interactive state transitions.',
    technologies: ['JavaScript', 'CSS Grid', 'Responsive UI'],
    repoUrl: 'https://github.com/MohammedNihadv/Food-App',
    image: './images/project_restaurant.png',
    status: 'ARCHIVE',
  },
];

export const ARCHITECTURE_DOMAINS: ArchitectureDomain[] = [
  {
    code: 'ARCH-01',
    title: 'Full-Stack Web Systems',
    subtitle: 'TypeScript · React · NestJS · Django · PostgreSQL',
    description:
      'End-to-end production platforms from normalized Postgres schemas and strict REST/RPC contracts to fluid front-end state machines.',
    capabilities: [
      'Multi-tenant RBAC & session boundary enforcement',
      'Idempotent financial, POS & invoicing workflows',
      'Real-time fleet & operational telemetry dashboards',
      'Edge deployment, CDN caching & zero-downtime CI/CD',
    ],
  },
  {
    code: 'ARCH-02',
    title: 'Cross-Platform Native & Desktop',
    subtitle: 'Flutter · Dart · Electron · Linux / Android',
    description:
      'Single-codebase applications built for native throughput, reliable offline operation, and tactile platform-native navigation.',
    capabilities: [
      'Background media & hardware peripheral integration',
      'Offline-first local persistence & conflict-safe sync',
      'Electron desktop POS & receipt printing pipelines',
      'Consistent 60fps interaction across mobile & desktop',
    ],
  },
  {
    code: 'ARCH-03',
    title: 'Cloud Infrastructure & Data',
    subtitle: 'Neon Postgres · Supabase · Redis · Vercel',
    description:
      'Pragmatic cloud topologies designed for predictable latency, strict secret hygiene, and fast recovery under real traffic.',
    capabilities: [
      'Database indexing, query tuning & migration safety',
      'Automated secret scanning & least-privilege IAM',
      'Observability pipelines & structured audit logs',
      'S3-compatible object storage with signed URLs',
    ],
  },
];

export const SECURITY_MODULES: SecurityModule[] = [
  {
    code: 'POSTURE-01',
    title: 'Application Security & VAPT',
    scope: 'Source Audit · API Hardening · OWASP Top 10',
    controls: [
      'XSS, SSRF, SQLi & IDOR elimination across Node/NestJS/Django backends',
      'URL sanitization, strict CSP headers & CORS origin enforcement',
      'JWT rotation, PKCE auth flows & role-boundary regression checks',
      'Zero leaked keys via pre-commit hooks & GitHub Advanced Security',
    ],
  },
  {
    code: 'POSTURE-02',
    title: 'SOC Operations & Incident Triage',
    scope: 'SIEM · Network Analysis · Endpoint Defense',
    controls: [
      'Log correlation, anomaly detection & IOC triage workflows',
      'Malware behavior analysis & input-hook telemetry profiling',
      'Dependency advisory remediation across npm & Python lockfiles',
      'Hardened build pipelines & environment secret isolation',
    ],
  },
];

export const CONTACT_LINKS = {
  email: 'mhdnihadv@gmail.com',
  github: 'https://github.com/MohammedNihadv',
  linkedin: 'https://www.linkedin.com/in/mhd-nihad-v-27a397248/',
  instagram: 'https://instagram.com/_nihaaaaad',
  fedaration: 'https://fedaration.in/',
  cvPath: './images/cv.jpg',
  cvDownloadName: 'Mohammed_Nihad_CV.jpg',
};
