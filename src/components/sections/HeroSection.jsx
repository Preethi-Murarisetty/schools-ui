import { ArrowRight, BookOpen, HeartHandshake, Sprout } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import classroomPhoto from '../../assets/school/hero-classroom.jpg'
import './HeroSection.css'

function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const heroTransition = {
    duration: prefersReducedMotion ? 0 : 0.55,
    ease: [0.22, 1, 0.36, 1],
  }

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-heading">
      <div className="hero-inner container">
        <motion.div
          className="hero-copy"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={heroTransition}
        >
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-mark" aria-hidden="true" />
            A place to learn and grow
          </p>
          <h1 id="hero-heading">
            A Better Tomorrow
            <span>Begins With Us</span>
          </h1>
          <p className="hero-description">
            Nurturing young minds with knowledge, values and confidence to
            meet the future with curiosity and compassion.
          </p>
          <div className="hero-actions">
            <motion.a
              className="button hero-primary-action"
              href="#about"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.16 }}
            >
              Explore Our School
              <ArrowRight size={18} aria-hidden="true" />
            </motion.a>
            <motion.a
              className="button button-secondary hero-secondary-action"
              href="#contact"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.16 }}
            >
              Enquire Now
            </motion.a>
          </div>
          <ul className="hero-values" aria-label="Our values">
            <li>
              <BookOpen size={17} aria-hidden="true" />
              Learning for life
            </li>
            <li>
              <HeartHandshake size={17} aria-hidden="true" />
              Values at heart
            </li>
            <li>
              <Sprout size={17} aria-hidden="true" />
              Room to grow
            </li>
          </ul>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ ...heroTransition, delay: prefersReducedMotion ? 0 : 0.08 }}
        >
          <motion.div
            className="hero-photo-frame"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.012 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <img
              className="hero-photo"
              src={classroomPhoto}
              alt="Indian school students listening together in a naturally lit classroom"
              width="1600"
              height="900"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div className="hero-photo-note">
              <span className="hero-photo-note-icon" aria-hidden="true">
                <Sprout size={20} />
              </span>
              <span>
                <strong>Learning together</strong>
                <small>Growing with confidence</small>
              </span>
            </div>
          </motion.div>
          <p className="hero-photo-credit">
            Photo: <a href="https://www.pexels.com/photo/children-sitting-in-a-classroom-with-desks-and-chairs-18012456/" target="_blank" rel="noreferrer">Swastik Arora</a>
            {' · Pexels'}
            {' · '}
            <a href="https://www.pexels.com/license/" target="_blank" rel="noreferrer">
              Free to use
            </a>
          </p>
          <span className="hero-photo-accent" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
