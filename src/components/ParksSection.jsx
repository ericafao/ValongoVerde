import { useState, useEffect, useRef } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { useMunicipality } from '../context/MunicipalityContext'
import { municipalities } from '../data/municipalities/index'
import CategoryFilter from './CategoryFilter'
import ParkCard from './ParkCard'
import EmptyState from './EmptyState'

function useIntersectionFadeUp(ref, threshold = 0.1) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref, threshold])
  return visible
}

export default function ParksSection() {
  const { locale, t } = useLanguage()
  const { selectedId } = useMunicipality()
  const [categoryFilter, setCategoryFilter] = useState('all')
  const sectionRef = useRef(null)
  const visible = useIntersectionFadeUp(sectionRef)

  const categoryOptions = [
    { value: 'all', label: t('parks.filter.all') },
    { value: 'park', label: t('parks.filter.park') },
    { value: 'garden', label: t('parks.filter.garden') },
    { value: 'leisure', label: t('parks.filter.leisure') },
  ]

  // Gather places filtered by selected municipality
  const allPlaces = municipalities.flatMap(m =>
    selectedId === 'all' || selectedId === m.id ? m.places : []
  )

  const filtered = allPlaces.filter(p =>
    categoryFilter === 'all' || p.category === categoryFilter
  )

  // Determine if selected municipality is active
  const selectedMuni = municipalities.find(m => m.id === selectedId)
  const showEmpty = selectedId !== 'all' && selectedMuni && !selectedMuni.active

  return (
    <section id="parks" ref={sectionRef} className="py-24 bg-vv-bg" aria-labelledby="parks-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`mb-10 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <h2
            id="parks-title"
            className="text-vv-text mb-3"
            style={{
              fontFamily: '"DM Serif Display", Georgia, serif',
              fontSize: 'clamp(32px, 5vw, 52px)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            {t('parks.title')}
          </h2>
          <p className="text-vv-muted text-lg max-w-xl">{t('parks.subtitle')}</p>
        </div>

        {/* Filters */}
        {!showEmpty && (
          <div
            className={`mb-8 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '100ms' }}
          >
            <CategoryFilter
              options={categoryOptions}
              selected={categoryFilter}
              onChange={setCategoryFilter}
            />
          </div>
        )}

        {/* Content */}
        {showEmpty ? (
          <EmptyState />
        ) : filtered.length === 0 ? (
          <EmptyState
            title={t('empty.title')}
            description={t('empty.description')}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((place, i) => (
              <div
                key={place.id}
                className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${150 + i * 80}ms` }}
              >
                <ParkCard place={place} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Wave divider */}
      <div className="mt-24 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="w-full h-10">
          <path d="M0,20 C360,60 720,0 1080,30 C1260,45 1380,10 1440,20 L1440,60 L0,60 Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
