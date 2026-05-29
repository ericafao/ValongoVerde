import { useState, useEffect, useRef, useMemo } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { useLanguage } from '../i18n/LanguageContext'
import { useMunicipality } from '../context/MunicipalityContext'
import { municipalities } from '../data/municipalities/index'
import CategoryFilter from './CategoryFilter'

// Fix Leaflet default icon paths broken by Vite
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function createColorIcon(color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36" width="24" height="36">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 8.25 12 24 12 24s12-15.75 12-24C24 5.373 18.627 0 12 0z" fill="${color}" stroke="white" stroke-width="1.5"/>
    <circle cx="12" cy="12" r="5" fill="white" opacity="0.9"/>
  </svg>`
  return L.divIcon({
    html: svg,
    className: '',
    iconSize: [24, 36],
    iconAnchor: [12, 36],
    popupAnchor: [0, -36],
  })
}

function MapRecenter({ center, zoom }) {
  const map = useMap()
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.2 })
  }, [center, zoom, map])
  return null
}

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

const DEFAULT_CENTER = [41.1972, -8.4990]
const DEFAULT_ZOOM = 12

export default function MapSection() {
  const { locale, t } = useLanguage()
  const { selectedId } = useMunicipality()
  const [catFilter, setCatFilter] = useState('all')
  const sectionRef = useRef(null)
  const visible = useIntersectionFadeUp(sectionRef)

  const catOptions = [
    { value: 'all',     label: t('map.filter.all') },
    { value: 'park',    label: t('map.filter.park') },
    { value: 'garden',  label: t('map.filter.garden') },
    { value: 'leisure', label: t('map.filter.leisure') },
    { value: 'trail',   label: t('map.filter.trail') },
  ]

  const selectedMuni = municipalities.find(m => m.id === selectedId)
  const mapCenter = selectedMuni ? selectedMuni.center : DEFAULT_CENTER
  const mapZoom = selectedMuni ? selectedMuni.zoom : DEFAULT_ZOOM

  // Build markers for places
  const placeMarkers = useMemo(() => municipalities.flatMap(m => {
    if (selectedId !== 'all' && selectedId !== m.id) return []
    return m.places
      .filter(p => catFilter === 'all' || p.category === catFilter)
      .map(p => ({ ...p, _municipalityColor: m.color, _municipalityName: m.name }))
  }), [selectedId, catFilter])

  // Build markers for trails
  const trailMarkers = useMemo(() => {
    if (catFilter !== 'all' && catFilter !== 'trail') return []
    return municipalities.flatMap(m => {
      if (selectedId !== 'all' && selectedId !== m.id) return []
      return m.trails.map(tr => ({ ...tr, _type: 'trail', _municipalityColor: m.color, _municipalityName: m.name }))
    })
  }, [selectedId, catFilter])

  const muniColors = municipalities.filter(m => m.active)

  return (
    <section id="map" ref={sectionRef} className="py-24 bg-white" aria-labelledby="map-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`mb-8 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2
            id="map-title"
            className="text-vv-text mb-3"
            style={{
              fontFamily: '"DM Serif Display", Georgia, serif',
              fontSize: 'clamp(32px, 5vw, 52px)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            {t('map.title')}
          </h2>
          <p className="text-vv-muted text-lg max-w-xl">{t('map.subtitle')}</p>
        </div>

        {/* Filter */}
        <div
          className={`mb-5 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '100ms' }}
        >
          <CategoryFilter options={catOptions} selected={catFilter} onChange={setCatFilter} />
        </div>

        {/* Map container */}
        <div
          className={`relative transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{
            transitionDelay: '200ms',
            borderRadius: '24px',
            overflow: 'hidden',
            height: '550px',
            boxShadow: '0 4px 32px rgba(0,0,0,0.10)',
            border: '1px solid var(--vv-border)',
          }}
        >
          <MapContainer
            center={DEFAULT_CENTER}
            zoom={DEFAULT_ZOOM}
            style={{ height: '100%', width: '100%' }}
            zoomControl={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapRecenter center={mapCenter} zoom={mapZoom} />

            {/* Place markers */}
            {placeMarkers.map(p => (
              <Marker
                key={p.id}
                position={p.coords}
                icon={createColorIcon(p._municipalityColor)}
              >
                <Popup>
                  <div style={{ fontFamily: '"DM Sans", sans-serif', minWidth: '180px' }}>
                    <div
                      className="font-semibold text-sm mb-1"
                      style={{ color: '#1d1d1f', letterSpacing: '-0.01em' }}
                    >
                      {p.name[locale]}
                    </div>
                    <div className="text-xs mb-1" style={{ color: '#6e6e73' }}>
                      {p._municipalityName[locale]}
                    </div>
                    <div
                      className="inline-block px-2 py-0.5 rounded-full text-xs font-medium mb-2"
                      style={{ background: `${p._municipalityColor}15`, color: p._municipalityColor }}
                    >
                      {t(`parks.category.${p.category}`)}
                    </div>
                    {p.mapsUrl && (
                      <div>
                        <a
                          href={p.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold"
                          style={{ color: '#1a6b3c' }}
                        >
                          {t('map.popup.details')} →
                        </a>
                      </div>
                    )}
                  </div>
                </Popup>
              </Marker>
            ))}

            {/* Trail markers */}
            {trailMarkers.map(tr => (
              <Marker
                key={tr.id}
                position={tr.coords}
                icon={createColorIcon(tr._municipalityColor)}
              >
                <Popup>
                  <div style={{ fontFamily: '"DM Sans", sans-serif', minWidth: '180px' }}>
                    <div className="font-semibold text-sm mb-1" style={{ color: '#1d1d1f' }}>
                      {tr.name[locale]}
                    </div>
                    <div className="text-xs mb-1" style={{ color: '#6e6e73' }}>
                      {tr._municipalityName[locale]}
                    </div>
                    <div
                      className="inline-block px-2 py-0.5 rounded-full text-xs font-medium"
                      style={{ background: `${tr._municipalityColor}15`, color: tr._municipalityColor }}
                    >
                      {tr.distance} km
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Legend */}
        <div
          className={`mt-5 flex flex-wrap gap-3 items-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '350ms' }}
          aria-label={t('map.legend.title')}
        >
          <span className="text-xs font-semibold text-vv-muted uppercase tracking-wide mr-1">
            {t('map.legend.municipalities')}:
          </span>
          {muniColors.map(m => (
            <span
              key={m.id}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
              style={{ background: `${m.color}12`, color: m.color, border: `1px solid ${m.color}30` }}
            >
              <span
                className="w-2 h-2 rounded-full inline-block"
                style={{ background: m.color }}
              />
              {m.name[locale]}
            </span>
          ))}
        </div>
      </div>

      {/* Wave divider */}
      <div className="mt-24 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="w-full h-10">
          <path d="M0,35 C300,5 600,55 900,25 C1100,10 1300,50 1440,30 L1440,60 L0,60 Z" fill="#f5f5f7" />
        </svg>
      </div>
    </section>
  )
}
