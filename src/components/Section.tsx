import type { ReactNode } from 'react'

type SectionProps = Readonly<{
  id: string
  title: string
  children: ReactNode
}>

// A page section with an anchor id (used by the status bar) and a labelled heading.
export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
      {children}
    </section>
  )
}
