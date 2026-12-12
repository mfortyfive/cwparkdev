// All of the site's text lives here.

import {
  siCss,
  siGithub,
  siHtml5,
  siJavascript,
  siPython,
  siTypescript,
} from 'simple-icons'
import cwparkDevThumb from './assets/projects/cwpark-dev.webp'
import { deviconCsharp, deviconLinkedin } from './devicon'
import {
  antiqueVase,
  barbell,
  camera,
  chessKnight,
  cookingPot,
  hiking,
  legoBrick,
  paddleboarding,
  polishedStones,
  printer3d,
  rubiksCube,
  skiing,
  tent,
  travel,
} from './hobbyIcons'
import type { Certification, Hobby, Job, Language, Link, Profile, Project, School } from './types'

export const profile: Profile = {
  name: 'Chan Park',
  role: 'Full-Stack Developer',
  location: 'La Crescenta, California',
  intro:
    'Full-stack developer building web applications with React, TypeScript, C# and SQL, with a background in graphic design and IT.',
}

// LinkedIn doubles as the contact route, so no email address is published on the site.
export const linkedin = 'https://www.linkedin.com/in/parkcw'

// Profile links, shown as icons in the header. `label` is the accessible name and tooltip.
export const links: Link[] = [
  { label: 'GitHub', href: 'https://github.com/mfortyfive', icon: siGithub },
  { label: 'LinkedIn', href: linkedin, devicon: deviconLinkedin },
]

export const about = [
  'I build and maintain full-stack web applications, working across React and TypeScript frontends and C#, EF Core and SQL backends, with CI/CD pipelines carrying changes to production. I enjoy modernizing codebases: migrating to newer frameworks, converting legacy class components to typed functional ones, and leaving code easier to maintain than I found it.',
  'I came to software by way of graphic design and IT, spending years designing print and brand materials and running the network, devices and systems for a K–8 school. I hold a B.S. in Chemistry and an M.S. in Software Engineering, am an AWS Certified Solutions Architect, and speak English and Korean.',
]

// Skills section: programming languages as logo tiles (see Language in types.ts).
export const languages: Language[] = [
  { name: 'TypeScript', icon: siTypescript },
  { name: 'JavaScript', icon: siJavascript },
  { name: 'C#', devicon: deviconCsharp },
  { name: 'Python', icon: siPython },
  { name: 'SQL', mark: 'SQL' },
  { name: 'HTML', icon: siHtml5 },
  { name: 'CSS', icon: siCss },
]

// Everything else in the Skills section, listed as plain text in this order.
export const otherSkills = [
  'React',
  '.NET',
  'Node.js',
  'EF Core',
  'SQL Server',
  'Azure',
  'AWS',
  'Docker',
  'Git',
  'MUI',
  'TanStack',
  'React Router',
  'React Hook Form',
  'JSON',
  'Vite',
  'npm',
  'Nx',
  'Postman',
  'VS Code',
  'Visual Studio',
  'PyCharm',
  'Claude',
  'Slack',
  'Teams',
  'Trello',
  'Zoom',
  'Photoshop',
  'Illustrator',
  'InDesign',
  'Premiere Pro',
  'Lightroom',
]

export const experience: Job[] = [
  {
    company: 'The Learning Castle, Inc.',
    role: 'Curriculum Developer',
    period: '2025 — Present',
    skills: ['Claude', 'Trello', 'Illustrator', 'Photoshop', 'InDesign'],
  },
  {
    company: 'eLogic Genesis (powered by CAMP)',
    role: 'Full Stack Developer',
    period: '2022 — 2025',
    skills: ['React', 'TypeScript', 'JavaScript', 'C#', 'EF Core', 'CQRS', 'SQL', 'MUI', 'TanStack', 'React Hook Form', 'Docker', 'Azure', 'CI/CD'],
  },
  {
    company: 'World Print',
    role: 'Software Engineer',
    period: '2021',
    skills: ['.NET', 'C#', 'SQL Server', 'React', 'React-PDF', 'SendGrid', 'BCrypt', 'Git', 'Agile'],
  },
  {
    company: 'The Learning Castle, Inc.',
    role: 'Assistant IT Director & Graphic Designer',
    period: '2013 — 2021',
    skills: ['Network Administration', 'Blackbaud K-12', 'Photoshop', 'Illustrator', 'InDesign', 'Premiere Pro', 'Brand Identity', 'Procurement'],
  },
  {
    company: 'The Learning Castle, Inc.',
    role: 'IT Administrator & Computer Teacher',
    period: '2012 — 2013',
    skills: ['IT Support', 'Drupal', 'WordPress', 'Photoshop', 'Illustrator', 'InDesign', 'Teaching'],
  },
  {
    company: 'Modest Co., Ltd. (Tokyo)',
    role: 'Web Developer',
    period: '2012 — 2013',
    skills: ['Flash', 'ActionScript 3', 'HTML', 'Photoshop', 'Illustrator'],
  },
  {
    company: 'Rose Photo',
    role: 'Graphic Designer',
    period: '2010 — 2012',
    skills: ['Photoshop', 'Illustrator', 'Photo Restoration', 'Print Production'],
  },
]

export const education: School[] = [
  {
    school: 'Western Governors University',
    degree: 'M.S. Computer Software Engineering',
    period: '2026 — 2027',
  },
  {
    school: 'University of Minnesota–Twin Cities',
    degree: 'B.S. Chemistry',
    period: '2003 — 2008',
  },
]

export const certifications: Certification[] = [
  { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', year: '2026' },
  { name: 'Full Stack Web Development', issuer: 'Sabio Enterprises, Inc.', year: '2021' },
  { name: 'CCENT', issuer: 'Cisco', year: '2012' },
]

export const extracurricular: Hobby[] = [
  { name: 'Photography', icon: camera },
  { name: 'Chess', icon: chessKnight },
  { name: "Rubik's Cube", icon: rubiksCube },
  { name: 'Skiing', icon: skiing },
  { name: 'Hiking', icon: hiking },
  { name: 'Travel', icon: travel },
  { name: 'Paddleboarding', icon: paddleboarding },
  { name: 'Antiques', icon: antiqueVase },
  { name: 'Tumbling', icon: polishedStones },
  { name: 'Legos', icon: legoBrick },
  { name: '3D Printing', icon: printer3d },
  { name: 'Camping', icon: tent },
  { name: 'Gym', icon: barbell },
  { name: 'Cooking', icon: cookingPot },
]

export const projects: Project[] = [
  {
    name: 'cwpark.dev',
    description:
      'This site: A React SPA styled like a vintage CRT terminal, with selectable phosphor color themes, a status bar with keyboard navigation, and a power-on flicker. Hosted on AWS S3 behind CloudFront.',
    tech: ['React', 'TypeScript', 'Vite', 'CSS', 'AWS S3', 'CloudFront', 'PowerShell'],
    href: 'https://github.com/mfortyfive/cwparkdev',
    thumbnail: cwparkDevThumb,
  },
]
