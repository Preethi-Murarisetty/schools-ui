import AcademicsSection from '../components/sections/AcademicsSection.jsx'
import AboutSection from '../components/sections/AboutSection.jsx'
import ActivitiesSection from '../components/sections/ActivitiesSection.jsx'
import AdmissionsSection from '../components/sections/AdmissionsSection.jsx'
import ContactSection from '../components/sections/ContactSection.jsx'
import FacilitiesSection from '../components/sections/FacilitiesSection.jsx'
import GallerySection from '../components/sections/GallerySection.jsx'
import HeroSection from '../components/sections/HeroSection.jsx'
import NewsEventsSection from '../components/sections/NewsEventsSection.jsx'
import TestimonialsSection from '../components/sections/TestimonialsSection.jsx'

function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <AcademicsSection />
      <FacilitiesSection compact />
      <AdmissionsSection compact />
      <ActivitiesSection compact />
      <GallerySection compact />
      <NewsEventsSection compact />
      <TestimonialsSection />
      <ContactSection />
    </main>
  )
}

export default HomePage
