import { Navigate, Route, Routes } from 'react-router-dom'
import AdminPage from './admin/pages/AdminPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import AcademicsPage from './pages/AcademicsPage.jsx'
import ActivitiesPage from './pages/ActivitiesPage.jsx'
import AdmissionsPage from './pages/AdmissionsPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import FacilitiesPage from './pages/FacilitiesPage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NewsEventsPage from './pages/NewsEventsPage.jsx'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx'
import TermsPage from './pages/TermsPage.jsx'
import PublicLayout from './components/layout/PublicLayout.jsx'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/academics" element={<AcademicsPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/admissions" element={<AdmissionsPage />} />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/news-events" element={<NewsEventsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Route>
      <Route path="/admin/*" element={<AdminPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
