import { ExternalLink, Github, Network } from 'lucide-react'
import { projects } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import '../styles/projects.css'

function ProjectCard({ project, index }) {
  const { title, subtitle, status, description, contribution, features, services, tech, github, demo, featured } =
    project

  return (
    <Reveal
      as="article"
      delay={index * 80}
      className={`card project ${featured ? 'project--featured' : ''}`}
    >
      <header className="project__head">
        <div>
          <h3>{title}</h3>
          <p className="project__subtitle">{subtitle}</p>
        </div>
        <span className="badge">{status}</span>
      </header>

      <p className="project__desc">{description}</p>

      {contribution && <p className="project__contribution">{contribution}</p>}

      <div className="project__cols">
        <div>
          <h4>Features</h4>
          <ul className="project__list">
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        {services && (
          <div>
            <h4>
              <Network size={14} aria-hidden="true" /> Services
            </h4>
            <ul className="chips chips--small">
              {services.map((s) => (
                <li key={s} className="chip chip--outline">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <ul className="chips chips--tech" aria-label="Technologies used">
        {tech.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>

      {(github || demo) && (
        <footer className="project__links">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline btn--sm"
              aria-label={`${title} on GitHub`}
            >
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm"
              aria-label={`${title} live demo`}
            >
              <ExternalLink size={16} aria-hidden="true" /> Live Demo
            </a>
          )}
        </footer>
      )}
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          subtitle="Selected work, from backend systems to learning projects."
          id="projects-title"
        />
        <div className="projects__grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
