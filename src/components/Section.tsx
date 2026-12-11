import type { ReactNode } from 'react'

type SectionProps = Readonly<{
  id: string
  title: string
  children: ReactNode
}>

// A page section in a DOS-style double-line frame, with its title set into the top border
// like ══[ ABOUT ]══. It has an anchor id (used by the status bar) and a labelled heading.
export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} className="frame" aria-labelledby={headingId}>
      <h2 id={headingId} className="frame-title">
        <span>{title}</span>
      </h2>
      {children}
    </section>
  )
}
