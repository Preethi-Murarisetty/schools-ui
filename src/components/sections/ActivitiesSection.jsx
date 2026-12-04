import { Link } from 'react-router-dom'
import PageIntro from '../common/PageIntro.jsx'
import PhotoCard from '../common/PhotoCard.jsx'
import { activityItems } from '../../data/schoolData.js'
import './ActivitiesSection.css'

function ActivitiesSection({ compact = false, headingAs = 'h2' }) {
  const items = compact ? activityItems.slice(0, 4) : activityItems

  return (
    <section
      className="activities-section"
      id="activities"
      aria-labelledby="activities-heading"
    >
      <div className="container">
        <PageIntro
          as={headingAs}
          eyebrow="Student Activities"
          headingId="activities-heading"
          title="Learning Beyond the Classroom"
          description="A balanced school experience makes space for creativity, movement, teamwork and community."
        />
        <div className="activities-grid">
          {items.map((activity, index) => (
            <PhotoCard key={activity.title} {...activity} index={index} />
          ))}
        </div>
        {compact && (
          <div className="activities-more">
            <Link className="button button-secondary" to="/activities">
              Discover Student Activities
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default ActivitiesSection
