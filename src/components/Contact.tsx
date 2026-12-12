import type { Link } from '../types'
import { Logo } from './Logo'
import { Section } from './Section'

type ContactProps = Readonly<{
  linkedin: string
  links: Link[]
}>

// Shown without the scheme and trailing slash: https://github.com/x -> github.com/x
const displayUrl = (href: string) => href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export function Contact({ linkedin, links }: ContactProps) {
  return (
    <Section id="contact" title="Contact">
      <p>
        The best way to reach me is through{' '}
        <a href={linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        .
      </p>
      <ul className="profile-list" aria-label="Profiles">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noreferrer">
              <Logo className="link-icon" icon={link.icon} devicon={link.devicon} />
              <span className="profile-name">{link.label}</span>
              <span className="profile-url">{displayUrl(link.href)}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
