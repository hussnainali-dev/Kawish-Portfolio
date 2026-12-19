import {
  ContactOptions,
  EducationCredential,
  EndorsementItem,
  EngineeringPillar,
  ExperienceItem,
  ProfileSummary,
  ProjectCaseStudy,
  TechSkillTile
} from '../models/portfolio.models';

export const PROFILE_DATA: ProfileSummary = {
  name: 'Muhammad Kawish',
  brandMark: 'MK',
  roleTitle: 'Senior Full Stack .NET Developer',
  headline: 'Engineering Scalable Enterprise & Cloud Software.',
  subHeadline: 'Backend-Focused | ASP.NET Core | Angular | Azure | AWS',
  specializations: [
    'Senior Full Stack .NET Developer',
    'ASP.NET Core & Clean Architecture Lead',
    'Angular & Multi-Tenant SaaS Engineer',
    'Azure & AWS Cloud Architect'
  ],
  availability: 'Available for Senior .NET & Cloud Architecture Roles',
  location: 'Lahore, Pakistan (Remote & Hybrid Ready)',
  email: 'kawish236939@gmail.com',
  phone: '+923207356486',
  whatsappUrl: 'https://wa.me/923207356486',
  github: 'MianKawish',
  githubUrl: 'https://github.com/MianKawish/MianKawish',
  githubDisplay: 'github.com/MianKawish/MianKawish',
  linkedin: 'm-kawish',
  linkedinUrl: 'https://www.linkedin.com/in/m-kawish',
  linkedinDisplay: 'linkedin.com/in/m-kawish',
  avatarPath: 'assets/images/kawish-avatar.png',
  resumePdfPath: 'assets/docs/Muhammad_Kawish_CV.pdf',
  executiveSummary: [
    'Senior Full Stack .NET Developer with 6+ years of experience building scalable enterprise applications, SaaS platforms, ERP systems, government solutions, and mobile applications.',
    'Specialized in ASP.NET Core, C#, REST APIs, Angular, SQL Server, and cloud technologies including Microsoft Azure and AWS. Experienced in multi-tenant architecture, system integration, database optimization, CI/CD, and production deployments.',
    'Delivered 20+ applications across diverse industries, collaborating with international clients and engineering teams to transform business requirements into reliable software solutions.'
  ],
  coverLetter: [
    'Dear Hiring Manager,',
    'I am writing to express my interest in the Senior Full Stack .NET Developer position. With over five years of professional experience, I have developed enterprise applications, SaaS platforms, ERP systems, and cloud-based solutions using ASP.NET Core, C#, Angular, SQL Server, Flutter, Azure, and AWS. My expertise includes RESTful API development, multi-tenant architecture, Clean Architecture, SOLID principles, database optimization, third-party integrations, and CI/CD pipelines.',
    'Currently, at Pamex Soft, I develop enterprise solutions, collaborate with international clients, manage Azure DevOps pipelines, and support junior developers through code reviews. My previous experience at Sumato Solutions and Techswivel has further strengthened my ability to deliver scalable, reliable, and business-focused software.',
    'Sincerely, Muhammad Kawish'
  ]
};

export const AD_MARQUEE_ITEMS: string[] = [
  'Scalable .NET Architecture',
  'Multi-Tenant SaaS & ERP',
  'Industrial IoT & Cloud Telemetry',
  'Angular & Cross-Platform Flutter',
  'Azure DevOps & CI/CD Pipelines',
  '20+ Production Applications'
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    icon: 'layers',
    title: 'Clean Architecture & SOLID',
    description:
      'Designing maintainable multi-tenant RESTful APIs, Repository & Dependency Injection patterns, and modular backend services engineered for long-term scale.'
  },
  {
    icon: 'monitor',
    title: 'SaaS, ERP & GovTech Platforms',
    description:
      'Full-lifecycle systems for construction bidding, enterprise finance/inventory ERPs, regulatory compliance SaaS, and regional government land records.'
  },
  {
    icon: 'cloud',
    title: 'Cloud, Industrial IoT & APIs',
    description:
      'Production integrations with Microsoft Azure, Azure AI, Azure Translation, AWS IoT & MQTT telemetry, Stripe billing, and DocuSign digital agreements.'
  },
  {
    icon: 'users',
    title: 'CI/CD, Mentoring & Delivery',
    description:
      'Managing Azure DevOps pipelines, SQL Server query optimization, international client collaboration, and mentoring junior engineers through code reviews.'
  }
];

export const EDUCATION_DATA: EducationCredential = {
  degree: 'Bachelor of Software Engineering',
  institution: 'University of South Asia',
  focus: 'Software Architecture, Object-Oriented Programming, Databases & Software Engineering Principles',
  badge: 'B.S.E.',
  languages: [
    { name: 'English', level: 'Professional Working Proficiency (C1 – Advanced)' },
    { name: 'Urdu', level: 'Native Proficiency' }
  ]
};

export const CORE_EXPERTISE: string[] = [
  'Full Stack Development',
  'Backend System Design',
  'SaaS Applications',
  'Enterprise Software',
  'Government Solutions',
  'Software Architecture',
  'Mobile Application Development',
  'Team Mentoring',
  'Client Communication',
  'Agile / Scrum'
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'pamex',
    role: 'Senior Full Stack .NET Developer',
    company: 'Pamex Soft',
    mode: 'Hybrid',
    period: 'March 2025 – Present',
    current: true,
    stack: ['ASP.NET Core', 'Angular', 'Flutter', 'SQL Server', 'Azure DevOps', 'Stripe', 'DocuSign', 'Azure AI'],
    summary:
      'Leading full-stack architecture and enterprise delivery across construction SaaS, cross-platform ERP, fintech, and government portals while mentoring engineers.',
    highlights: [
      'Develop scalable enterprise applications, SaaS platforms, ERP systems, and government solutions using ASP.NET Core, Angular, Flutter, and SQL Server.',
      'Design RESTful APIs, backend services, and multi-tenant application architectures using Clean Architecture and SOLID principles.',
      'Developed Owner Builder Home (OBH), a construction management SaaS platform integrating Stripe, DocuSign, and Azure AI for bidding, payment, and contract workflows.',
      'Built Pamex ERP backend services and cross-platform applications supporting sales, purchasing, inventory, finance, and business operations.',
      'Developed QripIt, implementing QR-based receipt management, budgeting, live chat, and push notification functionality.',
      'Developed Citizen Centric, a government service platform supporting authentication, digital service requests, and citizen support workflows.',
      'Manage Azure DevOps pipelines and CI/CD workflows while collaborating with international clients and mentoring junior developers through code reviews.'
    ]
  },
  {
    id: 'sumato',
    role: 'Software Engineer',
    company: 'Sumato Solutions',
    mode: 'On-site',
    period: 'August 2023 – February 2025',
    stack: ['ASP.NET Core', 'Angular', 'AWS IoT', 'MQTT', 'Microsoft Azure', 'Azure Translation API', 'SQL Server'],
    summary:
      'Engineered real-time Industrial IoT telemetry backends and multi-tenant enterprise compliance platforms in Agile cross-functional squads.',
    highlights: [
      'Developed Service Wing, an industrial IoT platform integrating AWS IoT and MQTT for real-time PLC monitoring, data processing, dashboards, and automated alerts.',
      'Built Trust Allay, a multi-tenant investigation and case management platform featuring secure role-based workflows and Azure Translation API integration.',
      'Developed Guardwise, implementing guardianship case management, compliance tracking, document workflows, and configurable notifications.',
      'Developed MyHaccpCloud, a food safety compliance platform supporting HACCP documentation, workflow management, and multi-tenant access.',
      'Designed REST APIs, optimized SQL Server databases, integrated cloud services, and collaborated with QA, design, and client teams throughout Agile development.'
    ]
  },
  {
    id: 'techswivel',
    role: 'Associate Software Engineer',
    company: 'Techswivel',
    mode: 'Remote',
    period: 'July 2021 – July 2023',
    stack: ['ASP.NET MVC', 'ASP.NET Core', 'Angular', 'Flutter', 'React Native', 'SQL Server', 'Razor Pages'],
    summary:
      'Delivered mission-critical government land record systems, offline-capable field attendance mobile apps, and responsive enterprise web applications.',
    highlights: [
      'Developed Property Transfer System (PULSE/PTS) for the Government of Pakistan, supporting digital property transfers and secure land records across regional deployments.',
      'Built App Selec, an attendance management application with offline data capture and automatic synchronization for construction sites.',
      'Developed a React Native application for the Libya Car Marketplace, integrating Laravel APIs for browsing and purchasing automotive parts.',
      'Built responsive web applications, REST APIs, and cross-platform mobile solutions using ASP.NET Core, Angular, Flutter, and SQL Server.',
      'Resolved production issues, improved application performance, and collaborated with senior engineers on enterprise software delivery.'
    ]
  }
];

export const ALL_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'obh',
    slug: 'owner-builder-home',
    featured: true,
    mockupImage: 'assets/images/projects/obh.jpg',
    title: 'Owner Builder Home (OBH)',
    domain: 'SaaS / Construction Platform',
    organization: 'Pamex Soft',
    role: 'Senior Full Stack .NET Developer',
    categories: ['saas', 'mobile'],
    diagramNodes: ['Property Owners', 'Bidding & Azure AI', 'Stripe & DocuSign'],
    shortSummary:
      'Enterprise SaaS connecting property owners and contractors via competitive bidding, Stripe payments, DocuSign contracts, and Azure AI.',
    overview:
      'Enterprise SaaS platform designed to connect property owners with contractors through a competitive bidding process for construction and renovation projects.',
    architectureHighlights: [
      'Developed scalable backend services, RESTful APIs, web applications, and cross-platform mobile applications to streamline project management and communication between stakeholders.',
      'Integrated Stripe for secure milestone payment processing across construction workflows.',
      'Integrated Azure AI for intelligent automation and DocuSign for legally binding digital agreements and contract signing.',
      'Implemented end-to-end workflows supporting project creation, contractor bidding, proposal management, and the complete construction lifecycle.'
    ],
    techStack: ['ASP.NET Core', 'Angular', 'Flutter', 'Microsoft Azure', 'SQL Server', 'Stripe', 'Azure AI', 'DocuSign']
  },
  {
    id: 'servicewing',
    slug: 'service-wing',
    featured: true,
    mockupImage: 'assets/images/projects/service-wing.jpg',
    title: 'Service Wing',
    domain: 'Industrial IoT / Cloud',
    organization: 'Sumato Solutions',
    role: 'Software Engineer',
    categories: ['iot'],
    diagramNodes: ['PLC Machinery', 'AWS IoT / MQTT', 'Live Alerts & Telemetry'],
    shortSummary:
      'Industrial IoT platform ingesting real-time PLC machinery telemetry via AWS IoT and MQTT for live dashboards and predictive maintenance.',
    overview:
      'Industrial Internet of Things (IoT) monitoring platform designed to collect, process, and monitor real-time data from PLC-connected industrial machinery.',
    architectureHighlights: [
      'Developed backend services and APIs to integrate live machine data streams through AWS IoT and MQTT communication protocols.',
      'Implemented live operational monitoring dashboards and real-time data processing workflows.',
      'Engineered automated notification systems to help businesses detect equipment anomalies, monitor machine performance, and support predictive maintenance strategies.'
    ],
    techStack: ['ASP.NET Core', 'Angular', 'AWS IoT', 'MQTT', 'Microsoft Azure']
  },
  {
    id: 'pamexerp',
    slug: 'pamex-erp',
    featured: true,
    mockupImage: 'assets/images/projects/pamex-erp.png',
    title: 'Pamex ERP',
    domain: 'Enterprise ERP Suite',
    organization: 'Pamex Soft',
    role: 'Senior Full Stack .NET Developer',
    categories: ['saas', 'mobile'],
    diagramNodes: ['Finance & Inventory', 'ASP.NET Core API', 'Web / Desktop / Mobile'],
    shortSummary:
      'Multi-module ERP suite powering finance, sales, purchasing, and inventory across Angular Web and Flutter Desktop/Mobile clients.',
    overview:
      'Enterprise Resource Planning solution for finance, sales, purchasing, inventory, and business operations with unified cross-platform delivery.',
    architectureHighlights: [
      'Architected modular ASP.NET Core backend APIs backed by tuned SQL Server relational schemas.',
      'Built cross-platform client applications spanning Web (Angular), Desktop (Flutter Desktop), and Mobile (Flutter Android & iOS).',
      'Standardized Clean Architecture patterns and code quality reviews across core operational modules.'
    ],
    techStack: ['ASP.NET Core', 'Angular', 'Flutter Desktop', 'Flutter Mobile', 'SQL Server'],
    liveUrl: 'https://pamexsoft.com',
    liveLabel: 'pamexsoft.com'
  },
  {
    id: 'pts',
    slug: 'property-transfer-system',
    featured: true,
    mockupImage: 'assets/images/projects/pulse-pts.jpg',
    title: 'Property Transfer System (PULSE/PTS)',
    domain: 'GovTech / Land Records',
    organization: 'Techswivel',
    role: 'Associate Software Engineer',
    categories: ['govtech'],
    diagramNodes: ['Regional Land Units', 'PULSE / PTS Engine', 'Digital Certificates'],
    shortSummary:
      'Government of Pakistan digital property transfer and land record management platform with automated documentation and digital certificates.',
    overview:
      'Government-level digital property transfer platform developed to support secure and transparent land record management and property transfer operations across regional deployments.',
    architectureHighlights: [
      'Contributed to backend development, business workflow implementation, digital certificate generation, and automated processing of property documentation.',
      'Worked with SQL Server databases and ASP.NET MVC / Razor Pages to support reliable data validation and secure handling of government property records.',
      'Streamlined regional administrative procedures and significantly reduced manual paper-based processing.'
    ],
    techStack: ['ASP.NET MVC', 'SQL Server', 'JavaScript', 'Razor Pages'],
    liveUrl: 'https://punjab-zameen.gov.pk',
    liveLabel: 'punjab-zameen.gov.pk'
  },
  {
    id: 'trustallay',
    slug: 'trust-allay',
    featured: true,
    mockupImage: 'assets/images/projects/trust-allay.png',
    title: 'Trust Allay',
    domain: 'Multi-Tenant Compliance SaaS',
    organization: 'Sumato Solutions',
    role: 'Software Engineer',
    categories: ['saas', 'iot'],
    diagramNodes: ['Tenant Isolation', 'Role Workflows', 'Azure Translation'],
    shortSummary:
      'Multi-tenant investigation and case management platform with strict role-based workflows and multilingual Azure Translation API.',
    overview:
      'Multi-tenant investigation and case management platform built for workplace harassment reporting, case tracking, and resolution.',
    architectureHighlights: [
      'Developed multi-tenant backend services and RESTful APIs with configurable tenant management.',
      'Implemented secure role-based access workflows protecting sensitive investigation records.',
      'Integrated Azure Translation API to enable seamless multilingual reporting and cross-region case resolution.'
    ],
    techStack: ['ASP.NET Core', 'Angular', 'Flutter', 'SQL Server', 'Microsoft Azure', 'Azure Translation API'],
    liveUrl: 'https://trustallay.com',
    liveLabel: 'trustallay.com'
  },
  {
    id: 'qripit',
    slug: 'qripit',
    featured: true,
    mockupImage: 'assets/images/projects/qripit.jpg',
    title: 'QripIt — Receipt & Budgeting',
    domain: 'FinTech / Mobile App',
    organization: 'Pamex Soft',
    role: 'Senior Full Stack .NET Developer',
    categories: ['saas', 'mobile'],
    diagramNodes: ['QR Scan & Upload', 'Budgeting Engine', 'Live Chat & FCM'],
    shortSummary:
      'QR-based receipt management, smart budgeting workflows, real-time live chat, and push notification delivery.',
    overview:
      'Digital receipt capture and budgeting platform enabling users to scan QR receipts, categorize spending, chat in real time, and receive instant push alerts.',
    architectureHighlights: [
      'Built QR-based receipt ingestion and categorization APIs in ASP.NET Core with SQL Server.',
      'Implemented live chat messaging and Firebase Cloud Messaging push notifications.',
      'Delivered cross-platform mobile and web experiences designed for fast daily expense tracking.'
    ],
    techStack: ['ASP.NET Core', 'Flutter', 'SQL Server', 'Firebase Cloud Messaging']
  },
  {
    id: 'libyacarmarketplace',
    slug: 'libya-car-marketplace',
    featured: false,
    title: 'Libya Car Marketplace',
    domain: 'Mobile E-Commerce',
    organization: 'Techswivel',
    role: 'Associate Software Engineer',
    categories: ['mobile'],
    diagramNodes: ['Parts Catalog', 'React Native UI', 'Laravel REST APIs'],
    shortSummary:
      'Cross-platform React Native application integrating Laravel APIs for browsing, searching, and purchasing automotive parts.',
    overview:
      'Mobile marketplace enabling buyers and workshops across Libya to search, filter, and purchase automotive spare parts directly from verified sellers.',
    architectureHighlights: [
      'Built clean, responsive React Native screens for parts discovery, cart management, and checkout.',
      'Integrated backend Laravel REST APIs with smooth pagination and error handling.',
      'Optimized mobile performance across Android and iOS devices.'
    ],
    techStack: ['React Native', 'Laravel APIs', 'JavaScript']
  },
  {
    id: 'citizencentric',
    slug: 'citizen-centric',
    featured: false,
    title: 'Citizen Centric',
    domain: 'GovTech Service Portal',
    organization: 'Pamex Soft',
    role: 'Senior Full Stack .NET Developer',
    categories: ['govtech'],
    diagramNodes: ['Citizen Auth', 'Service Requests', 'Support Workflows'],
    shortSummary:
      'Government service platform supporting secure authentication, digital citizen requests, and end-to-end support workflows.',
    overview:
      'Public-sector digital service platform empowering citizens to authenticate securely, submit service applications, and track support requests transparently.',
    architectureHighlights: [
      'Implemented secure authentication and role-based citizen/officer service workflows.',
      'Designed RESTful backend services and SQL Server schemas for audit-ready request tracking.',
      'Built responsive Angular portals simplifying civic service delivery.'
    ],
    techStack: ['ASP.NET Core', 'Angular', 'SQL Server', 'JWT']
  },
  {
    id: 'guardwise',
    slug: 'guardwise',
    featured: false,
    title: 'Guardwise',
    domain: 'Compliance SaaS',
    organization: 'Sumato Solutions',
    role: 'Software Engineer',
    categories: ['saas'],
    diagramNodes: ['Case Intake', 'Compliance Rules', 'Alerts & Documents'],
    shortSummary:
      'Guardianship case management platform featuring compliance tracking, structured document workflows, and configurable alerts.',
    overview:
      'Case and compliance management platform built to help guardianship teams track statutory deadlines, manage sensitive documents, and trigger configurable alerts.',
    architectureHighlights: [
      'Implemented guardianship case lifecycles, compliance tracking milestones, and document workflows.',
      'Engineered configurable notification engines tailored to tenant compliance rules.',
      'Delivered optimized REST APIs and SQL Server storage layers.'
    ],
    techStack: ['ASP.NET Core', 'Angular', 'SQL Server']
  },
  {
    id: 'myhaccpcloud',
    slug: 'myhaccpcloud',
    featured: false,
    title: 'MyHaccpCloud',
    domain: 'Food Safety SaaS',
    organization: 'Sumato Solutions',
    role: 'Software Engineer',
    categories: ['saas'],
    diagramNodes: ['Multi-Tenant Orgs', 'HACCP Workflows', 'Audit Readiness'],
    shortSummary:
      'Multi-tenant food safety compliance platform supporting HACCP documentation, audit readiness, and approval workflows.',
    overview:
      'Cloud food safety platform helping food operators standardize Hazard Analysis Critical Control Point (HACCP) documentation and multi-tenant compliance audits.',
    architectureHighlights: [
      'Engineered multi-tenant access isolation and configurable HACCP documentation workflows.',
      'Built structured audit checklists and approval pipelines hosted on Microsoft Azure.',
      'Collaborated with QA and product stakeholders across Agile delivery cycles.'
    ],
    techStack: ['ASP.NET Core', 'SQL Server', 'Microsoft Azure']
  },
  {
    id: 'appselec',
    slug: 'app-selec',
    featured: false,
    title: 'App Selec',
    domain: 'Offline-First Mobile',
    organization: 'Techswivel',
    role: 'Associate Software Engineer',
    categories: ['mobile'],
    diagramNodes: ['Offline Capture', 'Local SQLite Store', 'Auto Cloud Sync'],
    shortSummary:
      'Attendance management mobile application featuring offline data capture and automatic background sync for construction sites.',
    overview:
      'Field workforce attendance application engineered specifically for remote construction sites with unreliable connectivity.',
    architectureHighlights: [
      'Implemented reliable offline-first attendance capture persisted locally via SQLite/Hive.',
      'Built automatic conflict-safe synchronization when devices regain network connectivity.',
      'Delivered responsive cross-platform UI supporting field supervisors.'
    ],
    techStack: ['Flutter', 'SQLite', 'REST APIs']
  }
];

export const TECH_STACK_TILES: TechSkillTile[] = [
  {
    id: 'aspnet-core',
    name: 'ASP.NET Core',
    iconKey: 'dotnet',
    category: 'backend',
    categoryLabel: 'BACKEND & CORE',
    stackBadge: 'PRIMARY STACK',
    level: 96,
    usage: 'Architecting Clean Architecture REST APIs, multi-tenant SaaS backends, and ERP services across Pamex Soft, Sumato Solutions, and Techswivel.'
  },
  {
    id: 'csharp',
    name: 'C#',
    iconKey: 'csharp',
    category: 'backend',
    categoryLabel: 'BACKEND & CORE',
    stackBadge: 'PRIMARY LANGUAGE',
    level: 95,
    usage: '6+ years writing strongly-typed enterprise C# services with SOLID principles, LINQ, Entity Framework Core, Repository Pattern, and Dependency Injection.'
  },
  {
    id: 'rest-apis',
    name: 'RESTful APIs',
    iconKey: 'api',
    category: 'backend',
    categoryLabel: 'BACKEND & CORE',
    stackBadge: 'CORE ARCHITECTURE',
    level: 95,
    usage: 'Designing versioned, JWT/OAuth 2.0-secured APIs with Swagger/OpenAPI documentation, Stripe webhooks, DocuSign flows, and high-throughput endpoints.'
  },
  {
    id: 'ef-core',
    name: 'EF Core & LINQ',
    iconKey: 'ef',
    category: 'backend',
    categoryLabel: 'BACKEND & CORE',
    stackBadge: 'DATA ACCESS',
    level: 92,
    usage: 'Query optimization, relational schema modeling, migrations, and performance tuning for multi-tenant SQL Server workloads.'
  },
  {
    id: 'angular',
    name: 'Angular',
    iconKey: 'angular',
    category: 'frontend',
    categoryLabel: 'FRONTEND & MOBILE',
    stackBadge: 'PRIMARY FRONTEND',
    level: 92,
    usage: 'Building modular enterprise SPAs, live industrial IoT dashboards, ERP portals, and compliance consoles connected to ASP.NET Core APIs.'
  },
  {
    id: 'flutter',
    name: 'Flutter',
    iconKey: 'flutter',
    category: 'frontend',
    categoryLabel: 'FRONTEND & MOBILE',
    stackBadge: 'CROSS-PLATFORM',
    level: 88,
    usage: 'Delivering cross-platform Android, iOS, and Desktop apps for Pamex ERP, Owner Builder Home, QripIt, Trust Allay, and offline-first App Selec.'
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    iconKey: 'ts',
    category: 'frontend',
    categoryLabel: 'FRONTEND & MOBILE',
    stackBadge: 'PRIMARY LANGUAGE',
    level: 91,
    usage: 'Strict typed Angular state management, RxJS reactive streams, and strongly-typed API integration contracts.'
  },
  {
    id: 'javascript',
    name: 'JavaScript (ES6+)',
    iconKey: 'js',
    category: 'frontend',
    categoryLabel: 'FRONTEND & MOBILE',
    stackBadge: 'WEB CORE',
    level: 90,
    usage: 'Modern ES6+ client workflows, Razor Pages interactivity, React Native logic, and AJAX integrations.'
  },
  {
    id: 'react-native',
    name: 'React Native',
    iconKey: 'react',
    category: 'frontend',
    categoryLabel: 'FRONTEND & MOBILE',
    stackBadge: 'MOBILE',
    level: 82,
    usage: 'Built the Libya Car Marketplace cross-platform e-commerce app integrated with Laravel REST APIs.'
  },
  {
    id: 'html-css',
    name: 'HTML5 & CSS3',
    iconKey: 'html5',
    category: 'frontend',
    categoryLabel: 'FRONTEND & MOBILE',
    stackBadge: 'UI FOUNDATION',
    level: 92,
    usage: 'Responsive layouts, Bootstrap enterprise grids, accessibility semantics, and modern fluid CSS animations.'
  },
  {
    id: 'azure',
    name: 'Microsoft Azure',
    iconKey: 'azure',
    category: 'cloud',
    categoryLabel: 'CLOUD & DEVOPS',
    stackBadge: 'CLOUD PLATFORM',
    level: 88,
    usage: 'Hosting production SaaS platforms, Azure AI automation, Azure Translation API multilingual workflows, and cloud storage.'
  },
  {
    id: 'azure-devops',
    name: 'Azure DevOps & CI/CD',
    iconKey: 'devops',
    category: 'cloud',
    categoryLabel: 'CLOUD & DEVOPS',
    stackBadge: 'DEVOPS',
    level: 87,
    usage: 'Managing Azure Pipelines, automated build/release workflows, Azure Boards sprint tracking, and code reviews at Pamex Soft.'
  },
  {
    id: 'aws-iot',
    name: 'AWS & AWS IoT / MQTT',
    iconKey: 'aws',
    category: 'cloud',
    categoryLabel: 'CLOUD & DEVOPS',
    stackBadge: 'CLOUD & IOT',
    level: 85,
    usage: 'Ingesting real-time PLC industrial machinery telemetry via AWS IoT and MQTT brokers for Service Wing monitoring & alerts.'
  },
  {
    id: 'docker',
    name: 'Docker',
    iconKey: 'docker',
    category: 'cloud',
    categoryLabel: 'CLOUD & DEVOPS',
    stackBadge: 'CONTAINERS',
    level: 82,
    usage: 'Containerizing .NET services and reproducible multi-environment deployment pipelines.'
  },
  {
    id: 'stripe-docusign',
    name: 'Stripe & DocuSign',
    iconKey: 'stripe',
    category: 'cloud',
    categoryLabel: 'CLOUD & DEVOPS',
    stackBadge: 'INTEGRATIONS',
    level: 89,
    usage: 'Integrated secure Stripe payment processing and DocuSign digital contract signing into Owner Builder Home (OBH).'
  },
  {
    id: 'sql-server',
    name: 'SQL Server & SSMS',
    iconKey: 'sqlserver',
    category: 'database',
    categoryLabel: 'DATABASE & TOOLS',
    stackBadge: 'PRIMARY DATABASE',
    level: 94,
    usage: 'Database design, stored procedures, indexing, and SQL Server query optimization across 20+ enterprise & government applications.'
  },
  {
    id: 'sqlite-mongo',
    name: 'SQLite, MongoDB & Hive',
    iconKey: 'mongodb',
    category: 'database',
    categoryLabel: 'DATABASE & TOOLS',
    stackBadge: 'LOCAL & NOSQL',
    level: 84,
    usage: 'Offline mobile persistence with SQLite/Hive auto-sync in App Selec and document stores with MongoDB.'
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    iconKey: 'git',
    category: 'database',
    categoryLabel: 'DATABASE & TOOLS',
    stackBadge: 'VERSION CONTROL',
    level: 93,
    usage: 'Branching workflows, pull-request mentoring, and clean release management across distributed teams.'
  },
  {
    id: 'vs-vscode',
    name: 'Visual Studio & VS Code',
    iconKey: 'vscode',
    category: 'database',
    categoryLabel: 'DATABASE & TOOLS',
    stackBadge: 'DAILY IDE',
    level: 95,
    usage: 'Primary engineering environment for ASP.NET Core debugging, Angular TypeScript, and Flutter cross-platform builds.'
  },
  {
    id: 'postman-swagger',
    name: 'Postman & Swagger',
    iconKey: 'postman',
    category: 'database',
    categoryLabel: 'DATABASE & TOOLS',
    stackBadge: 'API TESTING',
    level: 93,
    usage: 'Contract verification, automated REST API collections, and OpenAPI documentation for client & mobile teams.'
  }
];

export const ENDORSEMENTS_DATA: EndorsementItem[] = [
  {
    id: 'pamex-impact',
    author: 'Pamex Soft Delivery',
    role: 'Senior Full Stack .NET & CI/CD Lead',
    company: 'Owner Builder Home • Pamex ERP • QripIt',
    initials: 'PS',
    highlight: 'Enterprise SaaS & Mentoring',
    quote:
      'Delivered multi-tenant construction SaaS (OBH) with Stripe, DocuSign, and Azure AI alongside Pamex ERP cross-platform apps, while managing Azure DevOps pipelines and mentoring junior developers.'
  },
  {
    id: 'sumato-impact',
    author: 'Sumato Solutions Delivery',
    role: 'Software Engineer — Cloud & Industrial IoT',
    company: 'Service Wing • Trust Allay • Guardwise • MyHaccpCloud',
    initials: 'SS',
    highlight: 'Real-Time IoT & Multi-Tenancy',
    quote:
      'Engineered AWS IoT & MQTT real-time PLC telemetry pipelines for Service Wing and built multi-tenant compliance & multilingual workflows using Azure Translation API across Agile teams.'
  },
  {
    id: 'techswivel-impact',
    author: 'Techswivel Delivery',
    role: 'Associate Software Engineer — GovTech & Mobile',
    company: 'PULSE / PTS • App Selec • Libya Car Marketplace',
    initials: 'TS',
    highlight: 'Government Scale & Offline Sync',
    quote:
      'Contributed to the Government of Pakistan Property Transfer System (PULSE/PTS) for regional land records, offline-sync field attendance apps, and cross-platform mobile commerce.'
  }
];

export const CONTACT_OPTIONS: ContactOptions = {
  projectTypes: [
    'SaaS / ERP Platform',
    'Full-Time Senior .NET Role',
    'Cloud & IoT Architecture',
    'Mobile App (Flutter / RN)',
    'API & System Consulting'
  ],
  budgetTiers: [
    '$1k – $3k',
    '$3k – $8k',
    '$8k – $20k',
    '$20k+ Enterprise',
    'Full-Time / Contract'
  ],
  communicationChannels: [
    { id: 'Email', label: 'Email', icon: 'far fa-envelope' },
    { id: 'WhatsApp', label: 'WhatsApp', icon: 'fab fa-whatsapp' },
    { id: 'LinkedIn', label: 'LinkedIn', icon: 'fab fa-linkedin-in' },
    { id: 'Video Call', label: 'Video Call', icon: 'fas fa-video' }
  ]
};
