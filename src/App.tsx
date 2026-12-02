import { Backdrop } from './components/Backdrop'
import { Topbar } from './components/Topbar'
import { Home } from './sections/Home'
import { Work } from './sections/Work'
import { Experience } from './sections/Experience'
import { Contact } from './sections/Contact'
import { useSite } from './hooks/useSite'
import { useAnimations } from './hooks/useAnimations'

/** SVG filter used by the brush strokes (rough hand-painted edge). */
function BrushFilter() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="brushF" x="-10%" y="-60%" width="120%" height="220%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={3} seed={7} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={7} />
        </filter>
      </defs>
    </svg>
  )
}

export default function App() {
  const { lang, theme, t, toggleLang, toggleTheme, snap, only } = useSite()
  useAnimations(snap, [lang, theme])

  return (
    <>
      <BrushFilter />
      <Backdrop />
      {!only && <Topbar t={t} lang={lang} theme={theme} onToggleLang={toggleLang} onToggleTheme={toggleTheme} />}
      <main>
        {(!only || only === 'home') && <Home t={t} lang={lang} />}
        {(!only || only === 'work') && <Work t={t} lang={lang} />}
        {(!only || only === 'experience') && <Experience t={t} lang={lang} />}
        {(!only || only === 'contact') && <Contact t={t} lang={lang} />}
      </main>
    </>
  )
}
