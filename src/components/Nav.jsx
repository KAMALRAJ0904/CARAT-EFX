import { useState } from 'react'
import { Menu, X } from 'lucide-react'
const links = [['showreel', 'Showreel'], ['work', 'Work'], ['services', 'Services'], ['about', 'About'], ['contact', 'Contact']]
export default function Nav({ s }) {
  const [open, setOpen] = useState(false)
  const go = (id) => { setOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <nav className="nav" aria-label="Main">
      <a className="logo" href="#/" onClick={(e) => { e.preventDefault(); go('home') }}>{s.logoImage ? <img src={s.logoImage} alt={s.logoText} /> : s.logoText}</a>
      <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <ul className={open ? 'open' : ''}>
        {links.map(([id, l]) => <li key={id}><a href={'#' + id} onClick={(e) => { e.preventDefault(); go(id) }}>{l}</a></li>)}
      </ul>
    </nav>
  )
}
