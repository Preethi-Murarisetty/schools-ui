import {
  BookOpenText,
  Blocks,
  FlaskConical,
  GraduationCap,
} from 'lucide-react'
import AcademicLevelCard from '../common/AcademicLevelCard.jsx'
import RevealOnView from '../common/RevealOnView.jsx'
import './AcademicsSection.css'

const academicLevels = [
  {
    id: 'pre-primary',
    title: 'Pre-Primary',
    summary:
      'A playful beginning that builds early language, creativity and foundational skills.',
    accent: 'yellow',
    Icon: Blocks,
    focusAreas: [
      'Play-based learning',
      'Early language development',
      'Creative activities',
      'Foundational skills',
    ],
  },
  {
    id: 'primary-school',
    title: 'Primary School',
    summary:
      'Strong core learning with growing confidence in reading, writing and mathematics.',
    accent: 'green',
    Icon: BookOpenText,
    focusAreas: [
      'Strong foundation in core subjects',
      'Reading and writing skills',
      'Mathematics and environmental studies',
      'Interactive classroom learning',
    ],
  },
  {
    id: 'middle-school',
    title: 'Middle School',
    summary:
      'Students connect subject knowledge with critical thinking and collaborative work.',
    accent: 'navy',
    Icon: FlaskConical,
    focusAreas: [
      'Subject-based learning',
      'Critical thinking',
      'Science and technology',
      'Collaborative projects',
    ],
  },
  {
    id: 'high-school',
    title: 'High School',
    summary:
      'Advanced subject learning, board exam preparation and guidance for future choices.',
    accent: 'green',
    Icon: GraduationCap,
    focusAreas: [
      'Advanced subject learning',
      'Board examination preparation',
      'Career awareness',
      'Academic guidance',
    ],
  },
]

function AcademicsSection() {
  return (
    <section
      className="academics-section"
      id="academics"
      aria-labelledby="academics-heading"
    >
      <div className="container">
        <RevealOnView as="header" className="academics-intro" amount={0.25}>
          <p className="academics-eyebrow">Academics</p>
          <h2 id="academics-heading">Learning Today, Leading Tomorrow</h2>
          <p>
            Our academic approach focuses on strong fundamentals, practical
            learning and the overall development of every student.
          </p>
        </RevealOnView>

        <div className="academic-level-grid">
          {academicLevels.map((level, index) => (
            <AcademicLevelCard key={level.id} level={level} index={index} />
          ))}
        </div>

        <div className="academic-details">
          {academicLevels.map((level, index) => (
            <RevealOnView
              as="article"
              className="academic-detail"
              id={`${level.id}-details`}
              key={`${level.id}-details`}
              aria-labelledby={`${level.id}-heading`}
              delay={index * 0.05}
            >
              <h3 id={`${level.id}-heading`}>{level.title}</h3>
              <ul>
                {level.focusAreas.map((focusArea) => (
                  <li key={focusArea}>{focusArea}</li>
                ))}
              </ul>
            </RevealOnView>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AcademicsSection
