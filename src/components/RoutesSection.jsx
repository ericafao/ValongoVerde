import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { useMunicipality } from '../context/MunicipalityContext'
import { municipalities } from '../data/municipalities/index'
import RouteCard from './RouteCard'
import EmptyState from './EmptyState'

function useIntersectionFadeUp(ref) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref])
  return visible
}

export default function RoutesSection() {
  const { t } = useLanguage()
  const { selectedId } = useMunicipality()
  const sectionRef = useRef(null)
  const visible = useIntersectionFadeUp(sectionRef)

  const muniMap = Object.fromEntries(municipalities.map(m => [m.id, m]))

  const allRoutes = municipalities.flatMap(m =>
    selectedId === 'all' || selectedId === m.id ? m.routes : []
  )

  const selectedMuni = municipalities.find(m => m.id === selectedId)
  const showEmpty = selectedId !== 'all' && selectedMuni && !selectedMuni.active

  return (
    <section id="routes" ref={sectionRef} className="py-24 bg-vv-bg" aria-labelledby="routes-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2
            id="routes-title"
            className="text-vv-text mb-3"
            style={{
              fontFamily: '"DM Serif Display", Georgia, serif',
              fontSize: 'clamp(32px, 5vw, 52px)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            {t('routes.title')}
          </h2>
          <p className="text-vv-muted text-lg max-w-xl">{t('routes.subtitle')}</p>
        </div>

        {showEmpty ? (
          <EmptyState />
        ) : allRoutes.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {allRoutes.map((route, i) => (
              <div
                key={route.id}
                className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${100 + i * 80}ms` }}
              >
                <RouteCard
                  route={route}
                  municipalityColor={muniMap[route.municipality]?.color}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Wave divider */}
      <div className="mt-24 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="w-full h-10">
          <path d="M0,15 C240,55 480,5 720,35 C960,60 1200,10 1440,25 L1440,60 L0,60 Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
