import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { municipalities } from '../data/municipalities/index'

// Compute stats dynamically from all data
function computeStats() {
  return municipalities.reduce(
    (acc, m) => ({
      greenSpaces: acc.greenSpaces + m.places.length,
      trails: acc.trails + m.trails.length,
      routes: acc.routes + m.routes.length,
      count: municipalities.length,
    }),
    { greenSpaces: 0, trails: 0, routes: 0, count: 0 }
  )
}

// CSS-animated floating leaf particle
const LEAF_PATHS = [
  'M8 0C8 0 0 4 0 10C0 13.3 2.7 16 6 16C9.3 16 12 13.3 12 10C12 4 8 0 8 0Z',
  'M6 0C6 0 0 5 0 9C0 11.8 2.2 14 5 14C7.8 14 10 11.8 10 9C10 5 6 0 6 0Z',
  'M7 0C7 0 1 4 1 9C1 12 3.2 14.5 6 14.5C8.8 14.5 11 12 11 9C11 4 7 0 7 0Z',
]

function Leaf({ style, pathD }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      style={style}
      className="absolute pointer-events-none"
      aria-hidden="true"
    >
      <path d={pathD} fill="rgba(52,168,90,0.6)" />
      <line x1="8" y1="2" x2="8" y2="14" stroke="rgba(52,168,90,0.9)" strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  )
}

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  size: 12 + Math.random() * 20,
  left: `${5 + Math.random() * 90}%`,
  duration: `${6 + Math.random() * 10}s`,
  delay: `${Math.random() * 8}s`,
  pathD: LEAF_PATHS[i % LEAF_PATHS.length],
  amplitude: 30 + Math.random() * 50,
  startY: `${10 + Math.random() * 80}%`,
}))

function useCountUp(target, duration = 1200, start = false) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!start || target === 0) return
    let startTime = null
    const step = timestamp => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setValue(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return value
}

export default function Hero() {
  const { t } = useLanguage()
  const stats = computeStats()
  const [visible, setVisible] = useState(false)
  const heroRef = useRef(null)
  const parallaxRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (!parallaxRef.current) return
      const offset = window.scrollY * 0.15
      parallaxRef.current.style.transform = `translateY(${Math.min(offset, window.innerHeight * 0.2)}px)`
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const gsCount = useCountUp(stats.greenSpaces, 900, visible)
  const trailsCount = useCountUp(stats.trails, 900, visible)
  const routesCount = useCountUp(stats.routes, 900, visible)

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={heroRef}
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: '100svh' }}
      aria-label={t('hero.title')}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(160deg, #0a2e1a 0%, #0f3d22 30%, #0d2d1d 60%, #080f0c 100%)',
          }}
        />
        {/* Subtle radial glow */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(26,107,60,0.35) 0%, transparent 70%)',
          }}
        />
        {/* Grain texture overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px',
          }}
        />
      </div>

      {/* Leaf particles */}
      <div ref={parallaxRef} className="absolute inset-0 overflow-hidden">
        {PARTICLES.map(p => (
          <Leaf
            key={p.id}
            pathD={p.pathD}
            style={{
              width: p.size,
              height: p.size,
              left: p.left,
              top: p.startY,
              animation: `leafFloat ${p.duration} ease-in-out infinite ${p.delay}`,
              opacity: 0,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes leafFloat {
          0%   { transform: translateY(0) rotate(0deg) scale(1);   opacity: 0; }
          10%  { opacity: 0.7; }
          50%  { transform: translateY(-40px) rotate(25deg) scale(1.05); opacity: 0.5; }
          90%  { opacity: 0.5; }
          100% { transform: translateY(0) rotate(0deg) scale(1);   opacity: 0; }
        }
      `}</style>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-xs font-semibold uppercase tracking-widest transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            background: 'rgba(52,168,90,0.2)',
            border: '1px solid rgba(52,168,90,0.35)',
            color: '#6ee69e',
            transitionDelay: '0ms',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-vv-accent animate-pulse"
          />
          {municipalities.length} {t('hero.stat.municipalities')}
        </div>

        {/* Title */}
        <h1
          className={`text-white mb-6 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{
            fontFamily: '"DM Serif Display", Georgia, serif',
            fontSize: 'clamp(40px, 8vw, 80px)',
            lineHeight: 1.0,
            letterSpacing: '-0.025em',
            transitionDelay: '100ms',
            whiteSpace: 'pre-line',
          }}
        >
          {t('hero.title')}
        </h1>

        {/* Subtitle */}
        <p
          className={`text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{
            color: 'rgba(255,255,255,0.65)',
            transitionDelay: '200ms',
          }}
        >
          {t('hero.subtitle')}
        </p>

        {/* CTA buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-3 mb-16 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '300ms' }}
        >
          <button
            onClick={() => scrollTo('parks')}
            className="px-8 py-3.5 rounded-full font-semibold text-white transition-all duration-200 hover:scale-105 active:scale-95 hover:brightness-110"
            style={{ background: '#1a6b3c', fontSize: '15px', letterSpacing: '-0.01em' }}
            aria-label={t('hero.ctaParks')}
          >
            {t('hero.ctaParks')}
          </button>
          <button
            onClick={() => scrollTo('trails')}
            className="px-8 py-3.5 rounded-full font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: 'rgba(255,255,255,0.9)',
              fontSize: '15px',
              backdropFilter: 'blur(8px)',
            }}
            aria-label={t('hero.ctaTrails')}
          >
            {t('hero.ctaTrails')}
          </button>
        </div>

        {/* Stats */}
        <div
          className={`flex items-center justify-center gap-6 sm:gap-10 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          {[
            { value: gsCount, suffix: '+', label: t('hero.stat.greenSpaces') },
            { value: trailsCount, suffix: '', label: t('hero.stat.trails') },
            { value: routesCount, suffix: '', label: t('hero.stat.routes') },
            { value: municipalities.length, suffix: '', label: t('hero.stat.municipalities') },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div
                className="text-3xl sm:text-4xl font-bold text-white mb-0.5"
                style={{ fontFamily: '"DM Serif Display", Georgia, serif', letterSpacing: '-0.02em' }}
              >
                {stat.value}{stat.suffix}
              </div>
              <div className="text-xs font-medium uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-700 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '600ms' }}
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)' }}>
            scroll
          </span>
          <div
            className="w-px h-8"
            style={{
              background: 'linear-gradient(to bottom, rgba(255,255,255,0.35), transparent)',
              animation: 'pulse 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-12 sm:h-16"
        >
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="#f5f5f7"
          />
        </svg>
      </div>
    </section>
  )
}
