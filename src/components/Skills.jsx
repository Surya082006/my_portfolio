import { Cloud, Code2, Cpu, Database, LayoutTemplate, Server, Sparkles } from 'lucide-react'
import { skillGroups, interests } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import '../styles/skills.css'

const icons = {
  code: Code2,
  cpu: Cpu,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  cloud: Cloud,
}

export default function Skills() {
  return (
    <section id="skills" className="section section--alt" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title="Tools and technologies"
          subtitle="What I work with, grouped by area."
          id="skills-title"
        />
        <div className="skills__grid">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon] || Code2
            return (
              <Reveal key={group.title} delay={(i % 3) * 80} className="card skill-card">
                <div className="skill-card__head">
                  <span className="icon-box">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3>{group.title}</h3>
                </div>
                <ul className="chips">
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}

          <Reveal delay={160} className="card skill-card skill-card--interests">
            <div className="skill-card__head">
              <span className="icon-box icon-box--cyan">
                <Sparkles size={20} aria-hidden="true" />
              </span>
              <h3>{interests.title}</h3>
            </div>
            <ul className="chips">
              {interests.items.map((item) => (
                <li key={item} className="chip chip--cyan">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
