import { Icon } from '../components/Icon'
import { SectionHead } from '../components/SectionHead'
import { AWARDS, EDU, XP, type Dict, type Lang, type EaRow } from '../data/content'

function EaBlock({ icon, title, rows, lang }: { icon: string; title: string; rows: EaRow[]; lang: Lang }) {
  return (
    <div className="ea reveal">
      <h3>
        <Icon name={icon} />
        <span>{title}</span>
      </h3>
      {rows.map((r, i) => (
        <div className="ea-row" key={i}>
          <span className="yr">{r.year[lang]}</span>
          <b>{r.title[lang]}</b>
          <span>{r.sub[lang]}</span>
        </div>
      ))}
    </div>
  )
}

export function Experience({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <section id="experience">
      <SectionHead num="02" kicker={t.expKicker} title={t.expTitle} brushVariant={1} />
      {XP.map(x => (
        <div className="xrow reveal" key={x.co}>
          <span className="x-ico">
            <Icon name={x.icon} />
          </span>
          <div>
            <div className="x-co">{x.co}</div>
            <div className="x-role">{x.role[lang]}</div>
            <p className="x-desc">{x.desc[lang]}</p>
          </div>
          <span className="x-when">{x.whenBold ? <b>{x.when[lang]}</b> : x.when[lang]}</span>
        </div>
      ))}
      <div className="edu-awards">
        <EaBlock icon="graduation-cap" title={t.eduH} rows={EDU} lang={lang} />
        <EaBlock icon="award" title={t.awH} rows={AWARDS} lang={lang} />
      </div>
    </section>
  )
}
