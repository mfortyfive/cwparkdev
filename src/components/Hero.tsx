import type { Link, Profile } from '../types'
import type { CSSProperties } from 'react'
import portrait from '../assets/portrait.png'
import portraitLight from '../assets/portrait-light.png'
import { Logo } from './Logo'

type HeroProps = Readonly<{
  profile: Profile
  links: Link[]
}>

function isExternal(href: string) {
  return href.startsWith('http')
}

const portraitMasks = {
  '--portrait': `url(${portrait})`,
  '--portrait-light': `url(${portraitLight})`,
} as CSSProperties

export function Hero({ profile, links }: HeroProps) {
  return (
    <header className="hero">
      {/* The dithered portrait is used as a mask, so it takes the current theme's color.
          The light theme draws dark dots on white, so it uses an inverted copy. */}
      <div className="portrait">
        <div
          className="portrait-image"
          role="img"
          aria-label={`Portrait of ${profile.name}`}
          style={portraitMasks}
        />
      </div>
      <div className="hero-text">
        <p className="eyebrow">
          {profile.role} {'//'} {profile.location}
        </p>
        <h1>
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
  )
}
