// All of the site's text lives here.

import {
  siCss,
  siGithub,
  siHtml5,
  siJavascript,
  siPython,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons'
import { deviconCsharp, deviconLinkedin, type Devicon } from './devicon'

export const profile = {
  name: 'Chan Park',
  role: 'Full-Stack Developer',
  location: 'La Crescenta, California',
  intro:
    'Full-stack developer building web applications with React, TypeScript, C# and SQL, with a background in graphic design and IT.',
}

// LinkedIn doubles as the contact route, so no email address is published on the site.
export const linkedin = 'https://www.linkedin.com/in/parkcw'

// Profile links, shown as icons in the header. `label` is the accessible name and tooltip.
export const links: { label: string; href: string; icon?: SimpleIcon; devicon?: Devicon }[] = [
  { label: 'GitHub', href: 'https://github.com/mfortyfive', icon: siGithub },
  { label: 'LinkedIn', href: linkedin, devicon: deviconLinkedin },
]

export const about = [
  'I build and maintain full-stack web applications, most recently at eLogic Genesis, where I worked across a React and TypeScript frontend and a C#, EF Core and SQL backend in a CI/CD environment. I enjoy modernizing codebases: migrating to newer frameworks, converting legacy class components to typed functional ones, and leaving code easier to maintain than I found it.',
  'I came to software by way of graphic design and IT, spending years designing print and brand materials and running the network, devices and systems for a K–8 school. I hold a B.S. in Chemistry and an M.S. in Software Engineering, am an AWS Certified Solutions Architect, and speak English and Korean.',
]

// Skills section: programming languages as logo tiles. Each shows one of:
// - `icon`: a logo from Simple Icons (simpleicons.org)
// - `devicon`: a logo from Devicon (devicon.dev), for brands Simple Icons removed (e.g. Microsoft)
// - `mark`: a short boxed abbreviation, when no logo exists
export type Language = { name: string; icon?: SimpleIcon; devicon?: Devicon; mark?: string }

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

export const experience = [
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

// `details` is optional: honors, focus area, thesis or notable coursework.
export const education: { school: string; degree: string; period: string; details?: string }[] = [
  {
    school: 'Western Governors University',
    degree: 'M.S. Computer Software Engineering',
    period: '2006 — 2007',
  },
  {
    school: 'University of Minnesota–Twin Cities',
    degree: 'B.S. Chemistry',
    period: '2003 — 2008',
  },
]

// `issuer` and `year` are optional; leave either out if you'd rather not show it.
export const certifications: { name: string; issuer?: string; year?: string }[] = [
  { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', year: '2026' },
  { name: 'Full Stack Web Development', issuer: 'Sabio Enterprises, Inc.', year: '2021' },
  { name: 'CCENT', issuer: 'Cisco', year: '2012' },
]

export const projects = [
  {
    name: 'Project One',
    description: 'What it does and why you built it, in a sentence or two.',
    tech: ['TypeScript', 'React'],
    href: 'https://github.com/your-username/project-one',
  },
  {
    name: 'Project Two',
    description: 'What it does and why you built it, in a sentence or two.',
    tech: ['Go', 'PostgreSQL'],
    href: 'https://github.com/your-username/project-two',
  },
]

export type Profile = typeof profile
export type Link = (typeof links)[number]
export type Job = (typeof experience)[number]
export type School = (typeof education)[number]
export type Certification = (typeof certifications)[number]
export type Project = (typeof projects)[number]
