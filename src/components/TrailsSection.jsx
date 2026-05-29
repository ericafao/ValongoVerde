import { useState, useEffect, useRef } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { useMunicipality } from '../context/MunicipalityContext'
import { municipalities } from '../data/municipalities/index'
import CategoryFilter from './CategoryFilter'
import TrailCard from './TrailCard'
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

export default function TrailsSection() {
  const { t } = useLanguage()
  const { selectedId } = useMunicipality()
  const [diffFilter, setDiffFilter] = useState('all')
  const sectionRef = useRef(null)
  const visible = useIntersectionFadeUp(sectionRef)

  const diffOptions = [
    { value: 'all',      label: t('trails.filter.all') },
    { value: 'low',      label: t('trails.filter.low') },
    { value: 'moderate', label: t('trails.filter.moderate') },
    { value: 'hard',     label: t('trails.filter.hard') },
  ]

  const allTrails = municipalities.flatMap(m =>
    selectedId === 'all' || selectedId === m.id ? m.trails : []
  )

  const filtered = allTrails.filter(tr =>
    diffFilter === 'all' || tr.difficulty === diffFilter
  )

  const selectedMuni = municipalities.find(m => m.id === selectedId)
  const showEmpty = selectedId !== 'all' && selectedMuni && !selectedMuni.active

  return (
    <section id="trails" ref={sectionRef} className="py-24 bg-white" aria-labelledby="trails-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`mb-10 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2
            id="trails-title"
            className="text-vv-text mb-3"
            style={{
              fontFamily: '"DM Serif Display", Georgia, serif',
              fontSize: 'clamp(32px, 5vw, 52px)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            {t('trails.title')}
          </h2>
          <p className="text-vv-muted text-lg max-w-xl">{t('trails.subtitle')}</p>
        </div>

        {!showEmpty && (
          <div
            className={`mb-8 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: '100ms' }}
          >
            <CategoryFilter options={diffOptions} selected={diffFilter} onChange={setDiffFilter} />
          </div>
        )}

        {showEmpty ? (
          <EmptyState />
        ) : filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex flex-col gap-4">
            {filtered.map((trail, i) => (
              <div
                key={trail.id}
                className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${150 + i * 80}ms` }}
              >
                <TrailCard trail={trail} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Wave divider */}
      <div className="mt-24 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="w-full h-10">
          <path d="M0,30 C180,0 360,55 540,25 C720,0 900,50 1080,30 C1260,10 1380,45 1440,30 L1440,60 L0,60 Z" fill="#f5f5f7" />
        </svg>
      </div>
    </section>
  )
}
