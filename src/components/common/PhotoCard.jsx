import RevealOnView from './RevealOnView.jsx'
import './PhotoCard.css'

function PhotoCard({
  image,
  imageAlt,
  title,
  description,
  eyebrow,
  index = 0,
}) {
  return (
    <RevealOnView
      as="article"
      className="photo-card"
      delay={index * 0.055}
      hover
    >
      <div className="photo-card-image-wrap">
        <img className="photo-card-image" src={image} alt={imageAlt} loading="lazy" />
      </div>
      <div className="photo-card-content">
        {eyebrow && <p className="photo-card-eyebrow">{eyebrow}</p>}
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </RevealOnView>
  )
}

export default PhotoCard
