// Shared types for the site's data, themes and logos. Component prop types stay next to
// the component that uses them.
import type { SimpleIcon } from 'simple-icons'

// A logo from Devicon (devicon.dev), reduced to its viewBox and path data.
export type Devicon = { viewBox: string; paths: string[] }

export type Profile = {
  name: string
  role: string
  location: string
  intro: string
}

// A profile link, shown as an icon in the header. `label` is the accessible name and tooltip.
export type Link = { label: string; href: string; icon?: SimpleIcon; devicon?: Devicon }

// A Skills tile. Each shows one of:
// - `icon`: a logo from Simple Icons (simpleicons.org)
// - `devicon`: a logo from Devicon (devicon.dev), for brands Simple Icons removed (e.g. Microsoft)
// - `mark`: a short boxed abbreviation, when no logo exists
export type Language = { name: string; icon?: SimpleIcon; devicon?: Devicon; mark?: string }

export type Job = {
  company: string
  role: string
  period: string
  skills: string[]
}

// `details` is optional: honors, focus area, thesis or notable coursework.
export type School = { school: string; degree: string; period: string; details?: string }

// `issuer` and `year` are optional; leave either out if you'd rather not show it.
export type Certification = { name: string; issuer?: string; year?: string }

// An Extracurricular tile: a hobby or interest and its icon. `paths` are filled;
// `strokes` are drawn as round-capped lines.
export type HobbyIcon = { viewBox: string; paths: string[]; strokes?: string[]; strokeWidth?: number }
export type Hobby = { name: string; icon: HobbyIcon }

export type Project = {
  name: string
  description: string
  tech: string[]
  href: string
  // Optional screenshot, shown as a theme-tinted thumbnail. Use a grayscale
  // image: white becomes the theme color.
  thumbnail?: string
}

export type ThemeId = 'amber' | 'green' | 'ega' | 'gray' | 'light'

export type Theme = { id: ThemeId; label: string }

// The status bar's scroll readout and the section currently in view.
export type ScrollPosition = { line: number; total: number; percent: number; active: string | null }
