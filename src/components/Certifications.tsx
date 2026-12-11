import type { Certification } from '../content'
import { Section } from './Section'

type CertificationsProps = Readonly<{
  certifications: Certification[]
}>

export function Certifications({ certifications }: CertificationsProps) {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="list">
        {certifications.map((cert) => (
          <li key={cert.name} className="item">
            <div className="item-head">
              <h3>
                {cert.name}
                {cert.issuer && (
                  <>
                    {' '}
                    <span className="muted">
                      <span className="sep" aria-hidden="true">
                        {'// '}
                      </span>
                      {cert.issuer}
                    </span>
                  </>
                )}
              </h3>
              {cert.year && <span className="period">{cert.year}</span>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
