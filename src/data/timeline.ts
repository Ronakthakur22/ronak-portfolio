export type TimelineKind = 'education' | 'projects' | 'learning' | 'future'

export interface TimelineEntry {
  id: string
  period: string
  kind: TimelineKind
  title: string
  organization: string
  description: string
  highlights?: string[]
  statusLabel: string
}

/**
 * Editable timeline — add future internships, hackathons, or certifications directly here.
 * No fabricated work experience, internships, or awards are included.
 */
export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'jiit-btech',
    period: '2026–Present',
    kind: 'education',
    title: 'BTech in Computer Science Engineering',
    organization: 'Jaypee Institute of Information Technology, Noida',
    description:
      'Pursuing undergraduate coursework focused on computer science fundamentals, programming in C and C++, data structures, algorithms, and object-oriented design. Expected graduation: 2029.',
    highlights: ['Expected Graduation: 2029', 'Focus: Software & AI Security'],
    statusLabel: 'Current',
  },
  {
    id: 'personal-projects',
    period: 'Hands-on Builds',
    kind: 'projects',
    title: 'Personal Projects & Engineering Exploration',
    organization: 'Self-Directed · Open Source on GitHub',
    description:
      'Built practical repositories spanning core C++ applications, full-stack FastAPI + DBMS systems, and hybrid network intrusion detection — documenting real test outcomes and known limitations openly.',
    highlights: ['AI-NIDS (C++17 + ML)', 'HostelHub AI Secure', 'Smart Banking System'],
    statusLabel: 'Ongoing',
  },
  {
    id: 'technical-learning',
    period: 'Continuous Practice',
    kind: 'learning',
    title: 'Problem-Solving & Security Foundations',
    organization: 'LeetCode · Independent Study',
    description:
      'Practicing Data Structures, Algorithms, C++ STL, linked lists, SQL/DBMS design, and foundational cybersecurity concepts including packet parsing, OWASP LLM risks, prompt-injection defense, and PII handling.',
    highlights: ['100+ LeetCode Solved (102 verified)', '50 Days Badge 2026'],
    statusLabel: 'Active',
  },
  {
    id: 'future-internships',
    period: 'Next Milestone',
    kind: 'future',
    title: 'Future Internships',
    organization: 'Open to Opportunities',
    description:
      'Actively looking for internship opportunities in Software Development, Cybersecurity, or AI Security where I can contribute to real engineering teams and learn production practices. Slot reserved for future roles.',
    statusLabel: 'Open Slot',
  },
  {
    id: 'future-certifications',
    period: 'Planned',
    kind: 'future',
    title: 'Future Certifications & Security Labs',
    organization: 'Editable Roadmap Entry',
    description:
      'Reserved space for verified certifications, CTF write-ups, and hands-on security labs as I complete them. No placeholder awards are listed here.',
    statusLabel: 'Upcoming',
  },
]
