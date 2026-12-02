const PATH = 'M8 36 C 70 16, 150 46, 220 26 S 350 12, 392 30'

/** Hand-painted neon-orange brush stroke (SVG turbulence + glow). */
export function Brush({ variant = 0 }: { variant?: number }) {
  const d = variant === 1 ? 'M8 34 C 80 14, 160 48, 230 24 S 355 16, 392 32' : variant === 2 ? 'M8 38 C 60 14, 140 50, 210 24 S 350 14, 392 32' : PATH
  return (
    <svg className="brush" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
      <path className="draw" pathLength={100} d={d} />
    </svg>
  )
}

/** A word with a brush stroke behind it. */
export function Mark({ children }: { children: React.ReactNode }) {
  return (
    <mark className="wm">
      {children}
      <svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
        <path className="draw" pathLength={100} d={PATH} />
      </svg>
    </mark>
  )
}
