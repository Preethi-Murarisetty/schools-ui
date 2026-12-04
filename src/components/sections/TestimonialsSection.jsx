import { Quote } from 'lucide-react'
import { demoTestimonials } from '../../data/schoolData.js'
import PageIntro from '../common/PageIntro.jsx'
import RevealOnView from '../common/RevealOnView.jsx'
import './TestimonialsSection.css'

function TestimonialsSection() {
  return (
    <section
      className="testimonials-section"
      id="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <PageIntro
          description="The cards below are sample placeholders, not real parent reviews. Replace them only with feedback shared with permission."
          eyebrow="Parent Voices"
          headingId="testimonials-heading"
          title="What Parents Say About Us"
        />
        <div className="testimonials-grid">
          {demoTestimonials.map((testimonial, index) => (
            <RevealOnView
              as="article"
              className="testimonial-card"
              key={`${testimonial.grade}-${index}`}
              delay={index * 0.06}
              hover
            >
              <Quote size={22} aria-hidden="true" />
              <p>{testimonial.quote}</p>
              <div>
                <strong>{testimonial.parent}</strong>
                <span>{testimonial.grade}</span>
                <span className="testimonial-demo-label">Demo content</span>
              </div>
            </RevealOnView>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
