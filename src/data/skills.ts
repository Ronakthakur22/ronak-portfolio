export type SkillCategoryId = 'programming' | 'web' | 'cs' | 'tools'

export interface SkillItem {
  name: string
  context: string
  tag: string
}

export interface SkillCategory {
  id: SkillCategoryId
  index: string
  title: string
  description: string
  skills: SkillItem[]
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    description: 'Core languages used for systems coursework, problem-solving, and application logic.',
    skills: [
      { name: 'C++', context: 'DSA, STL, packet parsing engine, banking core', tag: 'C++17' },
      { name: 'C', context: 'Low-level programming & memory fundamentals', tag: 'Systems' },
      { name: 'Python', context: 'FastAPI backends, ML pipelines, automation', tag: 'Backend / ML' },
      { name: 'JavaScript', context: 'Interactive web interfaces & browser logic', tag: 'Frontend' },
    ],
  },
  {
    id: 'web',
    index: '02',
    title: 'Web Development',
    description: 'Building clean, accessible interfaces and full-stack student applications.',
    skills: [
      { name: 'HTML', context: 'Semantic document structure & accessible markup', tag: 'Markup' },
      { name: 'CSS', context: 'Responsive layouts, typography & UI styling', tag: 'Styling' },
      { name: 'FastAPI', context: 'REST APIs & server-side pages in HostelHub', tag: 'Project Stack' },
      { name: 'Jinja2', context: 'Templated multi-role dashboards in HostelHub', tag: 'Project Stack' },
    ],
  },
  {
    id: 'cs',
    index: '03',
    title: 'Computer Science',
    description: 'Foundational concepts applied directly inside real repositories and DSA practice.',
    skills: [
      { name: 'Data Structures & Algorithms', context: '100+ LeetCode problems & flow tracking', tag: 'Core CS' },
      { name: 'Object-Oriented Programming', context: 'Structured modular design across C++ & Python', tag: 'Core CS' },
      { name: 'STL', context: 'Vectors, hash maps & containers for problem-solving', tag: 'C++' },
      { name: 'Linked Lists', context: 'Custom doubly-linked lists in AI-NIDS flow table', tag: 'Core CS' },
    ],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Tools & Ecosystem',
    description: 'Version control, testing, data storage, and machine learning tooling from projects.',
    skills: [
      { name: 'Git', context: 'Branching, version history & local workflows', tag: 'Workflow' },
      { name: 'GitHub', context: 'Public repositories, documentation & publishing', tag: 'Collaboration' },
      { name: 'SQLite & SQLAlchemy', context: 'Normalized schemas, triggers & alert storage', tag: 'Database' },
      { name: 'scikit-learn & Pytest', context: 'Random Forest / Isolation Forest & test suites', tag: 'ML / QA' },
    ],
  },
]
