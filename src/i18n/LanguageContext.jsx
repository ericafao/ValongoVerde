import { createContext, useContext, useState, useEffect } from 'react'
import pt from './pt'
import en from './en'

const translations = { pt, en }

const LanguageContext = createContext(null)

function detectLanguage() {
  const saved = localStorage.getItem('vv-lang')
  if (saved === 'pt' || saved === 'en') return saved
  const browser = navigator.language?.toLowerCase() || ''
  return browser.startsWith('pt') ? 'pt' : 'en'
}

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState(detectLanguage)

  useEffect(() => {
    localStorage.setItem('vv-lang', locale)
    document.documentElement.lang = locale
    const dict = translations[locale]
    document.title = dict['meta.title']
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', dict['meta.description'])
  }, [locale])

  const t = (key) => translations[locale]?.[key] ?? key

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
