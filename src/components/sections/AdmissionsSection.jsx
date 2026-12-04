import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import useLocalStorageRecords from '../../hooks/useLocalStorageRecords.js'
import {
  admissionSteps,
  indicativeAdmissionDocuments,
} from '../../data/schoolData.js'
import PageIntro from '../common/PageIntro.jsx'
import './AdmissionsSection.css'

const admissionLevels = [
  'Pre-Primary',
  'Primary School',
  'Middle School',
  'High School',
]

function AdmissionEnquiryForm() {
  const { storageError, appendRecord } = useLocalStorageRecords(
    'greenfield-demo-admission-enquiries',
  )
  const [successMessage, setSuccessMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setSuccessMessage('')

    const form = event.currentTarget
    const formData = new FormData(form)
    const record = Object.fromEntries(formData.entries())

    if (appendRecord(record)) {
      setSuccessMessage(
        'Thank you. Your demo enquiry has been saved in this browser only.',
      )
      form.reset()
    }
  }

  return (
    <div className="admission-form-panel" id="admission-enquiry">
      <div className="admission-form-heading">
        <p className="admission-form-eyebrow">Take the next step</p>
        <h3>Send an Admission Enquiry</h3>
        <p>Share your details and the level you are asking about.</p>
      </div>
      <form className="school-form" onSubmit={handleSubmit}>
        <div className="school-form-grid">
          <label>
            Parent or guardian name
            <input autoComplete="name" name="parentName" minLength="2" required />
          </label>
          <label>
            Student name
            <input name="studentName" minLength="2" required />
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
            />
          </label>
          <label>
            Email address
            <input autoComplete="email" name="email" type="email" required />
          </label>
          <label className="school-form-full">
            Applying level
            <select name="applyingGrade" defaultValue="" required>
              <option value="" disabled>
                Select a school level
              </option>
              {admissionLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </label>
          <label className="school-form-full">
            Message
            <textarea name="message" rows="4" minLength="10" required />
          </label>
        </div>
        <p className="school-form-note" id="admission-demo-note">
          Demo only: submissions are saved in this browser&apos;s local storage.
          Do not enter sensitive personal information.
        </p>
        {storageError && (
          <p className="form-feedback form-feedback-error" role="alert">
            {storageError}
          </p>
        )}
        {successMessage && (
          <p className="form-feedback form-feedback-success" role="status">
            {successMessage}
          </p>
        )}
        <button className="button" type="submit">
          Submit Enquiry
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </form>
    </div>
  )
}

function AdmissionsSection({ compact = false, headingAs = 'h2' }) {
  return (
    <section
      className="admissions-section"
      id="admissions"
      aria-labelledby="admissions-heading"
    >
      <div className="container">
        <PageIntro
          as={headingAs}
          description="We welcome your questions. Contact the school to confirm the current process, availability and next steps for your child."
          eyebrow="Admissions"
          headingId="admissions-heading"
          title="Give Your Child the Right Start"
        />

        <div className="admission-process" id="admission-process">
          <div className="admission-process-heading">
            <div>
              <p className="admission-section-label">A simple guide</p>
              <h3>How to Get Started</h3>
            </div>
            <p>
              This indicative process is for guidance only. The school will
              confirm the current steps.
            </p>
          </div>
          <ol className="admission-steps">
            {admissionSteps.map((step, index) => (
              <li key={step.title}>
                <span className="admission-step-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {!compact && (
          <>
            <div className="admission-documents" id="documents-required">
              <div>
                <p className="admission-section-label">Before you apply</p>
                <h3>Documents to Ask About</h3>
                <p>
                  The list below is indicative, not a confirmed school
                  requirement. Please check the current document list directly
                  with the school.
                </p>
              </div>
              <ul>
                {indicativeAdmissionDocuments.map((document) => (
                  <li key={document}>
                    <Check size={17} aria-hidden="true" />
                    {document}
                  </li>
                ))}
              </ul>
            </div>
            <AdmissionEnquiryForm />
          </>
        )}

        {compact && (
          <div className="admissions-more">
            <Link
              className="button"
              to="/admissions#admission-enquiry"
            >
              Enquire About Admissions
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default AdmissionsSection
