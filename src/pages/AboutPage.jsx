import AboutSection from '../components/sections/AboutSection.jsx'
import FacilitiesSection from '../components/sections/FacilitiesSection.jsx'
import PageIntro from '../components/common/PageIntro.jsx'
import './PublicPages.css'

function AboutPage() {
  return (
    <main>
      <div className="container public-page-header">
        <PageIntro
          as="h1"
          eyebrow="About Us"
          title="About Greenfield Public School"
          description="Learn about the values, purpose and people-centred approach that shape our school community."
        />
      </div>
      <AboutSection />

      <section
        className="about-page-extra"
        id="vision-mission"
        aria-labelledby="vision-mission-heading"
      >
        <div className="container">
          <h2 id="vision-mission-heading">Vision and Mission</h2>
          <p>
            Our vision and mission describe the kind of learning community
            Greenfield aims to build. These statements are demo copy and should
            be reviewed by the school before publication.
          </p>
          <div className="vision-mission-grid">
            <article>
              <h3>Our Vision</h3>
              <p>
                To help every learner grow into a curious, capable and
                considerate member of the wider community.
              </p>
            </article>
            <article>
              <h3>Our Mission</h3>
              <p>
                To provide a supportive environment for learning, personal
                responsibility and the development of each child&apos;s
                strengths.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-page-extra" aria-labelledby="principal-heading">
        <div className="container">
          <p className="principal-demo-label">Clearly labelled demo message</p>
          <h2 id="principal-heading">A Message from the Principal</h2>
          <div className="principal-message">
            <h3>Welcome to Greenfield Public School</h3>
            <blockquote>
              Every child brings unique questions, interests and potential.
              Together, families and educators can make learning meaningful,
              encourage thoughtful choices and help young people grow with
              confidence. We look forward to learning alongside our community.
            </blockquote>
            <p className="principal-demo-label">
              Sample message · Not attributed to a real principal
            </p>
          </div>
        </div>
      </section>

      <section className="about-page-extra" aria-labelledby="highlights-heading">
        <div className="container">
          <h2 id="highlights-heading">School Highlights</h2>
          <p>
            A quick introduction to the learning journey and priorities
            presented across this demo website.
          </p>
          <div className="school-highlights">
            <article className="school-highlight">
              <strong>Learning through school years</strong>
              <span>Explore the four academic levels offered in this demo.</span>
            </article>
            <article className="school-highlight">
              <strong>Learning with values</strong>
              <span>Curiosity, respect and responsibility are central themes.</span>
            </article>
            <article className="school-highlight">
              <strong>Room to explore</strong>
              <span>Discover example facilities, activities and school life.</span>
            </article>
          </div>
        </div>
      </section>

      <section className="about-page-extra" aria-labelledby="about-facilities-heading">
        <div className="container">
          <h2 className="about-facilities-heading" id="about-facilities-heading">
            Facilities Overview
          </h2>
        </div>
        <FacilitiesSection compact />
      </section>
    </main>
  )
}

export default AboutPage
