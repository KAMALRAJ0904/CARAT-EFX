import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Maximize, X, Instagram, MessageCircle, Mail, Check } from 'lucide-react'
import { embedUrl } from '../lib/store'
import { CATEGORIES } from '../data/seed'
import { useMagnet, reduced } from '../lib/motion'

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const lines = (t = '') => t.split('\n').map((x) => x.trim()).filter(Boolean)
const Thumb = ({ src, alt }) => src ? <img src={src} alt={alt} loading="lazy" decoding="async" /> : <div className="ph" aria-hidden="true" />
const Magnet = ({ className = 'btn', ...p }) => { const r = useMagnet(); return <button ref={r} className={className} {...p} /> }

export function Hero({ s }) {
  return (
    <header id="home" className="hero">
      <div className="hero-bg">
        {s.heroPoster && <img src={s.heroPoster} alt="" />}
        {s.heroVideo && !reduced() && <video src={s.heroVideo} poster={s.heroPoster || undefined} autoPlay muted loop playsInline preload="metadata" />}
      </div>
      <div className="grain" aria-hidden="true" />
      <div className="hero-in">
        <p className={'status ' + (s.available ? 'on' : '')}><i /> {s.available ? s.availableText : 'Booked at the moment'}</p>
        <h1>{s.heroHeading}</h1>
        <p className="lead">{s.intro}</p>
        <div className="row">
          <Magnet onClick={() => go('work')}>Explore my work</Magnet>
          <Magnet className="btn ghost" onClick={() => go('contact')}>Contact</Magnet>
        </div>
      </div>
    </header>
  )
}

export function Showreel({ s }) {
  const box = useRef(null), vid = useRef(null)
  const [playing, setPlaying] = useState(false), [p, setP] = useState(0)
  const e = embedUrl(s.showreelUrl)
  const toggle = () => { const v = vid.current; if (!v) return; v.paused ? v.play() : v.pause() }
  return (
    <section id="showreel" className="sec">
      <h2 data-reveal>Showreel</h2>
      <div className="player" ref={box} data-reveal>
        {e.iframe ? <iframe src={e.iframe} title="Showreel" loading="lazy" allow="fullscreen; picture-in-picture" allowFullScreen /> : (
          <>
            <video ref={vid} src={e.video} poster={s.showreelPoster || undefined} preload="none" playsInline onClick={toggle}
              onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={(ev) => setP(ev.target.currentTime / (ev.target.duration || 1))} />
            <div className="ctrl">
              <button onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>{playing ? <Pause /> : <Play />}</button>
              <input type="range" min="0" max="1" step="0.001" value={p} aria-label="Seek" onChange={(ev) => { const v = vid.current; if (v.duration) v.currentTime = ev.target.value * v.duration }} />
              <button aria-label="Full screen" onClick={() => (document.fullscreenElement ? document.exitFullscreen() : box.current.requestFullscreen?.())}><Maximize /></button>
            </div>
            {!playing && <button className="bigplay" onClick={toggle} aria-label="Play showreel"><Play /></button>}
          </>
        )}
      </div>
    </section>
  )
}

export function Work({ projects }) {
  const [cat, setCat] = useState('All'), [open, setOpen] = useState(null)
  const list = projects.filter((p) => cat === 'All' || p.category === cat)
  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [open])
  const e = open && embedUrl(open.videoUrl)
  return (
    <section id="work" className="sec">
      <h2 data-reveal>Selected work</h2>
      <div className="chips" data-reveal>{['All', ...CATEGORIES].map((c) => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      {list.length === 0 && <p className="muted">No projects in this category yet.</p>}
      <div className="grid">
        {list.map((p) => (
          <button key={p.id} className={'card' + (p.featured ? ' wide' : '')} onClick={() => setOpen(p)} data-hover>
            <div className="thumb"><Thumb src={p.thumbnail} alt={p.title} /><span className="view">View project</span></div>
            <h3>{p.title}</h3><p className="muted">{p.category}</p>
          </button>
        ))}
      </div>
      {open && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <div className="modal-in" onClick={(ev) => ev.stopPropagation()}>
            <button className="x" aria-label="Close" onClick={() => setOpen(null)}><X /></button>
            <div className="mv">{e.iframe ? <iframe src={e.iframe} title={open.title} allowFullScreen /> : <video src={e.video} poster={open.thumbnail || undefined} controls playsInline autoPlay />}</div>
            <div className="mt"><h3>{open.title}</h3><p className="muted">{open.category}</p><p>{open.description}</p><p className="muted">Made with {open.software}</p></div>
          </div>
        </div>
      )}
    </section>
  )
}

export function Services({ services }) {
  const enquire = (t) => { window.dispatchEvent(new CustomEvent('enquire', { detail: t })); go('contact') }
  return (
    <section id="services" className="sec">
      <h2 data-reveal>Services and pricing</h2>
      <div className="prices">
        {services.filter((x) => x.visible).map((x) => (
          <article key={x.id} className="price" data-reveal>
            <h3>{x.title}</h3>
            <p className="amt">₹{Number(x.price).toLocaleString('en-IN')} <small>{x.unit}</small></p>
            <p className="muted">{x.description}</p>
            <ul>{x.features.map((f) => <li key={f}><Check size={16} />{f}</li>)}</ul>
            <p className="muted">Delivery: {x.delivery}<br />{x.revisions}</p>
            <Magnet className="btn ghost" onClick={() => enquire(x.title)}>Order this</Magnet>
          </article>
        ))}
      </div>
    </section>
  )
}

export function About({ s }) {
  return (
    <section id="about" className="sec about">
      <div className="pic">{s.profileImage ? <img src={s.profileImage} alt="Kamalraj" loading="lazy" /> : <div className="ph" role="img" aria-label="Profile image placeholder" />}</div>
      <div>
        <h2 data-reveal>About Kamalraj</h2>
        <p className="lead" data-reveal>{s.about}</p>
        <p data-reveal>{s.philosophy}</p>
        <div className="two" data-reveal>
          <div><h3>Skills</h3><ul>{lines(s.skills).map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div><h3>Software</h3><ul>{lines(s.software).map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </div>
    </section>
  )
}

export function Contact({ s, services }) {
  const [f, setF] = useState({ name: '', email: '', service: '', message: '' })
  useEffect(() => { const h = (e) => setF((o) => ({ ...o, service: e.detail })); window.addEventListener('enquire', h); return () => window.removeEventListener('enquire', h) }, [])
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const text = `Hi, I'm ${f.name}${f.service ? ` and I'm interested in ${f.service}` : ''}.\n\n${f.message}\n\nReply to: ${f.email}`
  const ok = f.name && f.email && f.message
  const mail = () => { window.location.href = `mailto:${s.email}?subject=${encodeURIComponent('Project enquiry: ' + (f.service || 'General'))}&body=${encodeURIComponent(text)}` }
  const wa = () => window.open(`https://wa.me/${s.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  return (
    <section id="contact" className="sec contact">
      <div>
        <h2 data-reveal>Let’s make something</h2>
        <p className="lead" data-reveal>Tell me about your project. I reply within a day.</p>
        <ul className="links" data-reveal>
          <li><a href={s.instagram} target="_blank" rel="noopener noreferrer"><Instagram /> Instagram</a></li>
          <li><a href={`https://wa.me/${s.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer"><MessageCircle /> WhatsApp</a></li>
          <li><a href={`mailto:${s.email}`}><Mail /> {s.email}</a></li>
        </ul>
      </div>
      <form className="form" onSubmit={(e) => e.preventDefault()} data-reveal>
        <label>Name<input value={f.name} onChange={set('name')} autoComplete="name" required /></label>
        <label>Email<input type="email" value={f.email} onChange={set('email')} autoComplete="email" required /></label>
        <label>Service<select value={f.service} onChange={set('service')}><option value="">Not sure yet</option>{services.filter((x) => x.visible).map((x) => <option key={x.id}>{x.title}</option>)}</select></label>
        <label>Project details<textarea rows="5" value={f.message} onChange={set('message')} required /></label>
        <div className="row"><button className="btn" disabled={!ok} onClick={mail}>Send by email</button><button className="btn ghost" disabled={!ok} onClick={wa}>Send on WhatsApp</button></div>
      </form>
    </section>
  )
}
