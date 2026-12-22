'use client'

import { createContext, useContext, useEffect } from 'react'
import tr from '@/public/locales/tr.json'
import en from '@/public/locales/en.json'
import type { Lang } from '@/lib/site-data'

const dictionaries: Record<Lang, unknown> = { tr, en }

function translate(lang: Lang, path: string): string {
  const value = path
    .split('.')
    .reduce<unknown>((obj, key) => (obj as Record<string, unknown> | undefined)?.[key], dictionaries[lang])
  return typeof value === 'string' ? value : path
}

type LanguageContextType = {
  lang: Lang
  /** Bu sayfanın TR ve EN adresleri (dil değiştirici için) */
  alternates: Record<Lang, string>
  /** Teklif formunun adresi: form sayfadaysa '#iletisim', değilse ana sayfadaki form */
  quoteHref: string
  t: (path: string) => string
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({
  lang,
  alternates,
  quoteHref,
  children,
}: Omit<LanguageContextType, 't'> & { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, alternates, quoteHref, t: (path) => translate(lang, path) }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage, LanguageProvider içinde kullanılmalı')
  return ctx
}
