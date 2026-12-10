// All of the site's text lives here. Replace the placeholders with your own details.

export const profile = {
  name: 'Your Name',
  role: 'Software Engineer',
  location: 'City, Country',
  intro:
    'I build reliable, well-crafted software. Replace this line with a one- or two-sentence summary of what you do and what you care about.',
  email: 'you@example.com',
}

export const links = [
  { label: 'GitHub', href: 'https://github.com/mfortyfive' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/parkcw' },
]

export const about = [
  'A short paragraph about your background: what you work on, the kinds of problems you enjoy, and the technologies you reach for.',
  'A second paragraph for anything else worth knowing: what you are learning now, what you do outside of work, or what kind of role you are looking for.',
]

export const experience = [
  {
    company: 'Company Name',
    role: 'Senior Software Engineer',
    period: '2023 — Present',
    summary: 'One or two lines on what you built or owned and the impact it had.',
  },
  {
    company: 'Previous Company',
    role: 'Software Engineer',
    period: '2020 — 2023',
    summary: 'One or two lines on what you built or owned and the impact it had.',
  },
]

// `details` is optional: honors, focus area, thesis or notable coursework.
export const education: { school: string; degree: string; period: string; details?: string }[] = [
  {
    school: 'University Name',
    degree: 'B.S. Computer Science',
    period: '2016 — 2020',
    details: 'Optional line for honors, focus area or notable coursework.',
  },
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
export type Project = (typeof projects)[number]
