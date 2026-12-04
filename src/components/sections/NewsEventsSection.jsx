import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, MapPin, Clock3 } from 'lucide-react'
import { eventItems, newsItems } from '../../data/schoolData.js'
import PageIntro from '../common/PageIntro.jsx'
import RevealOnView from '../common/RevealOnView.jsx'
import './NewsEventsSection.css'

function NewsCard({ item, index }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <RevealOnView as="article" className="news-card" delay={index * 0.06} hover>
      <img src={item.image} alt={item.imageAlt} loading="lazy" />
      <div className="news-card-body">
        <p className="news-card-date">{item.date}</p>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        {expanded && <p className="news-card-details">{item.details}</p>}
        <button
          className="news-read-more"
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((isExpanded) => !isExpanded)}
        >
          {expanded ? 'Show Less' : 'Read More'}
        </button>
      </div>
    </RevealOnView>
  )
}

function EventCard({ event, index }) {
  return (
    <RevealOnView as="article" className="event-card" delay={index * 0.06} hover>
      <p className="event-card-demo">Illustrative demo event</p>
      <h3>{event.title}</h3>
      <dl>
        <div>
          <dt><CalendarDays size={16} aria-hidden="true" /> Date</dt>
          <dd>{event.date}</dd>
        </div>
        <div>
          <dt><Clock3 size={16} aria-hidden="true" /> Time</dt>
          <dd>{event.time}</dd>
        </div>
        <div>
          <dt><MapPin size={16} aria-hidden="true" /> Location</dt>
          <dd>{event.location}</dd>
        </div>
      </dl>
      <p>{event.description}</p>
    </RevealOnView>
  )
}

function NewsEventsSection({ compact = false, headingAs = 'h2' }) {
  const news = compact ? newsItems.slice(0, 2) : newsItems
  const events = compact ? eventItems.slice(0, 2) : eventItems

  return (
    <section
      className="news-events-section"
      id="news-events"
      aria-labelledby="news-events-heading"
    >
      <div className="container">
        <PageIntro
          as={headingAs}
          description="School updates and dates shown here are clearly labelled illustrative demo content, not official announcements."
          eyebrow="News and Events"
          headingId="news-events-heading"
          title="What's Happening at Greenfield"
        />

        <div className="news-events-block">
          <div className="news-events-subheading">
            <div>
              <p>Latest Updates</p>
              <h3>News from School Life</h3>
            </div>
          </div>
          <div className="news-grid">
            {news.map((item, index) => (
              <NewsCard item={item} index={index} key={item.id} />
            ))}
          </div>
        </div>

        <div className="news-events-block upcoming-events-block">
          <div className="news-events-subheading">
            <div>
              <p>On the Calendar</p>
              <h3>Upcoming Events</h3>
            </div>
          </div>
          <div className="event-grid">
            {events.map((event, index) => (
              <EventCard event={event} index={index} key={event.id} />
            ))}
          </div>
        </div>

        {compact && (
          <div className="news-events-more">
            <Link className="button button-secondary" to="/news-events">
              View All News and Events
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default NewsEventsSection
