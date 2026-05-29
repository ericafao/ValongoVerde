import { useEffect, useState } from 'react'
import { HashRouter } from 'react-router-dom'
import { LanguageProvider } from './i18n/LanguageContext'
import { MunicipalityProvider } from './context/MunicipalityContext'
import { useLanguage } from './i18n/LanguageContext'
import Header from './components/Header'
import Hero from './components/Hero'
import ParksSection from './components/ParksSection'
import TrailsSection from './components/TrailsSection'
import RoutesSection from './components/RoutesSection'
import MapSection from './components/MapSection'
import InfoSection from './components/InfoSection'
import Footer from './components/Footer'
import { ArrowUp } from 'lucide-react'

function BackToTop() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      style={{
        background: 'rgba(26,107,60,0.92)',
        backdropFilter: 'blur(8px)',
        boxShadow: '0 4px 16px rgba(26,107,60,0.4)',
      }}
      aria-label={t('backToTop')}
    >
      <ArrowUp size={18} className="text-white" />
    </button>
  )
}

function AppContent() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ParksSection />
        <TrailsSection />
        <RoutesSection />
        <MapSection />
        <InfoSection />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default function App() {
  return (
    <HashRouter>
      <LanguageProvider>
        <MunicipalityProvider>
          <AppContent />
        </MunicipalityProvider>
      </LanguageProvider>
    </HashRouter>
  )
}
