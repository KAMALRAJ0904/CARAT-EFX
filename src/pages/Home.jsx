import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSite } from '../lib/store'
import { reduced } from '../lib/motion'
import Intro from '../components/Intro'
import Cursor from '../components/Cursor'
import Nav from '../components/Nav'
import { Hero, Showreel, Work, Services, About, Contact } from '../components/Sections'
gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const { settings: s, projects, services } = useSite()
  useLayoutEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el) =>
        gsap.from(el, { y: 36, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }))
      gsap.to('.hero-bg', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
      gsap.fromTo('.pic > *', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.about', scrub: true } })
      gsap.from('.hero h1', { yPercent: 30, opacity: 0, duration: 1.4, delay: sessionStorage.getItem('intro') ? 0.1 : 3.2, ease: 'power4.out' })
    })
    return () => ctx.revert()
  }, [])
  return (
    <>
      <Intro text={s.logoText} logo={s.logoImage} />
      <Cursor />
      <Nav s={s} />
      <main>
        <Hero s={s} /><Showreel s={s} /><Work projects={projects} /><Services services={services} /><About s={s} /><Contact s={s} services={services} />
      </main>
      <footer className="foot"><span>© {new Date().getFullYear()} {s.logoText}. {s.heroHeading}</span></footer>
    </>
  )
}
