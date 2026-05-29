import { useEffect, useRef, useState } from 'react'
import { Train, Car, ParkingSquare, Info } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useMunicipality } from '../context/MunicipalityContext'
import { municipalities } from '../data/municipalities/index'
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

function InfoCard({ icon: Icon, title, children, delay, visible }) {
  return (
    <div
      className={`bg-vv-card rounded-2xl p-6 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{
        border: '1px solid var(--vv-border)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        transitionDelay: delay,
      }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'rgba(26,107,60,0.1)' }}
        >
          <Icon size={18} className="text-vv-green" strokeWidth={1.75} />
        </div>
        <h3
          className="font-semibold text-vv-text"
          style={{ fontSize: '15px', letterSpacing: '-0.01em' }}
        >
          {title}
        </h3>
      </div>
      {children}
    </div>
  )
}

export default function InfoSection() {
  const { t } = useLanguage()
  const { selectedId } = useMunicipality()
  const sectionRef = useRef(null)
  const visible = useIntersectionFadeUp(sectionRef)

  const selectedMuni = municipalities.find(m => m.id === selectedId)
  const showValongo = selectedId === 'all' || selectedId === 'valongo' || !selectedMuni
  const showEmpty = selectedId !== 'all' && selectedMuni && !selectedMuni.active

  return (
    <section id="info" ref={sectionRef} className="py-24 bg-vv-bg" aria-labelledby="info-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`mb-10 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2
            id="info-title"
            className="text-vv-text mb-3"
            style={{
              fontFamily: '"DM Serif Display", Georgia, serif',
              fontSize: 'clamp(32px, 5vw, 52px)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            {t('info.title')}
          </h2>
          <p className="text-vv-muted text-lg max-w-xl">{t('info.subtitle')}</p>
        </div>

        {showEmpty ? (
          <EmptyState />
        ) : showValongo ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <InfoCard icon={Train} title={t('info.transport')} delay="0ms" visible={visible}>
              <ul className="space-y-2.5">
                {[
                  { icon: '🚇', text: t('info.metro') },
                  { icon: '🚆', text: t('info.cp') },
                  { icon: '🚗', text: t('info.car') },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-vv-muted">
                    <span className="text-base leading-5 flex-shrink-0">{item.icon}</span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </InfoCard>

            <InfoCard icon={ParkingSquare} title={t('info.parking')} delay="80ms" visible={visible}>
              <ul className="space-y-2.5">
                <li className="flex items-start gap-2.5 text-sm text-vv-muted">
                  <span className="text-base leading-5 flex-shrink-0">🅿</span>
                  <span>{t('info.parkingFree')}</span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-vv-muted">
                  <span className="text-base leading-5 flex-shrink-0">ℹ️</span>
                  <span>{t('info.parkingPaid')}</span>
                </li>
              </ul>
            </InfoCard>

            <InfoCard icon={Info} title="Website" delay="160ms" visible={visible}>
              <p className="text-sm text-vv-muted mb-3">
                {municipalities.find(m => m.id === 'valongo')?.website && (
                  <a
                    href={municipalities.find(m => m.id === 'valongo').website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-vv-green font-medium hover:underline"
                  >
                    cm-valongo.pt
                  </a>
                )}
              </p>
            </InfoCard>
          </div>
        ) : null}
      </div>
    </section>
  )
}
