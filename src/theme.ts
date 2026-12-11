import { useCallback, useState } from 'react'
import type { Theme, ThemeId } from './types'

// Color themes, in the order the theme dialog lists them. The colors themselves are
// in index.css under :root[data-theme='…']. index.html applies the saved theme before the
// page first paints; keep its list of ids in step with this one.
export const themes: readonly Theme[] = [
  { id: 'amber', label: 'Amber' },
  { id: 'green', label: 'Green' },
  { id: 'gray', label: 'Gray' },
  { id: 'light', label: 'Light' },
]

const STORAGE_KEY = 'theme'

function isThemeId(value: string | null | undefined): value is ThemeId {
  return themes.some((theme) => theme.id === value)
}

function readTheme(): ThemeId {
  const current = document.documentElement.dataset.theme
  return isThemeId(current) ? current : 'amber'
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeId>(readTheme)

  const chooseTheme = useCallback((next: ThemeId) => {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage can be unavailable (private mode, blocked cookies); the theme still applies.
    }
    setTheme(next)
  }, [])

  const label = themes.find((t) => t.id === theme)?.label ?? 'Amber'
  return { theme, label, chooseTheme }
}
