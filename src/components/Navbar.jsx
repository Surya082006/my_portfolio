import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { profile, RESUME_URL } from '../data/portfolio.js'
import useActiveSection from '../hooks/useActiveSection.js'
import '../styles/navbar.css'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]
const sectionIds = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'certifications',
  'coding',
  'contact',
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="navbar__inner container" aria-label="Primary">
        <a href="#home" className="navbar__logo" onClick={close}>
          <span className="navbar__mark">{profile.initials}</span>
          <span className="navbar__name">{profile.shortName}</span>
        </a>

        <ul id="nav-menu" className={`navbar__links ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={close}
                className={active === l.id ? 'is-active' : ''}
                aria-current={active === l.id ? 'true' : undefined}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="navbar__resume-mobile">
            <a href={RESUME_URL} download className="btn btn--primary btn--sm">
              <Download size={16} aria-hidden="true" /> Resume
            </a>
          </li>
        </ul>

        <a href={RESUME_URL} download className="btn btn--outline btn--sm navbar__resume">
          <Download size={16} aria-hidden="true" /> Resume
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
    </header>
  )
}
