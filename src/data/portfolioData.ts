import heroNeuralImg from '../assets/images/hero_neural_architecture_1796743705841.jpg';
import teleagentImg from '../assets/images/teleagent_ai_interface_1796743708006.jpg';
import grevianceImg from '../assets/images/greviance_ai_dashboard_1796743708345.jpg';
import tallyMobileImg from '../assets/images/tally_mobile_rnd_1796743707788.jpg';
import hardwareIotImg from '../assets/images/hardware_iot_embedded_1796743710054.jpg';
import aiAutomationImg from '../assets/images/ai_automation_systems_1796743711304.jpg';
import sudharsanImg from '../assets/images/team/sudharsan.png';
import chandruImg from '../assets/images/team/chandru.png';
import prabuKumarImg from '../assets/images/team/prabu-kumar.png';

export type DomainKey = 'software' | 'automation' | 'ai-agents' | 'ml' | 'hardware';
export type DivisionKey = 'all' | 'pro' | 'college';
export type ProjectId = 'teleagent' | 'greviance-ai';

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  image: string;
  discipline: 'ai' | 'hardware' | 'fullstack';
  role: string;
  accentColor: 'primary' | 'tertiary' | 'secondary';
  skills: string[];
  githubUrl: string;
  linkedinUrl: string;
}

export interface DomainInfo {
  key: DomainKey;
  shortTitle: string;
  subtitle: string;
  icon: string;
  iconAccent: 'primary' | 'tertiary' | 'secondary';
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  visualImg?: string;
  visualAlt?: string;
}

export interface ProjectContribution {
  role: string;
  text: string;
}

export interface CaseStudyProject {
  id: ProjectId;
  division: 'pro' | 'college';
  domainFilter: DomainKey;
  divisionLabel: string;
  divisionBadge: string;
  demoBadge: string;
  cardCategoryLabel: string;
  cardDemoLabel: string;
  cardSecondaryLinkLabel: string;
  title: string;
  cardTitle: string;
  overview: string;
  cardDescription: string;
  cardProblem: string;
  cardSolution: string;
  cardTech: string[];
  primaryIcon: string;
  primaryLabel: string;
  demoUrl: string;
  metaType: string;
  metaCategory: string;
  metaDemo: string;
  metaTeam: string;
  tech: string[];
  heroImg: string;
  heroImgAlt: string;
  overlayIcon?: string;
  overlayText: string;
  problem: string;
  solution: string;
  features: string[];
  mediaTitle: string;
  mediaDesc: string;
  mediaIcon: string;
  mediaPlaceholder: string;
  contributions: ProjectContribution[];
}

export const HERO_IMAGE_URL = heroNeuralImg;
export const TALLY_PROTOTYPE_IMAGE_URL = tallyMobileImg;
export const HARDWARE_DOMAIN_IMAGE_URL = hardwareIotImg;
export const AUTOMATION_DOMAIN_IMAGE_URL = aiAutomationImg;

export const EXPERTISE_ROTATOR_ITEMS: string[] = [
  'Software Development',
  'Automation Systems',
  'Artificial Intelligence & AI Agents',
  'Machine Learning',
  'Hardware & Product Development',
];

export const ABOUT_PILLARS = [
  {
    icon: 'visibility',
    iconColor: 'text-primary',
    title: 'Our Vision',
    description:
      'Bridge the gap between ambitious technical ideas and dependable, real-world systems people can actually use every day.',
  },
  {
    icon: 'engineering',
    iconColor: 'text-secondary',
    title: 'Problem-First Approach',
    description:
      'We dissect root constraints—whether in a business workflow, an ML pipeline, or an embedded circuit—before writing a single line of code.',
  },
  {
    icon: 'layers',
    iconColor: 'text-tertiary',
    title: 'Full-Spectrum Capability',
    description:
      'Three complementary engineers spanning full-stack software, workflow automation, AI agents, machine learning, and physical hardware.',
  },
  {
    icon: 'build_circle',
    iconColor: 'text-primary',
    title: 'Practical Execution',
    description:
      'No inflated promises. Every system we ship is built for maintainability, measurable utility, and clean handoff.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'sudharsan',
    name: 'Sudharsan D',
    initials: 'SD',
    image: sudharsanImg,
    discipline: 'ai',
    role: 'AI & Automation Engineer',
    accentColor: 'primary',
    skills: ['Artificial Intelligence', 'Machine Learning', 'Automation', 'IT Solutions'],
    githubUrl: 'https://github.com/Sudhar13-D',
    linkedinUrl: 'https://www.linkedin.com/in/sudharsan-d-30bb79364/',
  },
  {
    id: 'chandru',
    name: 'Chandru P',
    initials: 'CP',
    image: chandruImg,
    discipline: 'hardware',
    role: 'Hardware & IoT Engineer',
    accentColor: 'tertiary',
    skills: ['Internet of Things (IoT)', 'Electronics', 'Hardware Development', 'Hardware Prototyping'],
    githubUrl: 'https://github.com/chandru0708/',
    linkedinUrl: 'https://www.linkedin.com/in/chandru-p-13bb99333/',
  },
  {
    id: 'prabu',
    name: 'Prabu Kumar S P',
    initials: 'PK',
    image: prabuKumarImg,
    discipline: 'fullstack',
    role: 'Full-Stack Software Developer',
    accentColor: 'secondary',
    skills: ['Software Development', 'Full-Stack Development', 'Web Applications'],
    githubUrl: 'https://github.com/Prabu-Kumar00/',
    linkedinUrl: 'https://www.linkedin.com/in/prabu-kumar-s-p-79998326a/',
  },
];

export const ENGINEERING_DOMAINS: DomainInfo[] = [
  {
    key: 'software',
    shortTitle: 'Software Development',
    subtitle: 'Web apps, backends & custom business software',
    icon: 'terminal',
    iconAccent: 'primary',
    badge: 'DOMAIN // SOFTWARE DEVELOPMENT',
    title: 'Software Development',
    description:
      'We architect and build resilient web platforms, internal business tools, and scalable backend services tailored to operational requirements.',
    bullets: [
      'Web application development',
      'Full-stack development',
      'Backend systems',
      'Business applications',
      'Custom software solutions',
    ],
  },
  {
    key: 'automation',
    shortTitle: 'Automation',
    subtitle: 'Process, workflow & data integration pipelines',
    icon: 'precision_manufacturing',
    iconAccent: 'tertiary',
    badge: 'DOMAIN // AUTOMATION',
    title: 'Automation',
    description:
      'Eliminate repetitive manual work with deterministic workflow pipelines, data processors, and cross-platform API integrations.',
    bullets: [
      'Business process automation',
      'Workflow automation',
      'Data processing automation',
      'Integration systems',
      'Productivity tools',
    ],
    visualImg: aiAutomationImg,
    visualAlt: '3D isometric illustration of automated software workflow pipelines and distributed integration nodes',
  },
  {
    key: 'ai-agents',
    shortTitle: 'AI Agents',
    subtitle: 'LLM applications, assistants & agentic workflows',
    icon: 'smart_toy',
    iconAccent: 'secondary',
    badge: 'DOMAIN // ARTIFICIAL INTELLIGENCE & AI AGENTS',
    title: 'Artificial Intelligence & AI Agents',
    description:
      'Autonomous and human-in-the-loop LLM systems that reason over private data, invoke tools safely, and automate complex decisions.',
    bullets: [
      'Intelligent AI agents',
      'AI-powered automation',
      'LLM-based applications',
      'Intelligent assistants',
      'Agentic workflows',
    ],
  },
  {
    key: 'ml',
    shortTitle: 'Machine Learning',
    subtitle: 'Predictive models, analytics & classification',
    icon: 'insights',
    iconAccent: 'primary',
    badge: 'DOMAIN // MACHINE LEARNING',
    title: 'Machine Learning',
    description:
      'Applied predictive modeling, classification, regression, and analytics pipelines built around real operational datasets.',
    bullets: [
      'Predictive models',
      'Data-driven solutions',
      'Classification and regression',
      'Intelligent analytics',
      'Real-world ML applications',
    ],
  },
  {
    key: 'hardware',
    shortTitle: 'Hardware & Product Development',
    subtitle: 'Embedded systems, IoT & functional prototypes',
    icon: 'developer_board',
    iconAccent: 'tertiary',
    badge: 'DOMAIN // HARDWARE & PRODUCT DEVELOPMENT',
    title: 'Hardware & Product Development',
    description:
      'From schematic prototyping and embedded firmware to IoT telemetry and functional working hardware products.',
    bullets: [
      'Hardware prototyping',
      'Embedded systems',
      'Electronics integration',
      'IoT-based solutions',
      'Building functional working products',
    ],
    visualImg: hardwareIotImg,
    visualAlt: 'Custom matte black embedded PCB hardware with precision gold traces and IoT telemetry indicators',
  },
];

export const DEFAULT_PROJECTS: Record<ProjectId, CaseStudyProject> = {
  teleagent: {
    id: 'teleagent',
    division: 'pro',
    domainFilter: 'automation',
    divisionLabel: 'Division B — Professional Projects',
    divisionBadge: 'DIVISION B // PROFESSIONAL PROJECT',
    demoBadge: 'DEMO: VIDEO DEMONSTRATION',
    cardCategoryLabel: 'AI & AUTOMATION // PROFESSIONAL PROJECT',
    cardDemoLabel: 'Video Demo',
    cardSecondaryLinkLabel: 'Watch Video Demo',
    title: 'TeleAgent — AI-Powered Automation & CMS-1500 Engine',
    cardTitle: 'TeleAgent',
    overview:
      'TeleAgent is a professional project focused on AI-powered communication and automation, combining computer vision (OCR), a custom PyTorch Transformer QA model, and multi-tab Playwright browser orchestration.',
    cardDescription:
      'TeleAgent is a professional project focused on AI-powered communication and automation, combining local PaddleOCR, a custom PyTorch Transformer QA model, and multi-tab Playwright orchestration.',
    cardProblem: 'High-volume CMS-1500 form entry with noisy OCR scans and multi-session limits.',
    cardSolution: 'Hybrid Transformer QA + Playwright CDP automation with Tkinter launcher.',
    cardTech: ['Python', 'PyTorch QA', 'PaddleOCR', 'Playwright'],
    primaryIcon: 'play_circle',
    primaryLabel: 'Watch Demo Video',
    demoUrl: '/videos/teleagent-demo.mp4',
    metaType: 'Professional Project',
    metaCategory: 'AI & Automation',
    metaDemo: 'Video Demonstration',
    metaTeam: 'WorkWithUs Studio',
    tech: ['Python', 'PyTorch Transformer QA', 'PaddleOCR', 'Playwright CDP', 'Tkinter & Inno Setup'],
    heroImg: teleagentImg,
    heroImgAlt: 'TeleAgent AI voice communication and automation workflow interface visualization',
    overlayIcon: 'play_circle',
    overlayText: 'Video Demonstration Available',
    problem:
      'Processing high volumes of medical insurance claim forms (CMS-1500) manually on web portals creates repetitive data-entry bottlenecks, noisy OCR challenges, reactive input validation quirks, and multi-session scaling limits.',
    solution:
      'An end-to-end automation pipeline pairing local PaddleOCR preprocessing and a custom PyTorch Transformer QA model with Playwright multi-tab orchestration, Ghost Keystroke simulation, and a Tkinter desktop launcher.',
    features: [
      'Custom 3-layer PyTorch Transformer QA + domain regex rules for NPIs, Tax IDs, dates, and billing amounts.',
      'Thread-safe RollingQuotaController balancing typed vs. accepted actions with live ratio updates.',
      'Ghost Keystroke Simulation ensuring React/Vue inputs register authentic state changes.',
      'Turnkey Windows Inno Setup installer with side-by-side Chrome window tiling and 24/7 sleep prevention.',
    ],
    mediaTitle: 'Working Video Demonstration',
    mediaDesc:
      'Recorded screen-capture walkthrough showing live multi-tab execution and console telemetry.',
    mediaIcon: 'play_arrow',
    mediaPlaceholder: 'TeleAgent Working Video Demonstration (MP4)',
    contributions: [
      {
        role: 'ARCHITECTURE & AUTOMATION',
        text: '[Editable contribution note — OCR pipeline, Transformer QA modeling, Playwright multi-tab engine, and Windows installer packaging.]',
      },
      {
        role: 'UI LAUNCHER & QA TESTING',
        text: '[Editable contribution note — Tkinter control panel, Chrome debug shortcut management, and quota verification.]',
      },
    ],
  },
  'greviance-ai': {
    id: 'greviance-ai',
    division: 'college',
    domainFilter: 'ai-agents',
    divisionLabel: 'Division A — College Projects',
    divisionBadge: 'DIVISION A // COLLEGE PROJECT',
    demoBadge: 'DEMO: LIVE BROWSER APPLICATION',
    cardCategoryLabel: 'AI-POWERED APPLICATION // COLLEGE PROJECT',
    cardDemoLabel: 'Live Demo',
    cardSecondaryLinkLabel: 'Launch Live Demo',
    title: 'Greviance AI — Intelligent Campus Grievance Redressal',
    cardTitle: 'Greviance AI',
    overview:
      'Greviance AI is an AI-powered grievance management project designed to simplify grievance submission, categorization, and management through intelligent technology.',
    cardDescription:
      'Greviance AI is an AI-powered grievance management project designed to simplify grievance submission, categorization, and management through intelligent technology.',
    cardProblem: 'Manual campus complaint triage, misrouting, and zero status visibility.',
    cardSolution: 'Gemini 2.5 Flash multimodal routing, 16-rule staff matcher & role dashboards.',
    cardTech: ['Python & Flask', 'Gemini 2.5 Flash', 'Neon PostgreSQL'],
    primaryIcon: 'open_in_new',
    primaryLabel: 'Launch Live Demo',
    demoUrl: 'https://greivanceinfo.in/',
    metaType: 'College Project',
    metaCategory: 'AI-Powered Application',
    metaDemo: 'Live Browser Application',
    metaTeam: 'Sudhar13-D & Collaborator',
    tech: ['Python & Flask', 'Gemini 2.5 Flash', 'Neon PostgreSQL', 'SQLAlchemy', 'HTML5 / CSS3 / JS'],
    heroImg: grevianceImg,
    heroImgAlt: 'Greviance AI conceptual dark-navy grievance classification and tracking dashboard',
    overlayText: 'Live Browser Application',
    problem:
      'Traditional college grievance redressal relies on manual triage, lacks visual context for infrastructure issues, provides zero status transparency, and leaves portals vulnerable to spam.',
    solution:
      'An AI-first, role-governed workflow using Gemini 2.5 Flash for text and image analysis, 3-strike abuse moderation, 16-rule smart staff routing, and automated SMTP email updates.',
    features: [
      'Multimodal text & image grievance submission with location-first AI routing and priority detection.',
      '3-strike automated abuse protection and role-separated dashboards for Students, Coordinators, HODs, and Admins.',
      'Peer-moderated Community Forum with anonymous posting and database-enforced single-vote upvoting.',
      'Targeted departmental announcements and automated HTML email notifications on every status change.',
    ],
    mediaTitle: 'Application Screenshots & Live Browser Preview',
    mediaDesc:
      'Live browser application deployed at greivanceinfo.in with role-separated Student, Coordinator, HOD, and Admin dashboards.',
    mediaIcon: 'web',
    mediaPlaceholder: 'Live Browser Application — https://greivanceinfo.in/',
    contributions: [
      {
        role: 'Sudharsan D (Sudhar13-D)',
        text: 'Role-based login architecture, landing page and UI/CSS design, email delivery debugging, Neon PostgreSQL integration, and branding.',
      },
      {
        role: 'Collaborator (BharathKumar-3)',
        text: 'Initial AI Grievance System scaffold, Staff model and registration, Gemini prompt engineering, and Community Forum.',
      },
    ],
  },
};

export const PROCESS_STEPS = [
  {
    icon: 'troubleshoot',
    iconColor: 'text-primary',
    title: 'Identify the Problem',
    description: 'Isolate the core bottleneck and real user constraints.',
  },
  {
    icon: 'biotech',
    iconColor: 'text-tertiary',
    title: 'Research & Understand',
    description: 'Audit existing systems, protocols, and edge cases.',
  },
  {
    icon: 'architecture',
    iconColor: 'text-secondary',
    title: 'Design the Solution',
    description: 'Architect data flows, interfaces, and hardware specs.',
  },
  {
    icon: 'code_blocks',
    iconColor: 'text-primary',
    title: 'Develop & Engineer',
    description: 'Build modular, clean, production-grade components.',
  },
  {
    icon: 'speed',
    iconColor: 'text-tertiary',
    title: 'Test & Optimize',
    description: 'Validate reliability, latency, and real-world edge cases.',
  },
  {
    icon: 'rocket_launch',
    iconColor: 'text-success',
    title: 'Deliver the Product',
    description: 'Ship, document, and support live deployment.',
  },
];

export const TECH_STACK_GROUPS: {
  icon: string;
  iconColor: string;
  category: 'Programming' | 'Frontend' | 'AI & Data' | 'Engineering';
  items: { name: string; dotColor: string }[];
}[] = [
  {
    icon: 'code',
    iconColor: 'text-primary',
    category: 'Programming',
    items: [
      { name: 'Java', dotColor: 'bg-warning' },
      { name: 'Python', dotColor: 'bg-primary' },
    ],
  },
  {
    icon: 'web',
    iconColor: 'text-tertiary',
    category: 'Frontend',
    items: [{ name: 'React', dotColor: 'bg-tertiary' }],
  },
  {
    icon: 'neurology',
    iconColor: 'text-secondary',
    category: 'AI & Data',
    items: [
      { name: 'Artificial Intelligence', dotColor: 'bg-secondary' },
      { name: 'Machine Learning', dotColor: 'bg-primary' },
    ],
  },
  {
    icon: 'precision_manufacturing',
    iconColor: 'text-tertiary',
    category: 'Engineering',
    items: [
      { name: 'Automation', dotColor: 'bg-tertiary' },
      { name: 'Hardware Development', dotColor: 'bg-success' },
    ],
  },
];

export const DOMAIN_FILTER_OPTIONS: { key: 'all' | DomainKey; label: string }[] = [
  { key: 'all', label: 'All Domains' },
  { key: 'software', label: 'Software Development' },
  { key: 'automation', label: 'Automation' },
  { key: 'ai-agents', label: 'AI & AI Agents' },
  { key: 'ml', label: 'Machine Learning' },
  { key: 'hardware', label: 'Hardware' },
];
