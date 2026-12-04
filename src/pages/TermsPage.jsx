import PageIntro from '../components/common/PageIntro.jsx'
import './PublicPages.css'

function TermsPage() {
  return (
    <main className="legal-page">
      <div className="container">
        <PageIntro
          as="h1"
          eyebrow="Demo Website Information"
          title="Terms"
          description="These sample terms describe the illustrative nature of this Greenfield Public School website demo."
          alignment="left"
        />
        <div className="legal-page-content">
          <section>
            <h2>Illustrative information</h2>
            <p>
              School contact details, event listings, news, testimonials,
              leadership messages and some photographs or descriptions on this
              site are placeholders for demonstration. They are not verified
              school information or official notices.
            </p>
          </section>
          <section>
            <h2>No application or communication service</h2>
            <p>
              The admission enquiry form stores a demo record only in the
              current browser. The contact form displays a demo confirmation
              but does not send a message. Neither form submits an official
              application or creates a school relationship.
            </p>
          </section>
          <section>
            <h2>Review before publication</h2>
            <p>
              Replace and review this sample content, contact information and
              school materials before launching a real school website.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}

export default TermsPage
