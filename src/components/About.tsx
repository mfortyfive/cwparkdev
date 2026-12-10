import { Section } from './Section'

type AboutProps = Readonly<{
  paragraphs: string[]
}>

export function About({ paragraphs }: AboutProps) {
  return (
    <Section id="about" title="About">
      <div className="prose">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
