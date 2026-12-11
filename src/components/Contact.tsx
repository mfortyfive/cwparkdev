import { Section } from './Section'

type ContactProps = Readonly<{
  linkedin: string
}>

export function Contact({ linkedin }: ContactProps) {
  return (
    <Section id="contact" title="Contact">
      <p>
        The best way to reach me is through{' '}
        <a href={linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        .
      </p>
    </Section>
  )
}
