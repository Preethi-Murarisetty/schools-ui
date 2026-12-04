import { useState } from 'react'
import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { demoContactDetails } from '../../data/schoolData.js'
import PageIntro from '../common/PageIntro.jsx'
import './ContactSection.css'

const mapIsConfigured = /^https:\/\/www\.google\.com\/maps\/embed\?/.test(
  demoContactDetails.mapUrl,
)

function ContactSection({ headingAs = 'h2' }) {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    event.currentTarget.reset()
    setSubmitted(true)
  }

  function clearSuccess() {
    setSubmitted(false)
  }

  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <PageIntro
          as={headingAs}
          description="Have a question about Greenfield Public School? Send us a message using the demo form below."
          eyebrow="Contact Us"
          headingId="contact-heading"
          title="We Would Love to Hear From You"
        />

        <div className="contact-layout">
          <div className="contact-information">
            <div className="contact-demo-disclosure">
              <strong>Editable demo details</strong>
              <p>{demoContactDetails.disclosure}</p>
            </div>
            <dl className="contact-details-list">
              <div>
                <dt><MapPin size={19} aria-hidden="true" /> Address</dt>
                <dd>{demoContactDetails.address}</dd>
              </div>
              <div>
                <dt><Phone size={19} aria-hidden="true" /> Phone</dt>
                <dd>{demoContactDetails.phone}</dd>
              </div>
              <div>
                <dt><Mail size={19} aria-hidden="true" /> Email</dt>
                <dd>{demoContactDetails.email}</dd>
              </div>
              <div>
                <dt><Clock3 size={19} aria-hidden="true" /> Working hours</dt>
                <dd>{demoContactDetails.workingHours}</dd>
              </div>
            </dl>

            <div className="contact-map-placeholder">
              {mapIsConfigured ? (
                <iframe
                  src={demoContactDetails.mapUrl}
                  title="Map showing Greenfield Public School location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <>
                  <MapPin size={24} aria-hidden="true" />
                  <strong>Map location not configured</strong>
                  <p>A map will appear here after a valid location is provided.</p>
                </>
              )}
            </div>
          </div>

          <div className="contact-form-panel">
            <h3>Send Us a Message</h3>
            <p className="contact-form-description">
              Complete the fields below and you will see a demo confirmation.
            </p>
            <form className="school-form" onSubmit={handleSubmit}>
              <label>
                Name
                <input
                  autoComplete="name"
                  name="name"
                  minLength="2"
                  required
                  onChange={clearSuccess}
                />
              </label>
              <label>
                Email address
                <input
                  autoComplete="email"
                  name="email"
                  type="email"
                  required
                  onChange={clearSuccess}
                />
              </label>
              <label>
                Phone number
                <input
                  autoComplete="tel"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  pattern="\+?[0-9]{8,15}"
                  title="Enter 8 to 15 digits, optionally preceded by +."
                  required
                  onChange={clearSuccess}
                />
              </label>
              <label>
                Subject
                <input
                  name="subject"
                  minLength="3"
                  required
                  onChange={clearSuccess}
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  rows="5"
                  minLength="10"
                  required
                  onChange={clearSuccess}
                />
              </label>
              <p className="contact-demo-note">
                Demo only: this form does not send or store your message.
              </p>
              {submitted && (
                <p className="form-feedback form-feedback-success" role="status">
                  Thank you. Your demo message has been received on this page,
                  but it has not been sent to the school.
                </p>
              )}
              <button className="button" type="submit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
