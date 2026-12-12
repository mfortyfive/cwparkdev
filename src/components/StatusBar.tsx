import { useCallback, useEffect, useState } from 'react'
import { useTheme } from '../theme'
import type { ScrollPosition } from '../types'
import { ThemeDialog } from './ThemeDialog'

const sections = [
  { key: '1', id: 'about', label: 'About' },
  { key: '2', id: 'skills', label: 'Skills' },
  { key: '3', id: 'experience', label: 'Experience' },
  { key: '4', id: 'projects', label: 'Projects' },
  { key: '5', id: 'education', label: 'Education' },
  { key: '6', id: 'certifications', label: 'Certifications' },
  { key: '7', id: 'contact', label: 'Contact' },
  { key: '8', id: 'extracurricular', label: 'Extracurricular' },
]

const year = new Date().getFullYear()

// A section counts as current once its top passes this point in the window.
const ACTIVE_LINE = 0.35

function readPosition(): ScrollPosition {
  const root = document.documentElement
  const lineHeight = Number.parseFloat(getComputedStyle(root).lineHeight) || 27
  const scrollable = root.scrollHeight - window.innerHeight
  const atBottom = window.scrollY >= scrollable - 2

  // The last section whose top has scrolled past the active line. At the very bottom
  // the last section wins, since a short final section may never reach that line.
  let active: string | null = null
  for (const section of sections) {
    const top = document.getElementById(section.id)?.getBoundingClientRect().top
    if (top !== undefined && top <= window.innerHeight * ACTIVE_LINE) active = section.id
  }
  if (atBottom && scrollable > 0) active = sections[sections.length - 1].id

  return {
    active,
    line: Math.floor(window.scrollY / lineHeight) + 1,
    total: Math.max(1, Math.ceil(root.scrollHeight / lineHeight)),
    percent: scrollable > 0 ? Math.round((window.scrollY / scrollable) * 100) : 100,
  }
}

function useScrollPosition() {
  const [position, setPosition] = useState<ScrollPosition>({ line: 1, total: 1, percent: 0, active: null })

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setPosition(readPosition()))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return position
}

// Pressing 1–7 jumps to a section, like a function-key menu; T opens the theme dialog.
// All of these are ignored while a dialog is open.
function useShortcuts(onTheme: () => void) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
      if (document.querySelector('dialog[open]')) return
      if (event.key === 't' || event.key === 'T') {
        onTheme()
        return
      }
      const section = sections.find((s) => s.key === event.key)
      if (!section) return
      // Smoothness comes from scroll-behavior in CSS, which respects reduced-motion.
      document.getElementById(section.id)?.scrollIntoView()
      history.replaceState(null, '', `#${section.id}`)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onTheme])
}

export function StatusBar({ owner }: Readonly<{ owner: string }>) {
  const { line, total, percent, active } = useScrollPosition()
  const { theme, label: themeLabel, chooseTheme } = useTheme()
  const [themeOpen, setThemeOpen] = useState(false)
  const openTheme = useCallback(() => setThemeOpen(true), [])
  const closeTheme = useCallback(() => setThemeOpen(false), [])
  useShortcuts(openTheme)

  return (
    <>
      <footer className="status-bar">
        <nav className="status-nav" aria-label="Sections">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-keyshortcuts={section.key}
              aria-current={section.id === active ? 'location' : undefined}
            >
              <kbd>{section.key}</kbd> {section.label}
            </a>
          ))}
        </nav>
        <div className="status-info">
          <button
            type="button"
            className="status-theme"
            onClick={openTheme}
            aria-keyshortcuts="t"
            aria-haspopup="dialog"
            aria-label={`Theme: ${themeLabel}. Choose a color theme`}
          >
            <kbd className="status-key">T</kbd> Theme
          </button>
          <span className="status-divider status-position" aria-hidden="true">
            │
          </span>
          <span className="status-position" aria-hidden="true">
            Ln {line}/{total} {String(percent).padStart(3, ' ')}%
          </span>
          <span className="status-divider" aria-hidden="true">
            │
          </span>
          <span>
            © {year} {owner}
          </span>
        </div>
      </footer>
      <ThemeDialog open={themeOpen} current={theme} onChoose={chooseTheme} onClose={closeTheme} />
    </>
  )
}
