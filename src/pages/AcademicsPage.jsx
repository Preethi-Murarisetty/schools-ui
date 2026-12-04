import { academicPageDetails } from '../data/schoolData.js'
import AcademicsSection from '../components/sections/AcademicsSection.jsx'
import PageIntro from '../components/common/PageIntro.jsx'
import './PublicPages.css'

const approachSections = [
  {
    id: 'teaching-methodology',
    title: 'Teaching Methodology',
    items: academicPageDetails.methodology,
  },
  {
    id: 'assessment-approach',
    title: 'Assessment Approach',
    items: academicPageDetails.assessment,
  },
  {
    id: 'student-development',
    title: 'Student Development',
    items: academicPageDetails.development,
  },
]

function AcademicsPage() {
  return (
    <main>
      <div className="container public-page-header">
        <PageIntro
          as="h1"
          eyebrow="Learning at Greenfield"
          title="Academics"
          description="Discover the learning stages and educational approach outlined for Greenfield Public School."
        />
      </div>
      <AcademicsSection />
      <section className="academics-page-details" aria-label="Academic approach">
        <div className="container">
          <PageIntro
            description="A supportive approach gives students opportunities to practise, ask questions and develop at their own pace."
            eyebrow="Our Approach"
            title="Supporting Every Learner"
          />
          <div className="academic-approach-grid">
            {approachSections.map((section) => (
              <article
                className="academic-approach-card"
                id={section.id}
                key={section.id}
              >
                <h2>{section.title}</h2>
                <ul>
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default AcademicsPage
