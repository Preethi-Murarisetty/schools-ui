import RevealOnView from './RevealOnView.jsx'
import './PageIntro.css'

function PageIntro({
  as: Heading = 'h2',
  description,
  eyebrow,
  headingId,
  title,
  alignment = 'center',
}) {
  return (
    <RevealOnView
      as="header"
      className="page-intro"
      data-alignment={alignment}
      amount={0.25}
    >
      {eyebrow && <p className="page-intro-eyebrow">{eyebrow}</p>}
      <Heading className="page-intro-title" id={headingId}>
        {title}
      </Heading>
      {description && <p className="page-intro-description">{description}</p>}
    </RevealOnView>
  )
}

export default PageIntro
