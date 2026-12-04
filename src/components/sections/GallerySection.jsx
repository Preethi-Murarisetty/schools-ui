import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { galleryCategories, galleryItems } from '../../data/schoolData.js'
import PageIntro from '../common/PageIntro.jsx'
import RevealOnView from '../common/RevealOnView.jsx'
import './GallerySection.css'

function GallerySection({ compact = false, headingAs = 'h2' }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)
  const dialogRef = useRef(null)
  const visibleItems = compact ? galleryItems.slice(0, 6) : galleryItems
  const filteredItems =
    activeCategory === 'All'
      ? visibleItems
      : visibleItems.filter((item) => item.category === activeCategory)

  useEffect(() => {
    if (!selectedImage) {
      return undefined
    }

    const previousFocus = document.activeElement
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedImage(null)
      }
    }

    dialogRef.current?.focus()
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus()
    }
  }, [selectedImage])

  function closeLightbox() {
    setSelectedImage(null)
  }

  return (
    <section
      className="gallery-section"
      id="gallery"
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <PageIntro
          as={headingAs}
          description="A selection of moments that show the many ways students learn, create and take part."
          eyebrow="School Gallery"
          headingId="gallery-heading"
          title="Everyday Moments at Greenfield"
        />
        <p className="gallery-demo-note">
          Illustrative demo imagery only; these are not photographs of Greenfield Public School.
        </p>
        <div className="gallery-filters" aria-label="Filter gallery by category">
          <button
            className={activeCategory === 'All' ? 'is-active' : ''}
            type="button"
            aria-pressed={activeCategory === 'All'}
            onClick={() => setActiveCategory('All')}
          >
            All
          </button>
          {galleryCategories.map((category) => (
            <button
              className={activeCategory === category ? 'is-active' : ''}
              type="button"
              aria-pressed={activeCategory === category}
              key={category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {filteredItems.map((item, index) => (
            <RevealOnView
              as="button"
              className="gallery-item"
              type="button"
              key={item.id}
              aria-label={`Preview ${item.title}`}
              onClick={() => setSelectedImage(item)}
              delay={index * 0.035}
              hover
            >
              <span className="gallery-item-image-wrap">
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
              </span>
              <span className="gallery-item-caption">
                <span>{item.category}</span>
                <strong>{item.title}</strong>
              </span>
            </RevealOnView>
          ))}
        </div>
        {compact && (
          <div className="gallery-more">
            <Link className="button button-secondary" to="/gallery">
              View Full Gallery
            </Link>
          </div>
        )}
      </div>

      {selectedImage && (
        <div
          className="gallery-lightbox-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) {
              closeLightbox()
            }
          }}
        >
          <div
            className="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Image preview: ${selectedImage.title}`}
            tabIndex={-1}
            ref={dialogRef}
          >
            <button
              className="gallery-lightbox-close"
              type="button"
              aria-label="Close image preview"
              onClick={closeLightbox}
            >
              <X size={22} />
            </button>
            <img src={selectedImage.image} alt={selectedImage.imageAlt} />
            <div>
              <p>{selectedImage.category}</p>
              <h2>{selectedImage.title}</h2>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default GallerySection
