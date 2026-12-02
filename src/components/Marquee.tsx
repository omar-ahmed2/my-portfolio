interface Props {
  items: string[]
}

export function Marquee({ items }: Props) {
  const row = [...items, ...items, ...items, ...items]
  return (
    <div className="marq">
      <div className="marq-in">
        {row.map((item, i) => (
          <span key={i} className="contents">
            <span>{item}</span>
            <span className="sep">✳</span>
          </span>
        ))}
      </div>
    </div>
  )
}
