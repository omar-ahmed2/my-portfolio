import { Brush, Mark } from '../components/Brush'
import { Icon } from '../components/Icon'
import { MINI_ROWS, STACK, type Dict, type Lang } from '../data/content'

export function Home({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <section id="home">
      <div className="hero">
        <span className="ast" style={{ top: '14%', insetInlineEnd: '6%', fontSize: 90 }}>
          ✳
        </span>
        <span className="orb o1" style={{ top: '22%', insetInlineStart: '8%' }} />
        <span className="orb o2" style={{ bottom: '18%', insetInlineEnd: '14%' }} />
        <p className="eyebrow">{t.eyebrow}</p>
        <h1 className="hero-name">
          <span>{t.name1}</span>{' '}
          <span className="hl">
            <span>{t.name2}</span>
            <Brush />
          </span>
        </h1>
        <p className="hero-sub">
          {t.subPre} <b>{t.subBold}</b> {t.subMid} <Mark>{t.subMark}</Mark> {t.subPost}
        </p>
        <div className="hero-cta">
          <a className="btn solid" href="#work">
            {t.cta1}
          </a>
          <a className="btn ghost" href="#contact">
            {t.cta2}
          </a>
        </div>
      </div>

      <div className="strip stat reveal">
        <div className="stat-num">
          <sup>+</sup>5,000
        </div>
        <p className="stat-txt">
          {t.statPre}
          <b>{t.statBold}</b> {t.statPost}
        </p>
      </div>

      <div className="strip reveal">
        <p className="role-line">
          <span className="at">{t.roleLabel}</span>
          <br />
          CTO <span className="at">@</span> <span className="lime">ELKAWERA</span>
        </p>
        <p className="stat-txt">{t.roleDesc}</p>
      </div>

      <div className="strip reveal">
        <p className="stack-cap">{t.stackCap}</p>
        <div className="stack-wall">
          {STACK.map((s, i) => (
            <span key={s.name} className="contents">
              <span className="st">
                <Icon name={s.icon} />
                {s.name}
              </span>
              {i < STACK.length - 1 && <span className="st-sep">✦</span>}
            </span>
          ))}
        </div>
      </div>

      <div className="strip reveal">
        <p className="stack-cap">{t.expCap}</p>
        {MINI_ROWS.map((r, i) => (
          <div className="mini-row" key={i}>
            <span className="mini-ico">
              <Icon name={r.icon} />
            </span>
            <div className="mini-main">
              <b>{r.title[lang]}</b>
              <span>{r.sub[lang]}</span>
            </div>
            <span className="mini-when">{r.when[lang]}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
