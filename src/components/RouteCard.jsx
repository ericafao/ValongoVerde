import { Ruler, Bike } from 'lucide-react'
import { Church, Wheat, Layers, Map, Mountain, Droplets, TreePine, Star } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const ICON_MAP = {
  church: Church,
  wheat: Wheat,
  layers: Layers,
  map: Map,
  mountain: Mountain,
  droplets: Droplets,
  tree: TreePine,
  star: Star,
}

export default function RouteCard({ route, municipalityColor, style }) {
  const { locale, t } = useLanguage()
  const IconComponent = ICON_MAP[route.icon] || Map
  const color = municipalityColor || '#1a6b3c'

  return (
    <article
      className="group bg-vv-card rounded-2xl p-7 flex flex-col transition-all duration-200 hover:-translate-y-1 relative overflow-hidden"
      style={{
        border: '1px solid var(--vv-border)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        ...style,
      }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12)' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.05)' }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-5 transition-opacity duration-300 group-hover:opacity-10"
        style={{ background: color, transform: 'translate(30%, -30%)' }}
        aria-hidden="true"
      />

      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 relative"
        style={{ background: `${color}18`, border: `1.5px solid ${color}25` }}
      >
        <IconComponent size={24} style={{ color }} strokeWidth={1.75} />
      </div>

      {/* Name */}
      <h3
        className="text-vv-text mb-3 leading-snug"
        style={{
          fontFamily: '"DM Serif Display", Georgia, serif',
          fontSize: '20px',
          letterSpacing: '-0.02em',
        }}
      >
        {route.name[locale]}
      </h3>

      {/* Description */}
      <p className="text-sm text-vv-muted leading-relaxed flex-1 mb-5">
        {route.description[locale]}
      </p>

      {/* Meta row */}
      <div className="flex items-center gap-4 pt-4" style={{ borderTop: '1px solid var(--vv-border)' }}>
        <span className="flex items-center gap-1.5 text-xs text-vv-muted">
          <Ruler size={12} />
          {route.distance} {t('routes.km')}
        </span>
        <span className="flex items-center gap-1.5 text-xs text-vv-muted">
          <Bike size={12} />
          {route.transport[locale]}
        </span>
      </div>
    </article>
  )
}
