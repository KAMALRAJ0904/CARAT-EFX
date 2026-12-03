import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { reduced } from '../lib/motion'
export default function Intro({ text, logo }) {
  const root = useRef(null)
  const [gone, setGone] = useState(() => sessionStorage.getItem('intro') === '1' || reduced())
  useEffect(() => {
    if (gone) return
    const tl = gsap.timeline({ onComplete: () => { sessionStorage.setItem('intro', '1'); setGone(true) } })
    tl.from('.intro-l', { yPercent: 110, stagger: 0.06, duration: 0.9, ease: 'power4.out' })
      .from('.intro-line', { scaleX: 0, duration: 0.9, ease: 'power3.inOut' }, '-=0.4')
      .to('.intro-l, .intro-line', { opacity: 0, duration: 0.4, delay: 0.3 })
      .to(root.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' })
    return () => tl.kill()
  }, [gone])
  if (gone) return null
  return (
    <div className="intro" ref={root} aria-hidden="true">
      {logo ? <img src={logo} alt="" className="intro-logo" /> : <div className="intro-word">{[...text].map((c, i) => <span key={i} className="mask"><span className="intro-l">{c === ' ' ? '\u00a0' : c}</span></span>)}</div>}
      <div className="intro-line" />
    </div>
  )
}
