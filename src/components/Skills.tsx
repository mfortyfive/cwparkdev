import type { Language } from '../content'
import { Logo } from './Logo'
import { Section } from './Section'
import { Tags } from './Tags'

// A language's logo: a Simple Icons or Devicon path, or a short text mark as a fallback.
function LanguageLogo({ language }: Readonly<{ language: Language }>) {
  if (language.icon || language.devicon) {
    return <Logo className="skill-logo" icon={language.icon} devicon={language.devicon} />
  }
  return (
    <span className="skill-mark" aria-hidden="true">
      <span className="skill-mark-text">{language.mark}</span>
    </span>
  )
}

type SkillsProps = Readonly<{
  languages: Language[]
  others: string[]
}>

export function Skills({ languages, others }: SkillsProps) {
  return (
    <Section id="skills" title="Skills">
      <ul className="skill-grid" aria-label="Programming languages">
        {languages.map((language) => (
          <li key={language.name} className="skill">
            <LanguageLogo language={language} />
            {language.name}
          </li>
        ))}
      </ul>
      <Tags label="Frameworks, tools and software" items={others} />
    </Section>
  )
}
