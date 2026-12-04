import { Link } from 'react-router-dom'
import PageIntro from '../common/PageIntro.jsx'
import PhotoCard from '../common/PhotoCard.jsx'
import { facilityItems } from '../../data/schoolData.js'
import './FacilitiesSection.css'

function FacilitiesSection({ compact = false, headingAs = 'h2' }) {
  const items = compact ? facilityItems.slice(0, 4) : facilityItems

  return (
    <section
      className="facilities-section"
      id="facilities"
      aria-labelledby="facilities-heading"
    >
      <div className="container">
        <PageIntro
          as={headingAs}
          eyebrow="School Facilities"
          headingId="facilities-heading"
          title="A Place to Learn, Explore and Grow"
          description="Explore the learning, activity and wellbeing spaces that support a school day."
        />
        <div className="facility-grid">
          {items.map((facility, index) => (
            <PhotoCard key={facility.title} {...facility} index={index} />
          ))}
        </div>
        {compact && (
          <div className="facilities-more">
            <Link className="button button-secondary" to="/facilities">
              Explore All Facilities
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default FacilitiesSection
