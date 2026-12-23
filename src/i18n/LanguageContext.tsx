import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { useLocalStorage } from '../lib/useLocalStorage'
import { dictionary, type DictionaryKey } from './dictionary'
import type { Bi } from '../lib/types'

export type Lang = 'ja' | 'en'

interface LanguageState {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  t: (key: DictionaryKey) => string
  pick: (text: Bi) => string
}

const LanguageCtx = createContext<LanguageState | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useLocalStorage<Lang>('portfolio.lang', 'ja')

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = lang === 'ja' ? 'Junto Murai | ポートフォリオ' : 'Junto Murai | Creative Portfolio'
  }, [lang])

  const value = useMemo<LanguageState>(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang((l) => (l === 'ja' ? 'en' : 'ja')),
      t: (key) => dictionary[key][lang],
      pick: (text) => text[lang],
    }),
    [lang, setLang],
  )

  return <LanguageCtx.Provider value={value}>{children}</LanguageCtx.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageCtx)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
