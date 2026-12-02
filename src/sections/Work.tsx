import { Icon } from '../components/Icon'
import { SectionHead } from '../components/SectionHead'
import { PROJECTS, type Dict, type Lang } from '../data/content'

export function Work({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <section id="work">
      <SectionHead num="01" kicker={t.workKicker} title={t.workTitle} />
      {PROJECTS.map(p => (
        <article className="wrow reveal" key={p.num}>
          <a className="wshot" href={p.url} target="_blank" rel="noopener">
            <img src={p.img} alt={p.name.en} loading="lazy" />
          </a>
          <div>
            <span className="w-num">
              {p.num} — {p.meta}
            </span>
            <h3 className="w-name">{p.name[lang]}</h3>
            <span className="w-role">{p.role[lang]}</span>
            <p className="w-desc">{p.desc[lang]}</p>
            <div className="w-tags">
              {p.tags.map(tag => (
                <span className="wt" key={tag.name}>
                  <Icon name={tag.icon} />
                  {tag.name}
                </span>
              ))}
            </div>
            <a className="w-link" href={p.url} target="_blank" rel="noopener">
              <span>{t.visit}</span>
              <Icon name="arrow-up-left" />
            </a>
          </div>
        </article>
      ))}
    </section>
  )
}
