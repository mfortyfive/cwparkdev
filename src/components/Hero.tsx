import type { Link, Profile } from '../types'
import { useEffect, useRef, useState } from 'react'
import { Logo } from './Logo'
import { SiteMark } from './SiteMark'

type HeroProps = Readonly<{
  profile: Profile
  links: Link[]
}>

function isExternal(href: string) {
  return href.startsWith('http')
}

// True once the name has scrolled up under the compact bar.
function useNameScrolledPast() {
  const nameRef = useRef<HTMLHeadingElement>(null)
  const [scrolledPast, setScrolledPast] = useState(false)

  useEffect(() => {
    const name = nameRef.current
    if (!name) return
    const observer = new IntersectionObserver(
      // Past once the name's bottom edge has gone above the observed area's top (64px down).
      // Checking the bottom, not the top, matters on phones, where the name is shorter than
      // that 64px band: its top is still on screen at the moment it stops intersecting.
      ([entry]) =>
        setScrolledPast(
          !entry.isIntersecting && entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 64) + 1,
        ),
      { rootMargin: '-64px 0px 0px 0px' },
    )
    observer.observe(name)
    return () => observer.disconnect()
  }, [])

  return { nameRef, scrolledPast }
}

function scrollToTop() {
  window.scrollTo({ top: 0 })
}

export function Hero({ profile, links }: HeroProps) {
  const { nameRef, scrolledPast } = useNameScrolledPast()

  return (
    <>
      {/* Compact header: slides in at the top of the window once the name scrolls away. */}
      <div className="mini-bar" data-visible={scrolledPast}>
        <button type="button" className="mini-bar-inner" onClick={scrollToTop} aria-label="Back to top">
          <span className="mini-name" aria-hidden="true">
            <SiteMark className="site-mark-inline" />
            {profile.name}
            <span className="cursor" />
          </span>
        </button>
      </div>
      <header className="hero">
        <div className="hero-text">
          <p className="eyebrow">
            {profile.role} {'//'} {profile.location}
          </p>
          <h1 ref={nameRef}>
          <SiteMark className="site-mark-inline" />
            {profile.name}
            <span className="cursor" aria-hidden="true" />
          </h1>
          <p className="intro">{profile.intro}</p>
          <nav className="links" aria-label="Profiles">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                title={link.label}
                {...(isExternal(link.href) && { target: '_blank', rel: 'noreferrer' })}
              >
                <Logo className="link-icon" icon={link.icon} devicon={link.devicon} />
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  )
}
