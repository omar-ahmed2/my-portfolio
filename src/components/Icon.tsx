import { ICONS } from '../data/icons'

interface Props {
  name: string
  className?: string
}

/** Inline SVG icon. Brand glyphs fill; Lucide glyphs stroke. */
export function Icon({ name, className = 'icf' }: Props) {
  const def = ICONS[name]
  if (!def) return null
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...(def.fill
        ? { fill: 'currentColor', stroke: 'none' }
        : { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const })}
      dangerouslySetInnerHTML={{ __html: def.body }}
    />
  )
}
