import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import * as en from '../data/content.en.js'
import * as pt from '../data/content.pt.js'
import { ui } from './ui.js'

const STORAGE_KEY = 'lang'
const contents = { en, pt }

const LanguageContext = createContext(null)

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'pt') return saved
  } catch {
    /* localStorage indisponível */
  }
  return 'en' // idioma padrão
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = ui[lang].documentTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui[lang].metaDescription)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignora */
    }
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t: ui[lang], content: contents[lang] }), [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLang = () => useContext(LanguageContext)
