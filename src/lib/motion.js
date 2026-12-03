import { useEffect, useRef } from 'react'
import gsap from 'gsap'
export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches
export function useMagnet(strength = 0.25) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reduced() || !finePointer()) return
    const mx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' }), my = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
    const move = (e) => { const r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * strength); my((e.clientY - r.top - r.height / 2) * strength) }
    const leave = () => { mx(0); my(0) }
    el.addEventListener('mousemove', move); el.addEventListener('mouseleave', leave)
    return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave) }
  }, [strength])
  return ref
}
