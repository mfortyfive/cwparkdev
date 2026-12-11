import { useEffect } from 'react'

// Phosphor afterglow: when the page scrolls quickly, text leaves a faint trail where it
// just was, the way a CRT's phosphor keeps glowing for a moment. The trail is a text
// shadow (the --ghost variable, appended to the glow in index.css) offset in the direction
// the text came from, scaled by scroll speed. It fades out once scrolling stops, and the
// variable is cleared, so nothing is redrawn while the page is still.
//
// Skipped for the light theme (paper doesn't glow) and for visitors who prefer reduced motion.

const MAX_OFFSET = 14 // px
const MAX_ALPHA = 0.45
// How quickly the trail catches up with the scroll speed, and how slowly it fades once the
// scroll slows or stops. Time constants in ms: larger means slower. FADE_MS = 400 keeps a
// visible trail for about 1.5 s after scrolling stops.
const RISE_MS = 50
const FADE_MS = 400

export function useAfterglow() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = document.documentElement
    let lastY = window.scrollY
    let offset = 0
    let frame = 0
    let lastTime = 0

    const clear = () => {
      root.style.removeProperty('--ghost')
      offset = 0
      frame = 0
      lastTime = 0
    }

    const tick = (now: number) => {
      const dt = lastTime ? Math.min(now - lastTime, 100) : 16.7
      lastTime = now
      const y = window.scrollY
      const speed = ((y - lastY) / dt) * 16.7 // px per 60 Hz frame; positive when scrolling down
      lastY = y

      // Ease toward a trail proportional to speed: quickly while it grows, slowly while it
      // shrinks, so the glow lingers after the text has moved on.
      const target = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, speed * 0.6))
      const growing = Math.abs(target) > Math.abs(offset) && Math.sign(target) === Math.sign(offset || target)
      offset += (target - offset) * (1 - Math.exp(-dt / (growing ? RISE_MS : FADE_MS)))

      if (Math.abs(offset) < 0.3 && speed === 0) {
        clear()
        return
      }

      const alpha = (MAX_ALPHA * Math.min(1, Math.abs(offset) / MAX_OFFSET)).toFixed(2)
      const near = (offset / 2).toFixed(1)
      const far = offset.toFixed(1)
      root.style.setProperty(
        '--ghost',
        `0 ${near}px 2px rgb(var(--glow-rgb) / ${alpha}), 0 ${far}px 4px rgb(var(--glow-rgb) / ${(Number(alpha) / 2).toFixed(2)})`,
      )
      frame = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      if (root.dataset.theme === 'light') return
      if (!frame) {
        lastY = window.scrollY
        frame = requestAnimationFrame(tick)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
      root.style.removeProperty('--ghost')
    }
  }, [])
}
