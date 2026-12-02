import { Brush } from './Brush'

interface Props {
  num: string
  kicker: string
  title: string
  brushVariant?: number
}

export function SectionHead({ num, kicker, title, brushVariant = 0 }: Props) {
  return (
    <div className="sec-head">
      <div className="sec-num">{num}</div>
      <div>
        <p className="kick">{kicker}</p>
        <h2 className="sec-title">
          <span>{title}</span>
          <Brush variant={brushVariant} />
        </h2>
      </div>
    </div>
  )
}
