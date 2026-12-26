import { PROFILE } from '../data/profile'

export function downloadVCard() {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Thakur;Ronak;;;',
    `FN:${PROFILE.name}`,
    `ORG:${PROFILE.education.institution}`,
    'TITLE:Aspiring AI Security Engineer | BTech CSE Student',
    `TEL;TYPE=CELL:${PROFILE.phoneHref.replace('tel:', '')}`,
    `EMAIL;TYPE=INTERNET:${PROFILE.contactEmail}`,
    `ADR;TYPE=HOME:;;${PROFILE.location};;;;`,
    `URL:${PROFILE.siteUrl}`,
    `URL:${PROFILE.profiles.github.url}`,
    `URL:${PROFILE.profiles.linkedin.url}`,
    `NOTE:BTech CSE (Class of ${PROFILE.education.graduationYear}) at JIIT Noida. 100+ LeetCode solved. Open to Internship Opportunities.`,
    'END:VCARD',
  ].join('\r\n')

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'Ronak_Thakur.vcf'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function getRecruiterSummaryText() {
  return [
    `${PROFILE.name} — ${PROFILE.identityLine}`,
    `Education: ${PROFILE.education.degree}, ${PROFILE.education.institution} (${PROFILE.education.period}, Expected ${PROFILE.education.graduationYear})`,
    `Location: ${PROFILE.location} (College: ${PROFILE.collegeLocation})`,
    `Availability: ${PROFILE.availability}`,
    `Core Skills: C++, C, Python, JavaScript, HTML, CSS, DSA, OOP, STL, Linked Lists, Git/GitHub, SQLite, FastAPI`,
    `Problem Solving: LeetCode ${PROFILE.leetcodeSnapshot.milestoneLabel} (${PROFILE.leetcodeSnapshot.totalSolved} verified: ${PROFILE.leetcodeSnapshot.easy}E / ${PROFILE.leetcodeSnapshot.medium}M / ${PROFILE.leetcodeSnapshot.hard}H · ${PROFILE.leetcodeSnapshot.badges[0]})`,
    `Key Projects:`,
    `  1. AI-NIDS — Hybrid C++17 packet engine + Python ML (296/296 C++ checks, 31 Python tests OK)`,
    `  2. HostelHub AI Secure — FastAPI + 12-table DBMS + RAG AI security pipeline (289/292 tests pass)`,
    `  3. Smart Banking System — C++ console + live Vercel web demo`,
    `Links: ${PROFILE.siteUrl} | ${PROFILE.profiles.github.url} | ${PROFILE.profiles.linkedin.url}`,
    `Contact: ${PROFILE.contactEmail} | ${PROFILE.phone}`,
  ].join('\n')
}
