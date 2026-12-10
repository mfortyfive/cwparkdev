import { Section } from './Section'

type ContactProps = Readonly<{
  email: string
}>

export function Contact({ email }: ContactProps) {
  return (
    <Section id="contact" title="Contact">
      <p>
        The best way to reach me is by email at <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </Section>
  )
}
