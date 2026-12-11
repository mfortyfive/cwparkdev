import { useEffect, useRef } from 'react'
import { themes } from '../theme'
import type { ThemeId } from '../types'

type ThemeDialogProps = Readonly<{
  open: boolean
  current: ThemeId
  onChoose: (theme: ThemeId) => void
  onClose: () => void
}>

// A DOS-style dialog listing the color themes. Uses the native <dialog> element, which
// provides the overlay, keeps focus inside while open and closes on Esc.
export function ThemeDialog({ open, current, onChoose, onClose }: ThemeDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      // Start keyboard focus on the current theme rather than the first button.
      dialog.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus()
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="theme-dialog"
      aria-labelledby="theme-dialog-title"
      onClose={onClose}
      // A click on the backdrop lands on the <dialog> itself; clicks inside land on its content.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="theme-dialog-body">
        <h2 id="theme-dialog-title" className="theme-dialog-title">
          Theme
        </h2>
        <ul className="theme-options">
          {themes.map((theme) => (
            <li key={theme.id}>
              <button
                type="button"
                className="theme-option"
                aria-pressed={theme.id === current}
                onClick={() => {
                  onChoose(theme.id)
                  onClose()
                }}
              >
                <span className="theme-radio" aria-hidden="true">
                  {theme.id === current ? '(•)' : '( )'}
                </span>
                <span className="theme-swatch" data-theme={theme.id} aria-hidden="true">
                  Aa
                </span>
                {theme.label}
              </button>
            </li>
          ))}
        </ul>
        <p className="theme-dialog-hint">Esc to close</p>
      </div>
    </dialog>
  )
}
