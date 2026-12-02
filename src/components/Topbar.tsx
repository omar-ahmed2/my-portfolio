import type { Dict } from '../data/content'

interface Props {
  t: Dict
  lang: string
  theme: string
  onToggleLang: () => void
  onToggleTheme: () => void
}

export function Topbar({ t, lang, theme, onToggleLang, onToggleTheme }: Props) {
  return (
    <header className="topbar">
      <a className="logo" href="#home">
        {t.logo}
        <b>.</b>
      </a>
      <nav className="nav">
        <a href="#home">{t.nav[0]}</a>
        <a href="#work">{t.nav[1]}</a>
        <a href="#experience">{t.nav[2]}</a>
        <a href="#contact">{t.nav[3]}</a>
      </nav>
      <div className="toggles">
        <button className="tbtn" onClick={onToggleLang} aria-label="language">
          {lang === 'ar' ? 'EN' : 'ع'}
        </button>
        <button className="tbtn" onClick={onToggleTheme} aria-label="theme">
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </div>
    </header>
  )
}
