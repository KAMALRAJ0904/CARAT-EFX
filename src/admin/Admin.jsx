import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp, ArrowDown, Pencil, Trash2, Plus, Star, Eye, EyeOff, LogOut } from 'lucide-react'
import { useSite, setState, uid, resetAll, updateSetting, readImage } from '../lib/store'
import { CATEGORIES } from '../data/seed'

const PASS = import.meta.env.VITE_ADMIN_PASSWORD || 'change-me'
const F = ({ label, children }) => <label className="f"><span>{label}</span>{children}</label>
const move = (arr, i, d) => { const a = [...arr], j = i + d; if (j < 0 || j >= a.length) return a;[a[i], a[j]] = [a[j], a[i]]; return a }

function Img({ label, value, onChange, max, type }) {
  return (
    <F label={label}>
      <div className="imgin">
        {value && <img src={value} alt="" />}
        <input placeholder="Paste an image URL" value={value?.startsWith('data:') ? '' : value || ''} onChange={(e) => onChange(e.target.value)} />
        <input type="file" accept="image/*" onChange={async (e) => e.target.files[0] && onChange(await readImage(e.target.files[0], max, type))} />
        {value && <button type="button" className="sm" onClick={() => onChange('')}>Remove image</button>}
      </div>
    </F>
  )
}

function Projects() {
  const { projects } = useSite()
  const [ed, setEd] = useState(null)
  const save = () => { setState((s) => ({ ...s, projects: s.projects.some((p) => p.id === ed.id) ? s.projects.map((p) => (p.id === ed.id ? ed : p)) : [...s.projects, ed] })); setEd(null) }
  const del = (p) => window.confirm(`Delete “${p.title}”? This cannot be undone.`) && setState((s) => ({ ...s, projects: s.projects.filter((x) => x.id !== p.id) }))
  const set = (k) => (e) => setEd({ ...ed, [k]: e.target.value })
  if (ed) return (
    <form className="panel" onSubmit={(e) => { e.preventDefault(); save() }}>
      <h2>{projects.some((p) => p.id === ed.id) ? 'Edit project' : 'New project'}</h2>
      <F label="Title"><input required value={ed.title} onChange={set('title')} /></F>
      <F label="Category"><select value={ed.category} onChange={set('category')}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></F>
      <F label="Description"><textarea rows="3" value={ed.description} onChange={set('description')} /></F>
      <F label="Video URL (MP4, YouTube or Vimeo)"><input value={ed.videoUrl} onChange={set('videoUrl')} /></F>
      <F label="Software used"><input value={ed.software} onChange={set('software')} /></F>
      <Img label="Thumbnail" value={ed.thumbnail} onChange={(v) => setEd({ ...ed, thumbnail: v })} max={900} />
      <label className="chk"><input type="checkbox" checked={ed.featured} onChange={(e) => setEd({ ...ed, featured: e.target.checked })} /> Featured (shown larger)</label>
      <div className="row"><button className="btn">Save project</button><button type="button" className="btn ghost" onClick={() => setEd(null)}>Cancel</button></div>
    </form>
  )
  return (
    <div>
      <div className="bar"><h2>Projects</h2><button className="btn" onClick={() => setEd({ id: uid(), title: '', category: CATEGORIES[0], description: '', videoUrl: '', software: '', thumbnail: '', featured: false })}><Plus size={16} /> Add project</button></div>
      {projects.length === 0 && <p className="muted">No projects yet. Add your first one.</p>}
      {projects.map((p, i) => (
        <div className="item" key={p.id}>
          <div className="t">{p.thumbnail ? <img src={p.thumbnail} alt="" /> : <div className="ph" />}</div>
          <div className="grow"><b>{p.title}</b><br /><span className="muted">{p.category}</span></div>
          <button className="sm" aria-label="Move up" onClick={() => setState((s) => ({ ...s, projects: move(s.projects, i, -1) }))}><ArrowUp size={16} /></button>
          <button className="sm" aria-label="Move down" onClick={() => setState((s) => ({ ...s, projects: move(s.projects, i, 1) }))}><ArrowDown size={16} /></button>
          <button className={'sm' + (p.featured ? ' on' : '')} aria-label="Toggle featured" onClick={() => setState((s) => ({ ...s, projects: s.projects.map((x) => (x.id === p.id ? { ...x, featured: !x.featured } : x)) }))}><Star size={16} /></button>
          <button className="sm" aria-label="Edit" onClick={() => setEd({ ...p })}><Pencil size={16} /></button>
          <button className="sm" aria-label="Delete" onClick={() => del(p)}><Trash2 size={16} /></button>
        </div>
      ))}
    </div>
  )
}

function Pricing() {
  const { services } = useSite()
  const [ed, setEd] = useState(null)
  const save = () => { const x = { ...ed, price: Number(ed.price) || 0, features: ed.featuresText.split('\n').map((t) => t.trim()).filter(Boolean) }; delete x.featuresText; setState((s) => ({ ...s, services: s.services.some((p) => p.id === x.id) ? s.services.map((p) => (p.id === x.id ? x : p)) : [...s.services, x] })); setEd(null) }
  const del = (p) => window.confirm(`Delete “${p.title}”? This cannot be undone.`) && setState((s) => ({ ...s, services: s.services.filter((x) => x.id !== p.id) }))
  const set = (k) => (e) => setEd({ ...ed, [k]: e.target.value })
  if (ed) return (
    <form className="panel" onSubmit={(e) => { e.preventDefault(); save() }}>
      <h2>{services.some((p) => p.id === ed.id) ? 'Edit service' : 'New service'}</h2>
      <F label="Service title"><input required value={ed.title} onChange={set('title')} /></F>
      <div className="two"><F label="Price (₹)"><input type="number" min="0" required value={ed.price} onChange={set('price')} /></F><F label="Price unit"><input value={ed.unit} onChange={set('unit')} placeholder="per project" /></F></div>
      <F label="Description"><textarea rows="2" value={ed.description} onChange={set('description')} /></F>
      <F label="Features (one per line)"><textarea rows="5" value={ed.featuresText} onChange={set('featuresText')} /></F>
      <div className="two"><F label="Delivery time"><input value={ed.delivery} onChange={set('delivery')} /></F><F label="Revisions"><input value={ed.revisions} onChange={set('revisions')} /></F></div>
      <label className="chk"><input type="checkbox" checked={ed.visible} onChange={(e) => setEd({ ...ed, visible: e.target.checked })} /> Visible on website</label>
      <div className="row"><button className="btn">Save service</button><button type="button" className="btn ghost" onClick={() => setEd(null)}>Cancel</button></div>
    </form>
  )
  return (
    <div>
      <div className="bar"><h2>Services and pricing</h2><button className="btn" onClick={() => setEd({ id: uid(), title: '', price: 0, unit: 'per project', description: '', featuresText: '', delivery: '', revisions: '', visible: true })}><Plus size={16} /> Add service</button></div>
      {services.map((p, i) => (
        <div className="item" key={p.id}>
          <div className="grow"><b>{p.title}</b><br /><span className="muted">₹{Number(p.price).toLocaleString('en-IN')} {p.unit} {p.visible ? '' : '(hidden)'}</span></div>
          <button className="sm" aria-label="Move up" onClick={() => setState((s) => ({ ...s, services: move(s.services, i, -1) }))}><ArrowUp size={16} /></button>
          <button className="sm" aria-label="Move down" onClick={() => setState((s) => ({ ...s, services: move(s.services, i, 1) }))}><ArrowDown size={16} /></button>
          <button className="sm" aria-label="Toggle visibility" onClick={() => setState((s) => ({ ...s, services: s.services.map((x) => (x.id === p.id ? { ...x, visible: !x.visible } : x)) }))}>{p.visible ? <Eye size={16} /> : <EyeOff size={16} />}</button>
          <button className="sm" aria-label="Edit" onClick={() => setEd({ ...p, featuresText: p.features.join('\n') })}><Pencil size={16} /></button>
          <button className="sm" aria-label="Delete" onClick={() => del(p)}><Trash2 size={16} /></button>
        </div>
      ))}
    </div>
  )
}

function Site() {
  const { settings: s } = useSite()
  const T = (k, label, rows) => <F label={label}>{rows ? <textarea rows={rows} value={s[k]} onChange={(e) => updateSetting(k, e.target.value)} /> : <input value={s[k]} onChange={(e) => updateSetting(k, e.target.value)} />}</F>
  const backup = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(JSON.parse(localStorage.getItem('carat-efx-v1')), null, 2)], { type: 'application/json' })); a.download = 'carat-efx-backup.json'; a.click() }
  const restore = async (e) => { try { const d = JSON.parse(await e.target.files[0].text()); if (!d.settings || !d.projects || !d.services) throw 0; setState(() => d) } catch { alert('That file is not a CARAT EFX backup.') } }
  return (
    <div className="panel">
      <h2>Website settings</h2>
      <p className="muted">Changes save automatically.</p>
      {T('heroHeading', 'Hero heading')}{T('intro', 'Introduction', 3)}
      <label className="chk"><input type="checkbox" checked={s.available} onChange={(e) => updateSetting('available', e.target.checked)} /> Available for new work</label>
      {T('availableText', 'Availability message')}
      {T('logoText', 'Logo text')}
      <Img label="Logo image (optional, replaces logo text)" value={s.logoImage} onChange={(v) => updateSetting('logoImage', v)} max={400} type="image/png" />
      <Img label="Hero poster image" value={s.heroPoster} onChange={(v) => updateSetting('heroPoster', v)} max={1800} />
      {T('heroVideo', 'Hero background video URL (short, small MP4)')}
      {T('showreelUrl', 'Showreel video URL (MP4, YouTube or Vimeo)')}
      <Img label="Showreel poster" value={s.showreelPoster} onChange={(v) => updateSetting('showreelPoster', v)} max={1600} />
      <Img label="Profile image" value={s.profileImage} onChange={(v) => updateSetting('profileImage', v)} max={1000} />
      {T('about', 'About introduction', 3)}{T('philosophy', 'Editing philosophy', 3)}{T('skills', 'Skills (one per line)', 5)}{T('software', 'Software (one per line)', 4)}
      {T('instagram', 'Instagram URL')}{T('whatsapp', 'WhatsApp number (digits with country code)')}{T('email', 'Email address')}
      <h2>Backup</h2>
      <p className="muted">Content lives in this browser. Download a backup before clearing browser data or switching device.</p>
      <div className="row"><button className="btn ghost" onClick={backup}>Download backup</button><label className="btn ghost">Restore backup<input hidden type="file" accept="application/json" onChange={restore} /></label><button className="btn ghost" onClick={() => window.confirm('Reset all content to the sample data?') && resetAll()}>Reset to sample data</button></div>
    </div>
  )
}

export default function Admin() {
  const [ok, setOk] = useState(sessionStorage.getItem('carat-admin') === '1')
  const [pw, setPw] = useState(''), [err, setErr] = useState(false), [tab, setTab] = useState('projects')
  if (!ok) return (
    <main className="login">
      <form onSubmit={(e) => { e.preventDefault(); if (pw === PASS) { sessionStorage.setItem('carat-admin', '1'); setOk(true) } else setErr(true) }}>
        <h1>Admin</h1>
        <F label="Password"><input type="password" autoFocus value={pw} onChange={(e) => { setPw(e.target.value); setErr(false) }} /></F>
        {err && <p className="err" role="alert">Wrong password. Check VITE_ADMIN_PASSWORD in your .env file.</p>}
        <button className="btn">Sign in</button> <Link to="/" className="muted">Back to site</Link>
      </form>
    </main>
  )
  return (
    <div className="admin">
      <aside>
        <b className="logo">CARAT EFX</b>
        {[['projects', 'Projects'], ['pricing', 'Pricing'], ['site', 'Website']].map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}
        <Link to="/">View site</Link>
        <button onClick={() => { sessionStorage.removeItem('carat-admin'); setOk(false) }}><LogOut size={14} /> Sign out</button>
      </aside>
      <section>{tab === 'projects' ? <Projects /> : tab === 'pricing' ? <Pricing /> : <Site />}</section>
    </div>
  )
}
