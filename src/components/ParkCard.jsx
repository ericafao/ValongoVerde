import { MapPin, Navigation } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const FACILITY_ICONS = {
  playground:   { label: { pt: 'Parque infantil', en: 'Playground' },   icon: '🛝' },
  cafe:         { label: { pt: 'Cafetaria', en: 'Café' },               icon: '☕' },
  restaurant:   { label: { pt: 'Restaurante', en: 'Restaurant' },       icon: '🍽' },
  amphitheatre: { label: { pt: 'Anfiteatro', en: 'Amphitheatre' },      icon: '🎭' },
  parking:      { label: { pt: 'Estacionamento', en: 'Parking' },       icon: '🅿' },
  lake:         { label: { pt: 'Lago', en: 'Lake' },                    icon: '💧' },
  minigolf:     { label: { pt: 'Minigolfe', en: 'Mini-golf' },          icon: '⛳' },
  sports:       { label: { pt: 'Desporto', en: 'Sports' },              icon: '⚽' },
  leisure:      { label: { pt: 'Lazer', en: 'Leisure' },                icon: '🌿' },
  trail:        { label: { pt: 'Trilho', en: 'Trail' },                 icon: '🥾' },
  nature:       { label: { pt: 'Natureza', en: 'Nature' },              icon: '🌱' },
  garden:       { label: { pt: 'Jardim', en: 'Garden' },                icon: '🌸' },
  benches:      { label: { pt: 'Bancos', en: 'Benches' },               icon: '🪑' },
  bandstand:    { label: { pt: 'Coreto', en: 'Bandstand' },             icon: '🎵' },
  picnic:       { label: { pt: 'Piquenique', en: 'Picnic' },            icon: '🧺' },
  lawn:         { label: { pt: 'Relvado', en: 'Lawn' },                 icon: '🌾' },
  skate:        { label: { pt: 'Skate', en: 'Skate' },                  icon: '🛹' },
}

const CATEGORY_COLORS = {
  park:    { bg: 'rgba(26,107,60,0.1)',  text: '#1a6b3c',  border: 'rgba(26,107,60,0.2)' },
  garden:  { bg: 'rgba(52,168,90,0.1)', text: '#1a7040',  border: 'rgba(52,168,90,0.2)' },
  leisure: { bg: 'rgba(234,179,8,0.1)', text: '#854d0e',  border: 'rgba(234,179,8,0.25)' },
}

export default function ParkCard({ place, style }) {
  const { locale, t } = useLanguage()
  const cat = CATEGORY_COLORS[place.category] || CATEGORY_COLORS.park

  return (
    <article
      className="group bg-vv-card rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1"
      style={{
        border: '1px solid var(--vv-border)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        ...style,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.05)'
      }}
    >
      {/* Card visual top */}
      <div className="h-44 relative overflow-hidden flex items-center justify-center">
        {place.photo ? (
          <img
            src={place.photo}
            alt={place.name[locale]}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${cat.bg} 0%, rgba(245,245,247,0.5) 100%)` }}
          >
            <svg viewBox="0 0 80 60" fill="none" className="w-24 h-24 opacity-20" aria-hidden="true">
              <ellipse cx="40" cy="45" rx="32" ry="8" fill="#1a6b3c" />
              <path d="M40 8C40 8 20 20 20 35C20 43.3 29.3 50 40 50C50.7 50 60 43.3 60 35C60 20 40 8 40 8Z" fill="#1a6b3c" />
              <path d="M40 14C40 14 33 30 40 46" stroke="#34a85a" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        )}

        {/* Category badge */}
        <span
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold"
          style={{
            background: 'rgba(255,255,255,0.88)',
            backdropFilter: 'blur(8px)',
            color: cat.text,
            border: `1px solid ${cat.border}`,
          }}
        >
          {t(`parks.category.${place.category}`)}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-5">
        {/* Parish */}
        <div className="flex items-center gap-1 text-xs text-vv-muted mb-1.5">
          <MapPin size={11} />
          <span>{place.parish[locale]}</span>
        </div>

        {/* Name */}
        <h3
          className="text-base font-semibold text-vv-text mb-2 leading-snug"
          style={{ letterSpacing: '-0.01em' }}
        >
          {place.name[locale]}
        </h3>

        {/* Description */}
        <p
          className="text-sm text-vv-muted leading-relaxed mb-4 flex-1"
          style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
        >
          {place.description[locale]}
        </p>

        {/* Facilities */}
        {place.facilities.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {place.facilities.slice(0, 4).map(f => {
              const info = FACILITY_ICONS[f]
              return (
                <span
                  key={f}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs text-vv-muted"
                  style={{ background: 'rgba(0,0,0,0.04)', border: '1px solid var(--vv-border)' }}
                  title={info?.label[locale] ?? f}
                >
                  <span>{info?.icon ?? '•'}</span>
                  <span>{info?.label[locale] ?? f}</span>
                </span>
              )
            })}
          </div>
        )}

        {/* CTA */}
        <a
          href={place.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm font-semibold text-vv-green transition-all duration-150 hover:bg-vv-green hover:text-white active:scale-98"
          style={{ border: '1.5px solid rgba(26,107,60,0.3)', background: 'rgba(26,107,60,0.05)' }}
          aria-label={`${t('parks.directions')} — ${place.name[locale]}`}
        >
          <Navigation size={14} />
          {t('parks.directions')}
        </a>
      </div>
    </article>
  )
}
