import type { Link, Profile } from '../content'
import { Logo } from './Logo'

type HeroProps = Readonly<{
  profile: Profile
  links: Link[]
}>

function isExternal(href: string) {
  return href.startsWith('http')
}

export function Hero({ profile, links }: HeroProps) {
  return (
    <header className="hero">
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
    </header>
  )
}
