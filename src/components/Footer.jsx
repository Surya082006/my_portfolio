import { ArrowUp, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import '../styles/footer.css'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <div className="footer__right">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <Github size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
            <Linkedin size={18} />
          </a>
          <button type="button" className="footer__top" onClick={scrollTop} aria-label="Back to top">
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}
