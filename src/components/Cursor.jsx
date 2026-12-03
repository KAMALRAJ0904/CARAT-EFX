import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { finePointer, reduced } from '../lib/motion'
export default function Cursor() {
  const el = useRef(null)
  const on = finePointer() && !reduced()
  useEffect(() => {
    if (!on || !el.current) return
    document.body.classList.add('has-cursor')
    const x = gsap.quickTo(el.current, 'x', { duration: 0.25 }), y = gsap.quickTo(el.current, 'y', { duration: 0.25 })
    const move = (e) => { x(e.clientX); y(e.clientY) }
    const over = (e) => el.current?.classList.toggle('big', !!e.target.closest('a,button,[data-hover],input,select,textarea'))
    window.addEventListener('mousemove', move); window.addEventListener('mouseover', over)
    return () => { document.body.classList.remove('has-cursor'); window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over) }
  }, [on])
  return on ? <div ref={el} className="cursor" aria-hidden="true" /> : null
}
