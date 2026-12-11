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

export function useAfterglow() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = document.documentElement
    let lastY = window.scrollY
    let offset = 0
    let frame = 0

    const clear = () => {
      root.style.removeProperty('--ghost')
      offset = 0
      frame = 0
    }

    const tick = () => {
      const y = window.scrollY
      const speed = y - lastY // px per frame; positive when scrolling down
      lastY = y

      // Ease toward a trail proportional to speed, so it builds and fades smoothly.
      const target = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, speed * 0.6))
      offset += (target - offset) * 0.3

      if (Math.abs(offset) < 0.5 && speed === 0) {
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
      if (!frame) frame = requestAnimationFrame(tick)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
      root.style.removeProperty('--ghost')
    }
  }, [])
}
