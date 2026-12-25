import { ArrowUpRight } from 'lucide-react'
import { Count, DoubleRule, Rise, Title } from './Motion'
import { education, experience, highlights, person, story, years } from '../data'

export default function About() {
  return (
    <section id="about" className="band gold">
      <div className="wrap">
        <div className="about-top">
          <div>
            <Title>About Me</Title>
            <Rise as="p" delay={0.1} className="place">{person.location}</Rise>
          </div>
          <div className="story">
            {story.map((p, i) => <Rise as="p" key={i} delay={i * 0.1}>{p}</Rise>)}
          </div>
        </div>

        <div className="years">
          <Rise>
            <p className="years-num"><Count to={years.value} suffix={years.suffix} /></p>
            <p className="years-label">{years.label}</p>
            <DoubleRule delay={0.4} />
          </Rise>
          <ul>
            {experience.map((job, i) => (
              <Rise as="li" key={job.company} delay={0.15 + i * 0.12}>
                <a href="#experience" className="firm">
                  <span className="firm-when">{job.duration}</span>
                  <b>{job.company}</b>
                  <span>{job.role}</span>
                  <span className="firm-end">{job.location} <ArrowUpRight /></span>
                </a>
              </Rise>
            ))}
          </ul>
        </div>

        <div className="highlights">
          {highlights.map((h, i) => (
            <Rise key={h.title} delay={i * 0.08}>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </Rise>
          ))}
        </div>

        <Rise className="education">
          <div>
            <p>Education</p>
            <h3>{education.school}</h3>
          </div>
          <p>{education.course}</p>
        </Rise>
      </div>
    </section>
  )
}
