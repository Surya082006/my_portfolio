import { Braces, Coffee, Cpu, ExternalLink, Plus, Server } from 'lucide-react'
import { coding } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import '../styles/coding.css'

const icons = { braces: Braces, coffee: Coffee, server: Server, cpu: Cpu }

export default function CodingJourney() {
  return (
    <section id="coding" className="section section--alt" aria-labelledby="coding-title">
      <div className="container">
        <SectionHeading
          eyebrow="Coding Journey"
          title="Practice and learning"
          subtitle={coding.intro}
          id="coding-title"
        />

        <div className="coding__focus">
          {coding.focusAreas.map((f, i) => {
            const Icon = icons[f.icon] || Braces
            return (
              <Reveal key={f.title} delay={i * 70} className="card focus-card">
                <span className="icon-box">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            )
          })}
        </div>

        <div className="coding__lower">
          <Reveal className="card">
            <h3 className="coding__h">Learning milestones</h3>
            <ol className="timeline">
              {coding.milestones.map((m) => (
                <li key={m.title} className={`timeline__item timeline__item--${m.status.toLowerCase()}`}>
                  <span className="timeline__dot" aria-hidden="true" />
                  <span className="timeline__title">{m.title}</span>
                  <span className="badge">{m.status}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={100} className="card">
            <h3 className="coding__h">Coding profiles</h3>
            <ul className="profiles">
              {coding.profiles.map((p) => (
                <li key={p.name}>
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="profile">
                      <span>
                        <strong>{p.name}</strong>
                        {p.handle && <small>{p.handle}</small>}
                      </span>
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                  ) : (
                    <div className="profile profile--empty">
                      <span>
                        <strong>{p.name}</strong>
                        <small>Profile coming soon</small>
                      </span>
                      <Plus size={16} aria-hidden="true" />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
