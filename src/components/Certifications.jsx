import { Award, ExternalLink } from 'lucide-react'
import { certifications } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import '../styles/certifications.css'

export default function Certifications() {
  const visible = certifications.filter((c) => c.confirmed)

  return (
    <section id="certifications" className="section" aria-labelledby="certs-title">
      <div className="container">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials"
          id="certs-title"
        />
        <div className="certs__grid">
          {visible.map((c, i) => (
            <Reveal key={c.id} delay={i * 90} as="article" className="card cert">
              <span className="icon-box icon-box--lg">
                <Award size={26} aria-hidden="true" />
              </span>
              <div>
                <h3>{c.name}</h3>
                <p className="cert__issuer">{c.issuer}</p>
                {c.note && <p className="cert__note">{c.note}</p>}
                {c.credentialId && <p className="cert__id">Credential ID: {c.credentialId}</p>}
                {c.url && (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline btn--sm cert__link"
                  >
                    View credential <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
