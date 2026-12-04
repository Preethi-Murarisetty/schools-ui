import PageIntro from '../components/common/PageIntro.jsx'
import './PublicPages.css'

function PrivacyPolicyPage() {
  return (
    <main className="legal-page">
      <div className="container">
        <PageIntro
          as="h1"
          eyebrow="Demo Website Information"
          title="Privacy Policy"
          description="This sample policy explains how the Greenfield Public School demo behaves. It is not a reviewed policy for a real school."
          alignment="left"
        />
        <div className="legal-page-content">
          <section>
            <h2>Information entered in demo forms</h2>
            <p>
              Admission enquiry submissions are stored in local storage in the
              browser where they are entered. They are not sent to a server by
              this demo. Avoid entering sensitive personal information. Contact
              form messages are not saved or sent.
            </p>
          </section>
          <section>
            <h2>Managing demo records</h2>
            <p>
              Demo admission records can be removed by clearing this website&apos;s
              local storage in your browser. The demo has no account system or
              backend database.
            </p>
          </section>
          <section>
            <h2>Before using a real school website</h2>
            <p>
              Replace this sample content with a privacy notice reviewed for
              the school&apos;s actual services, data practices and applicable
              requirements.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}

export default PrivacyPolicyPage
