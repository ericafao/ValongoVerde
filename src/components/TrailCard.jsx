import { MapPin, Clock, Ruler, AlertTriangle, CheckCircle } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const DIFFICULTY_CONFIG = {
  low:      { label: 'trails.difficulty.low',      bg: 'rgba(26,107,60,0.1)',   text: '#1a6b3c',  border: 'rgba(26,107,60,0.25)' },
  moderate: { label: 'trails.difficulty.moderate', bg: 'rgba(234,179,8,0.12)', text: '#92400e',  border: 'rgba(234,179,8,0.3)' },
  hard:     { label: 'trails.difficulty.hard',     bg: 'rgba(220,38,38,0.1)',  text: '#991b1b',  border: 'rgba(220,38,38,0.25)' },
}

const TERRAIN_PATHS = {
  low:      'M0,50 C60,30 120,45 180,40 C240,35 300,45 360,42 L360,60 L0,60 Z',
  moderate: 'M0,50 C50,20 100,55 160,25 C220,0 280,40 360,30 L360,60 L0,60 Z',
  hard:     'M0,55 C40,10 80,50 130,15 C180,0 230,45 280,10 C310,0 340,30 360,20 L360,60 L0,60 Z',
}

function TrailSVG({ difficulty }) {
  const colors = { low: '#34a85a', moderate: '#f59e0b', hard: '#ef4444' }
  const color = colors[difficulty] || '#34a85a'
  const path = TERRAIN_PATHS[difficulty] || TERRAIN_PATHS.low

  return (
    <svg viewBox="0 0 360 60" fill="none" className="w-full h-full" aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${difficulty}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <rect width="360" height="60" fill={`url(#grad-${difficulty})`} />
      <path d={path} fill={color} opacity="0.15" />
      <path
        d={TERRAIN_PATHS[difficulty]}
        stroke={color}
        strokeWidth="2"
        fill="none"
        opacity="0.6"
        strokeDasharray="6 3"
      />
      {/* Walking figure suggestion */}
      <circle cx="30" cy="22" r="4" fill={color} opacity="0.5" />
      <line x1="30" y1="26" x2="30" y2="38" stroke={color} strokeWidth="2" opacity="0.5" />
      <line x1="22" y1="32" x2="30" y2="28" stroke={color} strokeWidth="2" opacity="0.5" />
      <line x1="38" y1="32" x2="30" y2="28" stroke={color} strokeWidth="2" opacity="0.5" />
      <line x1="25" y1="44" x2="30" y2="38" stroke={color} strokeWidth="2" opacity="0.5" />
      <line x1="35" y1="44" x2="30" y2="38" stroke={color} strokeWidth="2" opacity="0.5" />
    </svg>
  )
}

export default function TrailCard({ trail, style }) {
  const { locale, t } = useLanguage()
  const diff = DIFFICULTY_CONFIG[trail.difficulty] || DIFFICULTY_CONFIG.low

  const scrollToMap = () => {
    document.getElementById('map')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <article
      className="group bg-vv-card rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1"
      style={{
        border: '1px solid var(--vv-border)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        display: 'grid',
        gridTemplateColumns: '180px 1fr',
        minHeight: '180px',
        ...style,
      }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12)' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.05)' }}
    >
      {/* Left visual */}
      <div className="relative overflow-hidden" style={{ background: 'rgba(245,245,247,0.8)' }}>
        <TrailSVG difficulty={trail.difficulty} />
        {/* Distance badge overlay */}
        <div className="absolute bottom-3 left-3 right-3">
          <div
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold"
            style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)', color: '#1d1d1f' }}
          >
            <Ruler size={10} />
            {trail.distance} {t('trails.km')}
          </div>
        </div>
      </div>

      {/* Right content */}
      <div className="p-5 flex flex-col">
        {/* Badges row */}
        <div className="flex flex-wrap items-center gap-2 mb-2.5">
          <span
            className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
            style={{ background: diff.bg, color: diff.text, border: `1px solid ${diff.border}` }}
          >
            {t(diff.label)}
          </span>
          {trail.status === 'open' ? (
            <span
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold"
              style={{ background: 'rgba(26,107,60,0.1)', color: '#1a6b3c', border: '1px solid rgba(26,107,60,0.2)' }}
            >
              <CheckCircle size={10} />
              {t('trails.status.open')}
            </span>
          ) : (
            <span
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold"
              style={{ background: 'rgba(234,179,8,0.12)', color: '#92400e', border: '1px solid rgba(234,179,8,0.3)' }}
            >
              <AlertTriangle size={10} />
              {t('trails.status.works')}
            </span>
          )}
        </div>

        {/* Name */}
        <h3
          className="text-base font-semibold text-vv-text mb-1.5"
          style={{ letterSpacing: '-0.01em' }}
        >
          {trail.name[locale]}
        </h3>

        {/* Meta */}
        <div className="flex items-center gap-3 text-xs text-vv-muted mb-2.5">
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {trail.duration[locale]}
          </span>
        </div>

        {/* Description */}
        <p
          className="text-sm text-vv-muted leading-relaxed mb-3 flex-1"
          style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
        >
          {trail.description[locale]}
        </p>

        {/* Tags */}
        {trail.tags[locale]?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {trail.tags[locale].map(tag => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-full text-xs text-vv-muted"
                style={{ background: 'rgba(0,0,0,0.04)', border: '1px solid var(--vv-border)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <button
          onClick={scrollToMap}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-vv-green hover:underline transition-colors"
          aria-label={`${t('trails.viewMap')} — ${trail.name[locale]}`}
        >
          <MapPin size={12} />
          {t('trails.viewMap')}
        </button>
      </div>
    </article>
  )
}
