import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useMunicipality } from '../context/MunicipalityContext'
import { municipalities } from '../data/municipalities/index'
import MunicipalityBar from './MunicipalityBar'

const LeafIcon = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M16 3C16 3 5 9 5 19C5 25.075 9.925 30 16 30C22.075 30 27 25.075 27 19C27 9 16 3 16 3Z" fill="#1a6b3c"/>
    <path d="M16 7C16 7 11 19 16 27" stroke="#34a85a" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    <path d="M16 15C13.5 11 8.5 10 8.5 10C8.5 10 11 15.5 16 17" fill="#34a85a" opacity="0.75"/>
    <path d="M16 15C18.5 11 23.5 10 23.5 10C23.5 10 21 15.5 16 17" fill="#34a85a" opacity="0.75"/>
  </svg>
)

export default function Header() {
  const { locale, setLocale, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { href: '#parks', label: t('nav.parks') },
    { href: '#trails', label: t('nav.trails') },
    { href: '#routes', label: t('nav.routes') },
    { href: '#map', label: t('nav.map') },
  ]

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'shadow-sm'
        : ''
    }`}>
      {/* Main header bar */}
      <div
        className="transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.72)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: scrolled ? '1px solid rgba(210,210,215,0.6)' : '1px solid rgba(210,210,215,0.3)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a
              href="#"
              onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              className="flex items-center gap-2.5 group"
              aria-label="Valongo Verde — voltar ao topo"
            >
              <LeafIcon />
              <span
                className="text-xl text-vv-green"
                style={{ fontFamily: '"DM Serif Display", Georgia, serif', letterSpacing: '-0.01em' }}
              >
                Valongo Verde
              </span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Navegação principal">
              {navLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={e => handleNavClick(e, link.href)}
                  className="px-4 py-2 text-sm font-medium text-vv-muted hover:text-vv-text rounded-full transition-colors duration-150 hover:bg-black/5"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right: lang + mobile */}
            <div className="flex items-center gap-3">
              {/* Language selector */}
              <div
                className="flex items-center rounded-full p-0.5 text-sm font-medium"
                style={{ background: 'rgba(0,0,0,0.06)' }}
                role="group"
                aria-label="Selecionar idioma"
              >
                {(['pt', 'en']).map(lang => (
                  <button
                    key={lang}
                    onClick={() => setLocale(lang)}
                    aria-pressed={locale === lang}
                    aria-label={lang === 'pt' ? 'Português' : 'English'}
                    className={`px-3 py-1 rounded-full transition-all duration-150 uppercase tracking-wide text-xs font-semibold ${
                      locale === lang
                        ? 'bg-white text-vv-green shadow-sm'
                        : 'text-vv-muted hover:text-vv-text'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              {/* Mobile hamburger */}
              <button
                className="md:hidden p-2 rounded-full hover:bg-black/5 transition-colors"
                onClick={() => setMobileOpen(v => !v)}
                aria-label={mobileOpen ? t('menu.close') : t('menu.open')}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={20} className="text-vv-text" /> : <Menu size={20} className="text-vv-text" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Municipality bar */}
      <MunicipalityBar />

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 top-0 z-40"
          style={{ background: 'rgba(0,0,0,0.3)' }}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        >
          <div
            className="absolute right-0 top-0 h-full w-72 flex flex-col pt-20 px-6 pb-8 gap-2"
            style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(20px)' }}
            onClick={e => e.stopPropagation()}
          >
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={e => handleNavClick(e, link.href)}
                className="px-4 py-3 text-base font-medium text-vv-text rounded-xl hover:bg-vv-green/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
