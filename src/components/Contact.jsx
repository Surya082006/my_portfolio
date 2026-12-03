import { useState } from 'react'
import { Github, Linkedin, Mail, Send } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import '../styles/contact.css'

const hasEmail = profile.email.includes('@')

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ type: 'idle', text: '' })

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()

    // Option 1: Formspree (or similar) endpoint
    if (profile.formEndpoint) {
      setStatus({ type: 'sending', text: 'Sending...' })
      try {
        const res = await fetch(profile.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error('Request failed')
        setForm({ name: '', email: '', message: '' })
        setStatus({ type: 'success', text: 'Thanks, your message has been sent.' })
      } catch {
        setStatus({ type: 'error', text: 'Something went wrong. Please try again or email me directly.' })
      }
      return
    }

    // Option 2: open the visitor's email app
    if (hasEmail) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
      const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus({ type: 'success', text: 'Opening your email app...' })
      return
    }

    setStatus({
      type: 'error',
      text: 'The form is not connected yet. Please reach out on LinkedIn.',
    })
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk"
          subtitle="I'm open to internships and entry-level software engineering roles. Send me a message and I'll get back to you."
          id="contact-title"
        />

        <div className="contact__grid">
          <Reveal className="contact__info">
            <ul className="contact__links">
              <li>
                {hasEmail ? (
                  <a href={`mailto:${profile.email}`} className="contact__link">
                    <Mail size={20} aria-hidden="true" />
                    <span>
                      <small>Email</small>
                      {profile.email}
                    </span>
                  </a>
                ) : (
                  <div className="contact__link contact__link--static">
                    <Mail size={20} aria-hidden="true" />
                    <span>
                      <small>Email</small>
                      {profile.email}
                    </span>
                  </div>
                )}
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="contact__link">
                  <Linkedin size={20} aria-hidden="true" />
                  <span>
                    <small>LinkedIn</small>
                    Surya Kasi Viswanadham
                  </span>
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="contact__link">
                  <Github size={20} aria-hidden="true" />
                  <span>
                    <small>GitHub</small>
                    Surya082006
                  </span>
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <form className="card contact__form" onSubmit={onSubmit}>
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  required
                  autoComplete="name"
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  required
                  autoComplete="email"
                />
              </label>
              <label>
                Message
                <textarea name="message" rows="5" value={form.message} onChange={onChange} required />
              </label>
              <button type="submit" className="btn btn--primary" disabled={status.type === 'sending'}>
                <Send size={16} aria-hidden="true" /> Send message
              </button>
              <p className={`contact__status contact__status--${status.type}`} role="status" aria-live="polite">
                {status.text}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
