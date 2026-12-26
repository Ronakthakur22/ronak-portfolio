import aiNidsDashboardImg from '../assets/ai-nids-dashboard.png'

export type ProjectCategory = 'Software Development' | 'Cybersecurity' | 'AI / Machine Learning'

export interface ProjectMetric {
  label: string
  value: string
  note: string
}

export interface ArchitectureStage {
  label: string
  detail: string
  tech?: string
}

export interface ProjectItem {
  slug: string
  order: string
  title: string
  shortTitle: string
  subtitle: string
  categoryLabel: string
  categories: ProjectCategory[]
  featured?: boolean
  status: string
  repoName: string
  githubUrl: string
  liveUrl?: string
  liveLabel?: string
  shortDescription: string
  overview: string
  problemStatement: string
  techStack: string[]
  keyFeatures: string[]
  architectureNote: string
  architectureStages: ArchitectureStage[]
  implementationDetails: {
    heading: string
    body: string
  }[]
  metrics?: ProjectMetric[]
  screenshot?: {
    src: string
    alt: string
    caption: string
  }
  limitations: string[]
  honestDisclosure?: string
  codeSnippet?: {
    title: string
    language: string
    code: string
  }
}

export const PROJECT_FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'Software Development',
  'Cybersecurity',
  'AI / Machine Learning',
]

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'ai-nids',
    order: '01',
    title: 'AI-Powered Network Intrusion Detection System',
    shortTitle: 'AI-NIDS',
    subtitle: 'Hybrid C++17 packet engine + Python ML intrusion detection pipeline',
    categoryLabel: 'Flagship · AI Security & Systems',
    categories: ['Cybersecurity', 'AI / Machine Learning', 'Software Development'],
    featured: true,
    status: 'Active Learning Project',
    repoName: 'AI-Powered-Network-Intrusion-Detection-System',
    githubUrl: 'https://github.com/Ronakthakur22/AI-Powered-Network-Intrusion-Detection-System',
    shortDescription:
      'A hybrid network intrusion detection system pairing a multi-threaded C++17 packet engine (libpcap, ring buffer, flow table, signature & behaviour rules) with Python machine learning (Random Forest & Isolation Forest), SQLite storage, and a read-only live web dashboard.',
    overview:
      'AI-NIDS upgrades a JIIT Noida DSA Design Lab packet sniffer into a layered intrusion detection system. The C++17 engine captures packets from live interfaces or replays .pcap/.pcapng files, parses Ethernet/IPv4/TCP/UDP/ICMP headers, tracks bidirectional flows, and computes 22 flow features. Those events stream as JSON lines to a Python pipeline that applies Random Forest and Isolation Forest models, merges alerts into SQLite, renders a live terminal UI and local read-only web dashboard, and exports CSV/JSON reports.',
    problemStatement:
      'Signature-based rules catch known attack strings cleanly, yet they miss unseen traffic patterns or slow behavioural anomalies. Conversely, running pure ML directly over raw packets in Python is difficult to structure around real low-level protocol parsing. AI-NIDS separates responsibilities: deterministic packet parsing and rule matching in C++17, paired with statistical anomaly and classification verdicts in Python.',
    techStack: ['C++17', 'Python', 'scikit-learn', 'SQLite', 'libpcap / Npcap', 'Rich CLI', 'HTML/CSS/JS'],
    keyFeatures: [
      'Two-thread C++17 engine with a circular RingBuffer between capture and analysis threads',
      'FlowTable using a 5-tuple hash map and custom linked list to emit 22 flow-level features',
      '10 built-in URL-decoding signature rules plus custom rule file support (rules/custom.rules)',
      'Behaviour detectors for port scans and SYN floods alongside native .pcap/.pcapng file replay',
      'Python ML layer running Random Forest classification and Isolation Forest anomaly scoring',
      'SQLite persistence (runs, alerts, flows) with CSV/JSON export and a local read-only web dashboard with strict CSP',
    ],
    architectureNote:
      'Each stage communicates over explicit boundaries: raw packets enter C++17 over libpcap (or the built-in pcap reader), emit structured JSON lines on stdout, and are consumed safely as plain data by Python and the read-only dashboard.',
    architectureStages: [
      { label: 'Capture / Replay', detail: 'libpcap / Npcap or native .pcap/.pcapng reader', tech: 'C++17' },
      { label: 'RingBuffer & Parser', detail: 'Circular queue → Ethernet, IPv4, TCP, UDP, ICMP', tech: 'DSA' },
      { label: 'FlowTable & Rules', detail: '5-tuple hash map + linked list (22 features), signatures & scan rules', tech: 'C++17' },
      { label: 'ML Pipeline', detail: 'Random Forest + Isolation Forest verdicts & alert merging', tech: 'Python' },
      { label: 'Storage & UI', detail: 'SQLite DB, Rich CLI dashboard & CSP-hardened web dashboard', tech: 'SQLite / Web' },
    ],
    implementationDetails: [
      {
        heading: 'Deterministic Data Structures in the Hot Path',
        body: 'Built custom ring buffer and linked-list structures directly in cpp/src/ (ring_buffer.hpp, linked_list.hpp) to connect packet capture, flow eviction, and feature extraction cleanly without leaking memory or relying on fragile parsing.',
      },
      {
        heading: 'Defensive Web Dashboard Engineering',
        body: 'The local web dashboard is read-only (POST/PUT/DELETE return 405), enforces CSP without unsafe-inline, validates Host headers against DNS rebinding, and treats hostile packet payloads such as <script> tags strictly as inert text.',
      },
      {
        heading: 'Verified Against Independent Parsers',
        body: 'On data/demo.pcap, the engine’s 841 tracked flows from 2,431 packets matched a separate pure-Python bidirectional 5-tuple parser, and loopback tests captured 176 packets / 48 flows with zero dropped packets.',
      },
    ],
    metrics: [
      { label: 'C++ Unit Checks', value: '296 / 296', note: 'make test — 0 failed (Ubuntu 24.04)' },
      { label: 'Python Tests', value: '31 OK', note: 'unittest discover suite' },
      { label: 'Flow Features', value: '22', note: 'Extracted per completed bidirectional flow' },
      { label: 'Demo Replay', value: '841 flows', note: 'Verified across 2,431 simulated packets' },
    ],
    screenshot: {
      src: aiNidsDashboardImg,
      alt: 'AI-NIDS local web dashboard showing simulated traffic metrics, alerts by severity, protocol distribution, and expandable alert log',
      caption:
        'Actual screenshot from the repository (docs/img/dashboard.png) displaying a static demo snapshot of SIMULATED traffic — no live network was monitored.',
    },
    limitations: [
      'Encrypted traffic (HTTPS, SSH) hides payload content from signature rules; only flow metadata is observable.',
      'Detection only (IDS) — the system alerts and logs but does not block or drop live traffic.',
      'Models trained on simulated traffic learn simulator habits (e.g., a real loopback port scan was flagged as an attack but labelled SYNFlood).',
      'IPv4 only; fragmented packets and cross-segment TCP payload reassembly are not supported.',
      'CIC-IDS2017 CSV loader is unit-tested on sample format files, not yet trained on the full real dataset inside this build.',
      'Windows prebuilt binaries (bin/nids_engine.exe) are cross-compiled and statically checked, but live Windows / Npcap capture remains untested by the author.',
    ],
    honestDisclosure:
      'Base packet sniffer originated in the DSA Design Lab at JIIT Noida. As documented transparently in the repository README, the upgraded C++ engine, Python ML/UI layers, and documentation were developed with AI assistance (Claude).',
    codeSnippet: {
      title: 'rules/custom.rules — Custom signature format',
      language: 'text',
      code: `# Format: ID|Name|severity|pattern  (case-insensitive, URL-decoded)
SIG-SQLI-001|SQL Injection Attempt|high|' or 1=1
SIG-SQLI-002|UNION SELECT Probe|high|union select
SIG-TRAV-001|Path Traversal|high|../../etc/passwd
SIG-XSS-001|Script Tag in Payload|medium|<script>`,
    },
  },
  {
    slug: 'hostelhub-ai-secure',
    order: '02',
    title: 'HostelHub AI Secure',
    shortTitle: 'HostelHub',
    subtitle: 'Full-stack hostel management platform with DBMS depth & layered AI security',
    categoryLabel: 'Full-Stack · AI App Security & DBMS',
    categories: ['Cybersecurity', 'AI / Machine Learning', 'Software Development'],
    status: 'Active Learning Project',
    repoName: 'HostelHub-AI-Secure',
    githubUrl: 'https://github.com/Ronakthakur22/HostelHub-AI-Secure',
    shortDescription:
      'Evolution of a plain HTML/CSS/JS hostel portal into a FastAPI + SQLAlchemy platform with RBAC, 12 normalized tables, SQLite triggers, and a RAG hostel assistant guarded by prompt-injection detection, PII redaction, and output validation.',
    overview:
      'HostelHub started as a static frontend with mock data and grew into a full-stack Python web application built around server-side trust boundaries. Students register, inspect rooms, submit complaints, view mess menus and notices, and query an assistant scoped strictly to their own permitted data. Admins manage students, room capacities, complaints, notices, DBMS SQL reports, and a security monitoring audit log.',
    problemStatement:
      'Typical student management prototypes trust client-side state, store unnormalized tables, and bolt an LLM directly onto internal records without authorization boundaries. HostelHub explores how role-based access control, database-enforced invariants, and layered AI guardrails fit together in a single maintainable codebase.',
    techStack: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite / PostgreSQL', 'Jinja2', 'bcrypt', 'Pytest', 'Docker'],
    keyFeatures: [
      'Server-side sessions, bcrypt password hashing, strict role checks, rate limiting & CSP headers',
      'Normalized 12-table relational schema with 12 CHECK constraints, 6 indexes, 2 SQL views & 4 capacity triggers',
      'Permission-checked RAG assistant pipeline: injection check → PII redaction → scoped retrieval → output validation',
      'Works offline in basic keyword search mode with optional Anthropic or OpenAI-compatible LLM via .env',
      'Admin security monitoring dashboard tracking logged security events and audit trails',
      'Built-in DB Reports page, 26 SQL practice queries, DBMS lab script, and backup/restore utility',
    ],
    architectureNote:
      'Every browser interaction passes through server-side authentication and role dependencies. Assistant prompts pass through layered security checks before any document retrieval or optional LLM call occurs.',
    architectureStages: [
      { label: 'Client & Templates', detail: 'Jinja2 pages + vanilla fetch() with custom CSRF header', tech: 'HTML/CSS/JS' },
      { label: 'FastAPI Routers', detail: 'Pydantic schemas, session & RBAC dependencies', tech: 'FastAPI' },
      { label: 'AI Security Pipeline', detail: 'Injection scorer → PII redactor → scoped RAG → output validator', tech: 'app/security' },
      { label: 'Service Layer', detail: 'Room capacity checks, complaint workflows & event logging', tech: 'Python' },
      { label: 'Relational DBMS', detail: '12 tables, constraints, views, triggers & audit logs', tech: 'SQLite / PG' },
    ],
    implementationDetails: [
      {
        heading: 'Measured Prompt-Injection Evaluation',
        body: 'Evaluated on 142 prompts (73 suspicious, 69 safe) via scripts/run_security_eval.py. Recorded an 80.8% detection rate (59/73 flagged), 19.2% false negative rate, and 7.2% false positive rate (5/69 safe flagged), explicitly publishing every missed paraphrase and false positive.',
      },
      {
        heading: 'Strict Automated Testing Discipline',
        body: 'Pytest suite covers access control (50 tests), assistant guardrails (32), auth (20), complaints (12), and DBMS constraints/triggers (48), among 292 total tests: 289 passing and 3 strict xfail markers documenting known rule-based detector gaps.',
      },
      {
        heading: 'Database-Level Integrity',
        body: 'Room capacity isn’t checked only in Python — 4 SQLite triggers enforce occupancy limits directly inside the database engine, alongside foreign-key cascades and composite primary keys.',
      },
    ],
    metrics: [
      { label: 'Pytest Suite', value: '289 / 292', note: '3 strict xfail known-limitation markers' },
      { label: 'Injection Eval', value: '80.8%', note: '59 of 73 suspicious prompts flagged' },
      { label: 'False Positives', value: '7.2%', note: '5 of 69 safe prompts flagged' },
      { label: 'Schema Depth', value: '12 tables', note: '12 CHECKs, 6 indexes, 2 views, 4 triggers' },
    ],
    limitations: [
      'Prompt-injection detector is rule-based; it misses paraphrases, Hinglish phrasing, spaced-out words, and base64 obfuscation (explicitly documented in docs/AI_SECURITY_EVALUATION.md).',
      'In-memory rate limiting covers a single process only; multi-worker deployments require Redis or a shared store.',
      'No email verification or password-reset flow yet; admins manage account creation/reset.',
      'CSRF protection uses SameSite cookies plus a custom request header rather than per-form CSRF tokens.',
      'Live LLM providers, PostgreSQL, Docker runtime, and full real-browser visual layout checks remain unverified inside the repo build report.',
      'Not professionally security-tested; documented explicitly as a learning and portfolio application.',
    ],
    codeSnippet: {
      title: 'Assistant request defense pipeline',
      language: 'text',
      code: `Student question
  → 1. Rule-based prompt injection check (risk score logged; blocked if >= 50)
  → 2. PII detection & redaction (phones, emails, known student names)
  → 3. Permission-scoped document retrieval (own complaints + public notices only)
  → 4. Optional LLM call via env vars (or offline keyword search mode)
  → 5. Output validation (blocks HTML / malformed / leaked data) with safe fallback`,
    },
  },
  {
    slug: 'smart-banking-system',
    order: '03',
    title: 'Smart Banking System',
    shortTitle: 'Smart Banking',
    subtitle: 'Dual C++ console engine & interactive browser banking interface',
    categoryLabel: 'Software Development · C++ & Web',
    categories: ['Software Development'],
    status: 'Deployed Demo',
    repoName: 'SMART-BANKING-SYSTEM',
    githubUrl: 'https://github.com/Ronakthakur22/SMART-BANKING-SYSTEM',
    liveUrl: 'https://smart-banking-system-six.vercel.app/',
    liveLabel: 'Live Demo',
    shortDescription:
      'A banking system built in C++ with file-backed persistence alongside a browser-based HTML/CSS/JavaScript interface supporting account lifecycle, PIN lockout, transfers, FD calculator, loan eligibility checks, and an admin panel.',
    overview:
      'Smart Banking System started as a C++ terminal application using structs, vectors, and flat-file persistence (bank.txt), and was then ported to an HTML/CSS/JavaScript web interface backed by browser localStorage so anyone can try the workflows directly without compiling locally.',
    problemStatement:
      'Translating core programming logic from a command-line C++ assignment into a usable browser interface teaches state modelling, validation, input/output persistence, and user flow clarity — keeping both versions readable and self-contained.',
    techStack: ['C++', 'HTML', 'CSS', 'JavaScript', 'File Handling', 'localStorage'],
    keyFeatures: [
      'Create new bank accounts with auto-incrementing account numbers (starting at 100001)',
      'PIN-based login with automatic lockout after 3 consecutive incorrect attempts',
      'Deposit, withdraw, and account-to-account money transfers',
      'Account details view with Fixed Deposit (FD) calculator and Loan Eligibility checker',
      'Admin panel to inspect, unlock, and delete accounts',
      'Zero-setup browser demo deployed on Vercel plus standalone C++ terminal binary',
    ],
    architectureNote:
      'Two parallel standalone implementations share the same feature model: banking_system_final.cpp persists records to bank.txt, while index.html mirrors the menus and calculations client-side in localStorage.',
    architectureStages: [
      { label: 'Core Data Model', detail: 'Account struct (number, name, age, PIN, balance, lock state)', tech: 'C++ / JS' },
      { label: 'Auth & Security Flow', detail: 'PIN verification + 3-attempt account lock mechanism', tech: 'State Logic' },
      { label: 'Banking Operations', detail: 'Deposit, withdraw, transfer, FD & loan calculators', tech: 'Algorithms' },
      { label: 'Persistence Layer', detail: 'Flat-file bank.txt (C++) / browser localStorage (Web)', tech: 'Storage' },
      { label: 'Admin Controls', detail: 'View all accounts, unlock frozen accounts, remove entries', tech: 'Panel' },
    ],
    implementationDetails: [
      {
        heading: 'C++ Fundamentals in Practice',
        body: 'Implements account management using C++ structs, std::vector<Account>, and fstream serialization/deserialization (saveAll / loadAll) in banking_system_final.cpp.',
      },
      {
        heading: 'Console-to-Web Translation',
        body: 'Re-created every menu screen (Create Account, Login, Account Menu, Deposit, Withdraw, Transfer, FD Calculator, Loan Eligibility, Admin Panel) inside a zero-dependency single-page index.html deployed on Vercel.',
      },
    ],
    limitations: [
      'Intended strictly as a learning project — not real financial software.',
      'Browser version stores data in client-side localStorage without a backend database or encrypted storage.',
      'Admin login uses simple hardcoded demo credentials documented in the repository README (admin / admin123).',
      'C++ flat-file format (bank.txt) stores records in plaintext without concurrency locking.',
    ],
    codeSnippet: {
      title: 'banking_system_final.cpp — Account model',
      language: 'cpp',
      code: `struct Account {
    int accountNumber;
    string name;
    int age;
    string address;
    int pin;
    double balance;
    bool locked;
    int wrongTries;
};`,
    },
  },
]
