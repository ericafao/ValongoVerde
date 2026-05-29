import { useLanguage } from '../i18n/LanguageContext'
import { ExternalLink } from 'lucide-react'

const LeafIcon = () => (
  <svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M16 3C16 3 5 9 5 19C5 25.075 9.925 30 16 30C22.075 30 27 25.075 27 19C27 9 16 3 16 3Z" fill="#1a6b3c"/>
    <path d="M16 7C16 7 11 19 16 27" stroke="#34a85a" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    <path d="M16 15C13.5 11 8.5 10 8.5 10C8.5 10 11 15.5 16 17" fill="#34a85a" opacity="0.75"/>
    <path d="M16 15C18.5 11 23.5 10 23.5 10C23.5 10 21 15.5 16 17" fill="#34a85a" opacity="0.75"/>
  </svg>
)

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-vv-text text-white" aria-label="Rodapé">
      {/* Top wave */}
      <div className="overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="w-full h-12">
          <path d="M0,20 C360,60 720,0 1080,30 C1260,45 1380,10 1440,20 L1440,0 L0,0 Z" fill="#f5f5f7" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <LeafIcon />
              <span
                className="text-xl text-white"
                style={{ fontFamily: '"DM Serif Display", Georgia, serif', letterSpacing: '-0.01em' }}
              >
                Valongo Verde
              </span>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.55)', maxWidth: '220px' }}
            >
              {t('footer.tagline')}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: 'rgba(255,255,255,0.4)' }}
            >
              {t('footer.links')}
            </h4>
            <ul className="space-y-3">
              {[
                { label: t('footer.cmValongo'), href: 'https://www.cm-valongo.pt' },
                { label: t('footer.serrasPorto'), href: 'https://serrasdoporto.pt' },
              ].map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm transition-colors hover:text-white"
                    style={{ color: 'rgba(255,255,255,0.65)' }}
                    aria-label={`${link.label} (abre em nova janela)`}
                  >
                    {link.label}
                    <ExternalLink size={11} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nav */}
          <div>
            <h4
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{ color: 'rgba(255,255,255,0.4)' }}
            >
              Navegação
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Parques / Parks', href: '#parks' },
                { label: 'Trilhos / Trails', href: '#trails' },
                { label: 'Roteiros / Routes', href: '#routes' },
                { label: 'Mapa / Map', href: '#map' },
              ].map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={e => {
                      e.preventDefault()
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: 'rgba(255,255,255,0.65)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
        >
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
            {t('footer.copyright')}
          </p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)', maxWidth: '340px', textAlign: 'right' }}>
            {t('footer.note')}
          </p>
        </div>
      </div>
    </footer>
  )
}
