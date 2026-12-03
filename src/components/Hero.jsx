import { useEffect, useState } from 'react'
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile, RESUME_URL } from '../data/portfolio.js'
import '../styles/hero.css'

function RotatingRole({ roles }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce || roles.length < 2) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2800)
    return () => clearInterval(timer)
  }, [roles])

  return (
    <span className="rotator" aria-live="off">
      <span key={index} className="rotator__item">
        {roles[index]}
      </span>
    </span>
  )
}

function TerminalCard() {
  return (
    <div className="terminal" aria-hidden="true">
      <div className="terminal__bar">
        <span className="dot dot--r" />
        <span className="dot dot--y" />
        <span className="dot dot--g" />
        <span className="terminal__file">Developer.java</span>
      </div>
      <pre className="terminal__code">
        <code>
          <span className="c-kw">public class</span> <span className="c-cls">Developer</span> {'{'}
          {'\n'}
          {'  '}
          <span className="c-kw">String</span> name = <span className="c-str">"Surya"</span>;{'\n'}
          {'  '}
          <span className="c-kw">String</span> degree = <span className="c-str">"B.Tech CSE"</span>;
          {'\n'}
          {'  '}
          <span className="c-kw">String</span>[] stack = {'{'}
          {'\n'}
          {'    '}
          <span className="c-str">"Java"</span>, <span className="c-str">"Spring Boot"</span>,{'\n'}
          {'    '}
          <span className="c-str">"React"</span>, <span className="c-str">"PostgreSQL"</span>
          {'\n'}
          {'  '}
          {'}'};{'\n\n'}
          {'  '}
          <span className="c-kw">void</span> <span className="c-fn">build</span>() {'{'}
          {'\n'}
          {'    '}
          <span className="c-cm">// clean code, clear boundaries</span>
          {'\n'}
          {'  '}
          {'}'}
          {'\n'}
          {'}'}
          <span className="cursor" />
        </code>
      </pre>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid container">
        <div className="hero__content">
          <p className="hero__hello">
            <span className="hero__status" aria-hidden="true" />
            Open to internships and SDE roles
          </p>
          <h1 className="hero__name">
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="hero__role">
            <RotatingRole roles={profile.rotatingRoles} />
          </p>
          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View Projects <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={RESUME_URL} download className="btn btn--outline">
              <Download size={18} aria-hidden="true" /> Download Resume
            </a>
            <a href="#contact" className="btn btn--ghost">
              <Mail size={18} aria-hidden="true" /> Contact Me
            </a>
          </div>

          <div className="hero__socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <Github size={20} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="avatar">
            {profile.photo ? (
              <img
                src={`${import.meta.env.BASE_URL}${profile.photo}`}
                alt={`Portrait of ${profile.name}`}
                width="120"
                height="120"
              />
            ) : (
              <span aria-hidden="true">{profile.initials}</span>
            )}
          </div>
          <TerminalCard />
        </div>
      </div>
    </section>
  )
}
