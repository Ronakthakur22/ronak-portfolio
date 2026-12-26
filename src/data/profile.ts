/**
 * SINGLE SOURCE OF TRUTH FOR PERSONAL PROFILE & EDITABLE PLACEHOLDERS
 * Update contactEmail, siteUrl, photoPath, and resumePdfPath when ready.
 */

export const PROFILE = {
  name: 'Ronak Thakur',
  firstName: 'Ronak',
  monogram: 'RT.',
  roleLabel: 'COMPUTER SCIENCE ENGINEERING STUDENT',
  headline: "Hi, I'm Ronak Thakur.",
  rotatingStatements: [
    'Building Software.',
    'Exploring Cybersecurity.',
    'Learning AI Security.',
  ],
  identityLine: 'Aspiring AI Security Engineer | Computer Science Student | Software Developer',
  heroIntro:
    "I'm a Computer Science Engineering student at JIIT Noida, passionate about software development, problem-solving and exploring the intersection of artificial intelligence and cybersecurity.",
  availability: 'Open to Internship Opportunities',
  location: 'Faridabad, India',
  collegeLocation: 'Noida, India',
  phone: '+91 97111 07032',
  phoneHref: 'tel:+919711107032',
  education: {
    degree: 'BTech in Computer Science Engineering',
    shortDegree: 'BTech CSE',
    institution: 'Jaypee Institute of Information Technology (JIIT), Noida',
    shortInstitution: 'JIIT Noida',
    graduationYear: '2029',
    batch: '2025–2029',
    period: '2025–Present',
  },
  interests: [
    'Artificial Intelligence Security',
    'Cybersecurity',
    'Software Development',
    'Network Security',
    'Machine Learning',
    'Problem Solving',
  ],
  /**
   * Contact email used by the Copy Email button, Resume preview, and mailto fallback.
   * Can also be overridden with VITE_CONTACT_EMAIL in Vercel environment variables.
   */
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'ronakthakur2245@gmail.com',
  contactEmailDisplayPlaceholder: 'ronakthakur2245@gmail.com',
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT ?? '',
  siteUrl: import.meta.env.VITE_SITE_URL ?? 'https://ronakthakur22.github.io/ronak-portfolio',

  /** Drop your headshot at /public/profile.jpg to automatically display it in the hero. */
  photoPath: `${import.meta.env.BASE_URL}profile.jpg`,

  /** Replace /public/resume/Ronak_Thakur_Resume.pdf with your final resume PDF. */
  resumePdfPath: `${import.meta.env.BASE_URL}resume/Ronak_Thakur_Resume.pdf`,
  resumeFileName: 'Ronak_Thakur_Resume.pdf',

  profiles: {
    github: {
      label: 'GitHub',
      handle: '@Ronakthakur22',
      url: 'https://github.com/Ronakthakur22',
      username: 'Ronakthakur22',
    },
    linkedin: {
      label: 'LinkedIn',
      handle: 'ronak-thakur-b043a6219',
      url: 'https://www.linkedin.com/in/ronak-thakur-b043a6219/',
    },
    leetcode: {
      label: 'LeetCode',
      handle: 'RONAKTHAKUR_22',
      url: 'https://leetcode.com/u/RONAKTHAKUR_22/',
      username: 'RONAKTHAKUR_22',
    },
  },

  /**
   * Verified public snapshot from LeetCode profile (RONAKTHAKUR_22) on 26 Dec 2026.
   * Update manually whenever your solved count grows.
   */
  leetcodeSnapshot: {
    milestoneLabel: '100+',
    totalSolved: 102,
    easy: 42,
    medium: 53,
    hard: 7,
    badges: ['50 Days Badge 2026'],
    lastVerified: '26 Dec 2026',
  },
} as const

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const

export type NavSectionId = (typeof NAV_ITEMS)[number]['id']
