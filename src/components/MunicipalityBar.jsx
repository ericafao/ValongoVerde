import { useRef } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { useMunicipality } from '../context/MunicipalityContext'
import { municipalities } from '../data/municipalities/index'

export default function MunicipalityBar() {
  const { locale, t } = useLanguage()
  const { selectedId, setSelectedId } = useMunicipality()
  const scrollRef = useRef(null)

  return (
    <div
      style={{
        background: 'rgba(245,245,247,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(210,210,215,0.5)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={scrollRef}
          className="flex items-center gap-2 py-2 overflow-x-auto scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          role="tablist"
          aria-label={locale === 'pt' ? 'Filtrar por concelho' : 'Filter by municipality'}
        >
          {/* All pill */}
          <button
            role="tab"
            aria-selected={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150 whitespace-nowrap ${
              selectedId === 'all'
                ? 'bg-vv-green text-white shadow-sm'
                : 'bg-white text-vv-muted border border-vv-border hover:text-vv-text hover:border-vv-green/40'
            }`}
          >
            {t('muni.all')}
          </button>

          {municipalities.map(m => (
            <div key={m.id} className="relative flex-shrink-0 group">
              <button
                role="tab"
                aria-selected={selectedId === m.id}
                aria-disabled={!m.active}
                onClick={() => { if (m.active) setSelectedId(m.id) }}
                style={selectedId === m.id ? { backgroundColor: m.color, borderColor: m.color } : {}}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150 whitespace-nowrap border ${
                  selectedId === m.id
                    ? 'text-white shadow-sm'
                    : m.active
                      ? 'bg-white text-vv-muted border-vv-border hover:text-vv-text hover:border-vv-green/40'
                      : 'bg-white text-vv-muted border-vv-border opacity-50 cursor-not-allowed'
                }`}
              >
                {m.name[locale]}
              </button>
              {!m.active && (
                <div
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 rounded-lg text-xs font-medium text-white whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-10"
                  style={{ background: 'rgba(29,29,31,0.85)', backdropFilter: 'blur(8px)' }}
                  role="tooltip"
                >
                  {t('muni.comingSoon')}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent" style={{ borderTopColor: 'rgba(29,29,31,0.85)' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
