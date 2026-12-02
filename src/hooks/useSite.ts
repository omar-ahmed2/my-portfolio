import { useCallback, useEffect, useMemo, useState } from 'react'
import { T, type Dict, type Lang } from '../data/content'

export type Theme = 'dark' | 'light'
export type OnlySection = 'home' | 'work' | 'experience' | 'contact' | null

const q = new URLSearchParams(window.location.search)

export function useSite() {
  const [lang, setLang] = useState<Lang>(q.get('lang') === 'en' ? 'en' : 'ar')
  const [theme, setTheme] = useState<Theme>(q.get('theme') === 'light' ? 'light' : 'dark')
  const snap = q.has('snap')
  const only = (q.get('only') as OnlySection) ?? null

  const t: Dict = useMemo(() => T[lang], [lang])

  useEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = lang === 'ar' ? 'rtl' : 'ltr'
    html.dataset.theme = theme
    document.title = t.title
  }, [lang, theme, t])

  useEffect(() => {
    document.body.classList.toggle('snap', snap)
    if (only) document.body.classList.add(`only-${only}`)
    if (snap) document.documentElement.style.scrollBehavior = 'auto'
  }, [snap, only])

  const toggleLang = useCallback(() => setLang(l => (l === 'ar' ? 'en' : 'ar')), [])
  const toggleTheme = useCallback(() => setTheme(th => (th === 'dark' ? 'light' : 'dark')), [])

  return { lang, theme, t, toggleLang, toggleTheme, snap, only }
}
