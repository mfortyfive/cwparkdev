import type { Language } from '../content'
import { Section } from './Section'
import { Tags } from './Tags'

// A language's logo: a Simple Icons or Devicon path, or a short text mark as a fallback.
function LanguageLogo({ language }: Readonly<{ language: Language }>) {
  if (language.icon) {
    return (
      <svg className="skill-logo" viewBox="0 0 24 24" aria-hidden="true">
        <path d={language.icon.path} />
      </svg>
    )
  }
  if (language.devicon) {
    return (
      <svg className="skill-logo" viewBox={language.devicon.viewBox} aria-hidden="true">
        {language.devicon.paths.map((path) => (
          <path key={path} d={path} />
        ))}
      </svg>
    )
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
