export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: "code" | "brain" | "globe" | "smartphone" | "layers" | "workflow";
  capabilities: string[];
  technologies: string[];
  useCases: {
    industry: string;
    detail: string;
  }[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: "AI & ML" | "SaaS & Web" | "Mobile Apps" | "FinTech";
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  client: string;
  timeline: string;
  mockupType: "jobpsych" | "qrlab" | "hisaabkitab" | "readora";
  challenge: string;
  solution: string;
  architecture: string[];
  outcomes: {
    metric: string;
    label: string;
  }[];
}

export interface SolutionItem {
  id: string;
  badge: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  metrics: { value: string; label: string }[];
}

export interface InsightPost {
  slug: string;
  title: string;
  category: "Artificial Intelligence" | "Architecture" | "Product Engineering" | "Automation";
  date: string;
  readTime: string;
  excerpt: string;
  author: {
    name: string;
    role: string;
    initials: string;
  };
  featured?: boolean;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const CAPABILITIES = [
  { label: "Software Engineering", icon: "code" as const },
  { label: "Artificial Intelligence", icon: "brain" as const },
  { label: "Mobile Development", icon: "smartphone" as const },
  { label: "Intelligent Automation", icon: "workflow" as const },
  { label: "Cloud & SaaS Solutions", icon: "cloud" as const },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "custom-software",
    number: "01",
    title: "Custom Software Development",
    shortDescription:
      "Scalable, secure, and purpose-built software solutions.",
    fullDescription:
      "We architect and engineer bespoke software platforms tailored to complex operational requirements. From mission-critical internal systems to customer-facing platforms, every line of code is built for longevity, maintainability, and high availability.",
    icon: "code",
    capabilities: [
      "Domain-driven backend architecture & microservices",
      "Legacy system modernization & cloud migration",
      "High-throughput API & event-driven systems",
      "Enterprise security, RBAC & compliance readiness",
    ],
    technologies: ["TypeScript", "Node.js", "Python", "Go", "PostgreSQL", "Docker", "Kubernetes", "AWS"],
    useCases: [
      {
        industry: "Logistics & Supply Chain",
        detail: "Real-time fleet telemetry, warehouse orchestration, and predictive routing systems.",
      },
      {
        industry: "Financial Services",
        detail: "Auditable ledger engines, automated reconciliation, and secure client portals.",
      },
    ],
  },
  {
    id: "ai-agents",
    number: "02",
    title: "Artificial Intelligence & AI Agents",
    shortDescription:
      "Intelligent AI systems, AI agents, LLM integrations, RAG applications, and business automation.",
    fullDescription:
      "We move organizations beyond proof-of-concept prompts into production-grade AI systems. Our team engineers autonomous AI agents, enterprise RAG pipelines, semantic search, and custom LLM integrations with strict evaluation, guardrails, and observability.",
    icon: "brain",
    capabilities: [
      "Autonomous multi-agent workflows & tool-calling systems",
      "Enterprise RAG (Retrieval-Augmented Generation) & vector indexing",
      "Custom LLM fine-tuning, evaluation & latency optimization",
      "Document intelligence, OCR & structured extraction",
    ],
    technologies: ["OpenAI", "Anthropic", "Gemini", "LangGraph", "Python", "pgvector", "FastAPI", "Redis"],
    useCases: [
      {
        industry: "Legal & Compliance",
        detail: "Citation-backed contract intelligence and automated regulatory review.",
      },
      {
        industry: "Enterprise Support & Ops",
        detail: "Tier-1/Tier-2 autonomous resolution agents integrated directly with CRM & ERP.",
      },
    ],
  },
  {
    id: "web-development",
    number: "03",
    title: "Web Development",
    shortDescription:
      "Modern websites, web applications, dashboards, and enterprise platforms.",
    fullDescription:
      "We craft ultra-fast, accessible, and visually refined web applications that deliver desktop-caliber responsiveness. Whether building data-dense operational dashboards or flagship digital experiences, we engineer for Core Web Vitals and conversion clarity.",
    icon: "globe",
    capabilities: [
      "Full-stack Next.js & React enterprise web applications",
      "Real-time analytics dashboards & collaborative interfaces",
      "Design systems & reusable component libraries",
      "Edge rendering, SEO architecture & performance tuning",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GraphQL", "GraphQL", "Vercel", "Cloudflare"].filter(
      (v, i, a) => a.indexOf(v) === i
    ),
    useCases: [
      {
        industry: "B2B Enterprise",
        detail: "Multi-tenant customer portals with live reporting and granular permissions.",
      },
      {
        industry: "High-Growth Startups",
        detail: "Category-defining product interfaces engineered for rapid iteration.",
      },
    ],
  },
  {
    id: "mobile-apps",
    number: "04",
    title: "Mobile Application Development",
    shortDescription:
      "High-performance Android and iOS applications.",
    fullDescription:
      "We build fluid, reliable mobile experiences that users open every day. Combining native-grade performance, offline-first synchronization, and intuitive gesture design, our mobile products scale effortlessly across iOS and Android ecosystems.",
    icon: "smartphone",
    capabilities: [
      "Cross-platform iOS & Android engineering (React Native / Flutter)",
      "Offline-first data sync & local encrypted storage",
      "Biometric security, push notifications & deep linking",
      "App Store & Play Store release pipelines & telemetry",
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Expo", "SQLite", "Firebase"],
    useCases: [
      {
        industry: "Consumer FinTech",
        detail: "Instant expense tracking, biometric authentication, and real-time balance insights.",
      },
      {
        industry: "Utility & Productivity",
        detail: "Hardware-accelerated camera scanning, QR generation, and seamless cloud sync.",
      },
    ],
  },
  {
    id: "saas-engineering",
    number: "05",
    title: "SaaS & Product Engineering",
    shortDescription:
      "End-to-end SaaS development, architecture, and product engineering.",
    fullDescription:
      "From zero-to-one MVP architecture to multi-region enterprise scale, we partner with founders and product leaders to engineer resilient SaaS businesses—complete with multi-tenancy, subscription billing, usage metering, and analytics.",
    icon: "layers",
    capabilities: [
      "Multi-tenant database isolation & workspace architecture",
      "Stripe billing, seat licensing & usage-based metering",
      "SSO, SAML, OAuth & enterprise onboarding flows",
      "CI/CD automation, observability & zero-downtime deployments",
    ],
    technologies: ["Next.js", "PostgreSQL", "Prisma", "Stripe", "Auth0", "Terraform", "AWS"],
    useCases: [
      {
        industry: "Vertical SaaS",
        detail: "End-to-end subscription platforms built from initial discovery to Series A scale.",
      },
      {
        industry: "AI-Native Products",
        detail: "Token-metered AI workspaces with team collaboration and audit logs.",
      },
    ],
  },
  {
    id: "workflow-automation",
    number: "06",
    title: "Workflow Automation",
    shortDescription:
      "Intelligent business workflows, API integrations, and operational automation.",
    fullDescription:
      "Eliminate manual bottlenecks and fragmented tooling. We design fault-tolerant automation pipelines that connect your CRM, ERP, databases, and AI models—turning hours of repetitive operational overhead into reliable, autonomous execution.",
    icon: "workflow",
    capabilities: [
      "Custom API orchestration & bidirectional system sync",
      "Event-driven webhooks, queues & retry-safe pipelines",
      "AI-augmented data enrichment & routing workflows",
      "Automated reporting, invoicing & operational alerts",
    ],
    technologies: ["Node.js", "Python", "n8n", "Temporal", "Webhooks", "Kafka", "REST / GraphQL"],
    useCases: [
      {
        industry: "Revenue Operations",
        detail: "Automated lead qualification, CRM enrichment, and instant proposal generation.",
      },
      {
        industry: "Back-Office Finance",
        detail: "Autonomous invoice extraction, approval routing, and ERP ledger posting.",
      },
    ],
  },
];

export const APPROACH_STEPS = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand business challenges, user workflows, technical constraints, and high-leverage opportunities.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "Define the right product architecture, AI integration model, security posture, and execution roadmap.",
  },
  {
    number: "03",
    title: "Engineer",
    description:
      "Design, develop, test, and integrate resilient software systems with transparent milestone delivery.",
  },
  {
    number: "04",
    title: "Evolve",
    description:
      "Deploy to production, monitor real-world performance, and continuously optimize as your business scales.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "jobpsych",
    title: "JobPsych",
    category: "AI & ML",
    tagline: "AI-Powered Career Intelligence Platform",
    shortDescription:
      "An intelligent career platform combining semantic skill mapping, AI resume diagnostics, and adaptive interview coaching.",
    fullDescription:
      "JobPsych reimagines career progression through applied artificial intelligence. Engineered by QEVORAS from core data models to real-time inference interfaces, the platform analyzes candidate profiles against live market demand, pinpoints skill gaps, and delivers personalized preparation paths.",
    tags: ["Next.js", "AI Agents", "RAG", "PostgreSQL", "TypeScript"],
    client: "JobPsych Labs",
    timeline: "14 Weeks",
    mockupType: "jobpsych",
    challenge:
      "Job seekers struggled with generic career advice and opaque ATS screening, while static assessment tools failed to adapt to rapidly shifting industry skill requirements.",
    solution:
      "We engineered a multi-stage AI career engine using structured LLM evaluation, vector-based role matching, and a real-time interactive dashboard that transforms raw resumes into actionable intelligence.",
    architecture: [
      "Hybrid vector + full-text role matching engine on PostgreSQL & pgvector",
      "Streaming AI feedback pipeline with deterministic rubric scoring",
      "Modular Next.js App Router workspace with sub-100ms route transitions",
      "Privacy-first document parsing with PII redaction safeguards",
    ],
    outcomes: [
      { metric: "94%", label: "Role-match accuracy score" },
      { metric: "3.4x", label: "Faster interview readiness" },
      { metric: "<1.2s", label: "AI diagnostic response time" },
    ],
  },
  {
    slug: "qrlab",
    title: "QRLab",
    category: "Mobile Apps",
    tagline: "QR Code Generation & Analytics Mobile Application",
    shortDescription:
      "A sleek, high-performance mobile studio for generating branded dynamic QR codes with real-time scan telemetry.",
    fullDescription:
      "QRLab elevates everyday QR generation into a precision mobile utility for creators, retail brands, and event teams. Built with native-grade camera responsiveness, custom vector styling, and instant cloud synchronization across devices.",
    tags: ["React Native", "TypeScript", "Dynamic Links", "Cloud Sync", "iOS & Android"],
    client: "QRLab Studio",
    timeline: "10 Weeks",
    mockupType: "qrlab",
    challenge:
      "Existing QR apps were cluttered with ads, produced low-resolution exports, and lacked dynamic link editing or scan analytics for business users.",
    solution:
      "We crafted an ultra-clean dark-mode mobile experience featuring real-time SVG QR customization, instant high-DPI export, and a lightweight edge redirect service for live scan analytics.",
    architecture: [
      "Hardware-accelerated camera scanner & real-time SVG canvas renderer",
      "Offline-first local vault with conflict-free cloud synchronization",
      "Edge-routed dynamic redirect layer with geographic & device telemetry",
      "Consistent 60fps micro-interactions across iOS and Android",
    ],
    outcomes: [
      { metric: "4.9★", label: "Average user rating" },
      { metric: "50ms", label: "Edge redirect latency" },
      { metric: "120k+", label: "Dynamic codes generated" },
    ],
  },
  {
    slug: "hisaabkitab",
    title: "HisaabKitab",
    category: "FinTech",
    tagline: "Personal Finance & Expense Management Application",
    shortDescription:
      "Effortless personal finance, smart expense categorization, and real-time cashflow clarity built for everyday speed.",
    fullDescription:
      "HisaabKitab brings enterprise-grade financial clarity to personal and small-business money management. Designed for zero-friction daily logging, automated ledger summaries, and clear visual budgeting across accounts and currencies.",
    tags: ["Mobile App", "FinTech", "Analytics", "Offline-First", "Node.js"],
    client: "HisaabKitab Technologies",
    timeline: "12 Weeks",
    mockupType: "hisaabkitab",
    challenge:
      "Users abandoned traditional expense trackers due to tedious manual entry, slow interfaces, and confusing accounting jargon.",
    solution:
      "We engineered a two-tap transaction flow paired with intelligent category prediction, visual monthly cashflow projections, and instant split-ledger settlement tracking.",
    architecture: [
      "Encrypted local-first SQLite ledger with automatic cloud backup",
      "Smart merchant & category classification engine",
      "Real-time cashflow aggregation and budget threshold alerts",
      "Biometric vault protection and exportable PDF/CSV statements",
    ],
    outcomes: [
      { metric: "2.1s", label: "Average expense log time" },
      { metric: "68%", label: "90-day active retention" },
      { metric: "99.98%", label: "Sync reliability across devices" },
    ],
  },
  {
    slug: "readora-ai",
    title: "Readora AI",
    category: "SaaS & Web",
    tagline: "AI-Powered Document Interaction Platform",
    shortDescription:
      "A high-precision AI workspace for querying, synthesizing, and verifying insights across dense technical and business documents.",
    fullDescription:
      "Readora AI transforms static PDFs, research papers, and enterprise manuals into interactive knowledge bases. With inline page citations, side-by-side verification, and multi-document synthesis, teams extract verified answers in seconds.",
    tags: ["RAG", "LLM", "Next.js", "Vector Search", "Python"],
    client: "Readora AI",
    timeline: "16 Weeks",
    mockupType: "readora",
    challenge:
      "Knowledge workers spent hours manually cross-referencing lengthy reports, while generic AI chat tools hallucinated facts without traceable citations.",
    solution:
      "We built a citation-anchored RAG workspace that indexes layout-aware document chunks and highlights exact source paragraphs alongside every synthesized answer.",
    architecture: [
      "Layout-aware PDF chunking & hybrid semantic/BM25 retrieval pipeline",
      "Verifiable inline citation linking directly to document coordinates",
      "Multi-document workspace with team collections and role permissions",
      "Streaming token interface with deterministic source grounding",
    ],
    outcomes: [
      { metric: "82%", label: "Reduction in document review time" },
      { metric: "99.1%", label: "Citation grounding accuracy" },
      { metric: "500+", label: "Pages indexed in under 15s" },
    ],
  },
];

export const WHY_QEVORA = [
  {
    number: "01",
    title: "AI-Native Engineering",
    description:
      "We treat intelligence as a foundational architectural layer—not an afterthought—embedding LLMs, agents, and automation where they create measurable leverage.",
  },
  {
    number: "02",
    title: "Scalable Architecture",
    description:
      "Clean modular systems designed to handle growth from initial launch to global enterprise traffic without costly rewrites.",
  },
  {
    number: "03",
    title: "Business-Focused Solutions",
    description:
      "Every technical decision ties directly to commercial outcomes: faster time-to-market, operational efficiency, and durable competitive advantage.",
  },
  {
    number: "04",
    title: "Modern Technology Stack",
    description:
      "Battle-tested modern frameworks, cloud-native infrastructure, and typed end-to-end codebases that your internal teams will love maintaining.",
  },
  {
    number: "05",
    title: "Security & Performance",
    description:
      "Zero-trust thinking, encrypted data flows, automated testing, and sub-second responsiveness engineered from day one.",
  },
  {
    number: "06",
    title: "Long-Term Technical Partnership",
    description:
      "We operate as an extension of your leadership and engineering team—transparent, proactive, and committed beyond launch day.",
  },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: "ai-business",
    badge: "Artificial Intelligence",
    title: "AI-Powered Business Solutions",
    summary:
      "Embed custom intelligence directly into your products and internal operations with verifiable accuracy and enterprise governance.",
    challenge:
      "Organizations want to leverage generative AI and autonomous agents, yet struggle with hallucinations, data privacy, and disconnected prototypes.",
    approach:
      "We architect private, citation-grounded RAG pipelines, custom agentic workflows, and automated evaluation suites that integrate seamlessly with your existing data stack.",
    deliverables: [
      "Enterprise Knowledge Assistants & RAG",
      "Autonomous Customer & Ops AI Agents",
      "Predictive Analytics & Document Intelligence",
      "LLM Guardrails, Evals & Cost Optimization",
    ],
    metrics: [
      { value: "70%", label: "Faster knowledge retrieval" },
      { value: "99%+", label: "Grounded citation precision" },
    ],
  },
  {
    id: "digital-transformation",
    badge: "Modernization",
    title: "Digital Transformation",
    summary:
      "Modernize fragmented legacy software into cohesive, cloud-native digital ecosystems without disrupting ongoing operations.",
    challenge:
      "Outdated monoliths, manual spreadsheets, and brittle integrations slow down product velocity and inflate maintenance costs.",
    approach:
      "We execute phased strangler-fig migrations, unify data layers, and introduce modern web and mobile interfaces backed by resilient cloud infrastructure.",
    deliverables: [
      "Legacy Architecture Audit & Modernization Roadmap",
      "Cloud-Native Re-Platforming & API Layer",
      "Unified Data & Real-Time Reporting Dashboards",
      "Zero-Downtime Cutover & Team Enablement",
    ],
    metrics: [
      { value: "3x", label: "Faster release cadence" },
      { value: "45%", label: "Lower infrastructure overhead" },
    ],
  },
  {
    id: "enterprise-software",
    badge: "Core Systems",
    title: "Enterprise Software",
    summary:
      "Mission-critical platforms engineered for strict security, high concurrency, complex permissions, and global reliability.",
    challenge:
      "Off-the-shelf tools rarely fit proprietary workflows, forcing enterprises into fragile workarounds and security compromises.",
    approach:
      "We deliver custom-engineered enterprise platforms with domain-driven architecture, granular RBAC, SSO, comprehensive audit trails, and SLA-grade observability.",
    deliverables: [
      "Custom ERP, CRM & Operations Platforms",
      "Enterprise SSO, RBAC & Compliance Controls",
      "High-Availability Multi-Region Infrastructure",
      "Automated QA, Load Testing & Security Audits",
    ],
    metrics: [
      { value: "99.99%", label: "Target platform uptime" },
      { value: "SOC 2", label: "Security-ready architecture" },
    ],
  },
  {
    id: "intelligent-automation",
    badge: "Operations",
    title: "Intelligent Automation",
    summary:
      "Connect your business systems and automate repetitive cognitive and operational workflows end-to-end.",
    challenge:
      "Skilled teams lose hundreds of hours every month manually copying data, triaging requests, and reconciling across disconnected apps.",
    approach:
      "We combine deterministic API orchestration with AI decision nodes—building reliable, observable workflows with human-in-the-loop checkpoints where needed.",
    deliverables: [
      "End-to-End CRM, ERP & Billing Orchestration",
      "AI-Powered Document & Ticket Triage",
      "Fault-Tolerant Webhook & Queue Pipelines",
      "Real-Time Exception Monitoring & Alerts",
    ],
    metrics: [
      { value: "20+ hrs", label: "Saved per team member / mo" },
      { value: "0", label: "Manual data-entry errors" },
    ],
  },
  {
    id: "saas-product",
    badge: "Product Engineering",
    title: "SaaS Product Development",
    summary:
      "Go from vision to a category-leading, multi-tenant SaaS product engineered for rapid customer acquisition and scale.",
    challenge:
      "Founders and product teams need to ship quickly without accumulating architectural debt that stalls growth after product-market fit.",
    approach:
      "We bring a battle-tested SaaS engineering blueprint—pairing refined UI/UX design with multi-tenancy, subscription billing, analytics, and scalable APIs.",
    deliverables: [
      "Product Discovery, UX Architecture & Design System",
      "Multi-Tenant SaaS Core & Subscription Billing",
      "Usage Metering, Webhooks & Public API",
      "Analytics, Onboarding & Growth Instrumentation",
    ],
    metrics: [
      { value: "8–12 wks", label: "Concept to production launch" },
      { value: "100k+", label: "Concurrent user readiness" },
    ],
  },
];

export const INSIGHTS: InsightPost[] = [
  {
    slug: "production-rag-systems-enterprise-scale",
    title: "Architecting Production RAG Systems at Enterprise Scale",
    category: "Artificial Intelligence",
    date: "November 18, 2026",
    readTime: "7 min read",
    featured: true,
    excerpt:
      "Why naive vector similarity fails in enterprise environments—and how hybrid retrieval, layout-aware chunking, and deterministic citation checks unlock 99%+ grounding accuracy.",
    author: {
      name: "Tariq Al-Mansoor",
      role: "Principal AI Architect",
      initials: "TA",
    },
    sections: [
      {
        heading: "Beyond Demo-Grade Retrieval",
        body: [
          "Most Retrieval-Augmented Generation prototypes look impressive on ten clean PDFs and collapse the moment they encounter real enterprise knowledge bases—tables, nested clauses, acronyms, and conflicting document versions.",
          "At QEVORAS Technologies, we treat RAG as an information retrieval engineering discipline first and a prompting problem second. Precision starts long before a token reaches an LLM.",
        ],
      },
      {
        heading: "Hybrid Search & Layout-Aware Indexing",
        body: [
          "Pure dense embeddings frequently miss exact part numbers, legal clause identifiers, and domain-specific terminology. Pairing dense vector search with lexical BM25 scoring via Reciprocal Rank Fusion consistently raises top-5 recall by 25–40%.",
          "Equally important is preserving document hierarchy during ingestion: keeping headings, table headers, and page coordinates attached to every chunk so the model—and the user—always sees exact provenance.",
        ],
      },
      {
        heading: "Continuous Evaluation as a CI Gate",
        body: [
          "Every production AI system we ship includes an automated golden dataset that measures retrieval recall, citation faithfulness, and latency on every pull request. This turns AI iteration from guesswork into predictable engineering.",
        ],
      },
    ],
  },
  {
    slug: "multi-agent-workflows-in-production",
    title: "Designing Multi-Agent Workflows That Don't Break in Production",
    category: "Automation",
    date: "November 04, 2026",
    readTime: "6 min read",
    excerpt:
      "A practical blueprint for bounded autonomy: typed tool contracts, idempotent state machines, and human-in-the-loop escalation for enterprise AI agents.",
    author: {
      name: "Elena Vance",
      role: "VP of Engineering",
      initials: "EV",
    },
    sections: [
      {
        heading: "Bounded Autonomy Beats Open-Ended Loops",
        body: [
          "Unconstrained autonomous loops are fragile and expensive. In production business operations, reliability comes from pairing deterministic state machines with focused, narrow-scope AI reasoning steps.",
          "By defining strict JSON schemas for every tool invocation and capping retry budgets, teams gain the adaptability of LLMs without sacrificing auditability.",
        ],
      },
      {
        heading: "Observability and Graceful Escalation",
        body: [
          "High-trust automation knows when to ask a human. Confidence thresholds, full trace logging, and one-click approval queues turn AI agents into dependable operational teammates.",
        ],
      },
    ],
  },
  {
    slug: "modular-saas-architecture-scaling",
    title: "From MVP to Global Scale: Designing Modular SaaS Foundations",
    category: "Architecture",
    date: "October 22, 2026",
    readTime: "5 min read",
    excerpt:
      "How disciplined module boundaries, row-level tenant isolation, and clean API contracts let startups move fast today without rewriting tomorrow.",
    author: {
      name: "Daniel Okafor",
      role: "Staff Systems Architect",
      initials: "DO",
    },
    sections: [
      {
        heading: "The Myth of Throwaway MVPs",
        body: [
          "Speed and architectural clarity are not opposites. Choosing a well-structured modular monolith with strict domain boundaries lets small teams ship in weeks while preserving clean extraction paths as load grows.",
        ],
      },
      {
        heading: "Multi-Tenancy & Observability From Day One",
        body: [
          "Retrofitting tenant isolation, structured logging, and usage metering after launch is notoriously painful. Building these primitives into the initial foundation pays dividends from your very first enterprise contract.",
        ],
      },
    ],
  },
  {
    slug: "sub-100ms-interfaces-product-craft",
    title: "Sub-100ms Product Craft: Why Speed Defines Enterprise Trust",
    category: "Product Engineering",
    date: "October 09, 2026",
    readTime: "5 min read",
    excerpt:
      "Perceived performance is a core UX feature. Inside our approach to optimistic UI updates, edge caching, and restrained motion design.",
    author: {
      name: "Sora Takahashi",
      role: "Lead Product Designer",
      initials: "ST",
    },
    sections: [
      {
        heading: "Speed Communicates Engineering Rigor",
        body: [
          "Before a prospect ever reads your security whitepaper, they feel the responsiveness of your interface. Instant transitions, crisp typography, and zero layout shift immediately signal technical maturity.",
        ],
      },
      {
        heading: "Purposeful Motion Over Decoration",
        body: [
          "Great interaction design clarifies hierarchy and spatial continuity without ever slowing the user down. We benchmark every animation against responsiveness and reduced-motion accessibility.",
        ],
      },
    ],
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Zain Al-Qadir",
    role: "Founder & Chief Executive Officer",
    initials: "ZQ",
    focus: "Product Strategy & Global Partnerships",
    bio: "Leads QEVORAS's vision, enterprise partnerships, and technical direction across international markets.",
  },
  {
    name: "Elena Vance",
    role: "VP of Engineering",
    initials: "EV",
    focus: "Distributed Systems & Cloud Architecture",
    bio: "Oversees engineering excellence, architectural reviews, and high-reliability delivery across all client squads.",
  },
  {
    name: "Tariq Al-Mansoor",
    role: "Principal AI Architect",
    initials: "TA",
    focus: "LLMs, Agentic Systems & RAG",
    bio: "Architects production AI platforms, retrieval engines, and intelligent automation frameworks.",
  },
  {
    name: "Sora Takahashi",
    role: "Head of Product Design",
    initials: "ST",
    focus: "Design Systems & Interactive UX",
    bio: "Shapes QEVORAS's visual precision, human-centered product flows, and enterprise design systems.",
  },
];
