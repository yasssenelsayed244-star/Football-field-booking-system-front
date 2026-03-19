import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { createT, supportedLangs } from '../lib/i18n'

const LanguageContext = createContext(null)

function getInitialLang() {
  const saved = localStorage.getItem('lang')
  if (saved && supportedLangs.includes(saved)) return saved

  const navLang = navigator.language || ''
  if (navLang.toLowerCase().startsWith('ar')) return 'ar'

  return 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang)

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const value = useMemo(() => {
    const t = createT(lang)
    return { lang, setLang, t }
  }, [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

