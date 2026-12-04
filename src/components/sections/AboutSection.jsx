import { ArrowRight, BookOpen, HeartHandshake, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import RevealOnView from '../common/RevealOnView.jsx'
import classroomPhoto from '../../assets/indian-classroom-about.jpg'
import './AboutSection.css'

const schoolValues = [
  {
    title: 'Quality Education',
    description:
      'Provide meaningful learning experiences that encourage curiosity, creativity and academic growth.',
    Icon: BookOpen,
  },
  {
    title: 'Values and Character',
    description:
      'Encourage discipline, kindness, responsibility, respect and good citizenship.',
    Icon: HeartHandshake,
  },
  {
    title: 'Every Child Matters',
    description:
      "Recognize each student's abilities and provide opportunities for individual development.",
    Icon: UsersRound,
  },
]

function AboutSection() {
  return (
    <section
      className="about-section"
      id="about"
      aria-labelledby="about-main-heading"
    >
      <div className="about-layout container">
        <RevealOnView className="about-visual">
          <span className="about-photo-accent" aria-hidden="true" />
          <div className="about-photo-frame">
            <img
              className="about-photo"
              src={classroomPhoto}
              alt="Indian students learning together in their classroom"
              loading="lazy"
            />
            <div className="about-photo-note">
              <span className="about-photo-note-mark" aria-hidden="true" />
              <span>Learning with purpose, growing with confidence</span>
            </div>
          </div>
          <p className="about-photo-credit">
            Photo: <a href="https://commons.wikimedia.org/wiki/File:Indo-German_School,_Nelavoy_23.jpg" target="_blank" rel="noreferrer">Immanuel Giel</a>
            {' · '}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">
              CC BY-SA 4.0
            </a>
          </p>
        </RevealOnView>

        <RevealOnView className="about-content" delay={0.06}>
          <p className="about-eyebrow">
            <span className="about-eyebrow-mark" aria-hidden="true" />
            Who We Are
          </p>
          <p className="about-school-name">About Greenfield Public School</p>
          <h2 id="about-main-heading">
            Building Strong Foundations for a Brighter Future
          </h2>
          <p className="about-description">
            At Greenfield Public School, we believe every child deserves an
            education that inspires curiosity, builds character and develops
            confidence. We provide a supportive learning environment where
            students grow academically, socially and personally.
          </p>

          <ul className="about-values" id="core-values">
            {schoolValues.map(({ title, description, Icon }) => (
              <RevealOnView
                as="li"
                className="about-value"
                key={title}
                delay={0.06}
              >
                <span className="about-value-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <span className="about-value-copy">
                  <strong>{title}</strong>
                  <span>{description}</span>
                </span>
              </RevealOnView>
            ))}
          </ul>

          <Link className="button about-learn-more" to="/about#vision-mission">
            Learn More About Us
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </RevealOnView>
      </div>
    </section>
  )
}

export default AboutSection
