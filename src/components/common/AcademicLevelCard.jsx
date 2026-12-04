import { ArrowRight } from 'lucide-react'
import RevealOnView from './RevealOnView.jsx'
import './AcademicLevelCard.css'

function AcademicLevelCard({ level, index = 0 }) {
  const { accent, Icon, id, summary, title } = level

  return (
    <RevealOnView
      as="article"
      className="academic-level-card"
      delay={index * 0.06}
      hover
    >
      <span
        className="academic-level-icon"
        data-accent={accent}
        aria-hidden="true"
      >
        <Icon size={24} strokeWidth={1.8} />
      </span>
      <h3>{title}</h3>
      <p>{summary}</p>
      <a
        className="academic-level-link"
        href={`#${id}-details`}
        aria-label={`Learn more about ${title}`}
      >
        Learn More
        <ArrowRight size={17} aria-hidden="true" />
      </a>
    </RevealOnView>
  )
}

export default AcademicLevelCard
