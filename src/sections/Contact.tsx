import { useState } from 'react'
import { Brush } from '../components/Brush'
import { Icon } from '../components/Icon'
import { Marquee } from '../components/Marquee'
import { CONTACTS, WHATSAPP_NUMBER, type Dict, type Lang } from '../data/content'

export function Contact({ t, lang }: { t: Dict; lang: Lang }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    const txt = lang === 'ar' ? `رسالة من ${name} (${email}):\n${msg}` : `Message from ${name} (${email}):\n${msg}`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(txt)}`, '_blank')
  }

  return (
    <section id="contact">
      <Marquee items={t.marquee} />
      <div className="sec-head" style={{ marginTop: 80 }}>
        <div className="sec-num">03</div>
        <div>
          <p className="kick">{t.cKicker}</p>
          <h2 className="contact-big">
            <span>{t.cBig}</span>
            <Brush variant={2} />
          </h2>
        </div>
      </div>
      <p className="contact-sub">{t.cSub}</p>

      <div className="c-grid">
        <form className="c-form reveal" onSubmit={send}>
          <p className="c-form-title">{t.cfTitle}</p>
          <label className="cf">
            <span>{t.cfName}</span>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required />
          </label>
          <label className="cf">
            <span>{t.cfMail}</span>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </label>
          <label className="cf">
            <span>{t.cfMsg}</span>
            <textarea rows={4} value={msg} onChange={e => setMsg(e.target.value)} required />
          </label>
          <button className="btn solid c-send" type="submit">
            <Icon name="whatsapp" />
            <span>{t.cfSend}</span>
          </button>
        </form>

        <div className="c-links reveal">
          {CONTACTS.map(c => (
            <a className="c-link" href={c.url} key={c.handle} {...(c.external ? { target: '_blank', rel: 'noopener' } : {})}>
              <span className="c-l">
                <span className="c-ico">
                  <Icon name={c.icon} />
                </span>
                <span>
                  <span className="c-name">{c.name === '__mail__' ? t.cMailName : c.name}</span>
                  <br />
                  <span className="c-hdl">{c.handle}</span>
                </span>
              </span>
              <Icon name="arrow-up-left" className="icf c-arrow" />
            </a>
          ))}
        </div>
      </div>

      <footer>
        <span>
          <b>{t.footerName}</b> • {t.footerText}
        </span>
        <span>{t.footerFont}</span>
      </footer>
    </section>
  )
}
