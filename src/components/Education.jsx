import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import { education } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import '../styles/education.css'

export default function Education() {
  const e = education
  return (
    <section id="education" className="section section--alt" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading eyebrow="Education" title="Academic background" id="education-title" />
        <Reveal className="card education">
          <span className="icon-box icon-box--lg">
            <GraduationCap size={26} aria-hidden="true" />
          </span>
          <div className="education__body">
            <h3>{e.degree}</h3>
            <p className="education__uni">{e.university}</p>
            <ul className="education__meta">
              <li>
                <Calendar size={15} aria-hidden="true" /> {e.currentYear} &middot; Graduating {e.graduation}
              </li>
              <li>
                <MapPin size={15} aria-hidden="true" /> {e.location}
              </li>
            </ul>
            <ul className="chips">
              {e.coursework.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          {e.showCgpa && (
            <div className="education__cgpa">
              <span className="education__cgpa-value">{e.cgpa}</span>
              <span className="education__cgpa-label">CGPA</span>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
