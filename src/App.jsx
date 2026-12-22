import { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { places as base } from './data/places'
import wiki from './data/wiki.json'
import { Ctx } from './components/ui'
import Cursor from './components/Cursor'
import Hero from './components/Hero'
import Story from './components/Story'
import GlobeSection from './components/GlobeSection'
import Journey from './components/Journey'
import Explore from './components/Explore'
import Modal from './components/Modal'
import { Nav, Marquee, Stats, Footer } from './components/Extras'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const places = useMemo(() => base.map((p) => ({ ...p, ...wiki[p.wiki] })), [])
  const [active, setActive] = useState(null)
  const lenis = useRef(null)

  useEffect(() => {
    const l = new Lenis({ lerp: 0.09 })
    lenis.current = l
    l.on('scroll', ScrollTrigger.update)
    const tick = (t) => l.raf(t * 1000)
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
    gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } })
    return () => { gsap.ticker.remove(tick); l.destroy() }
  }, [])

  useEffect(() => { active ? lenis.current?.stop() : lenis.current?.start() }, [active])

  const go = (hash) => lenis.current?.scrollTo(hash, { duration: 1.6 })
  const open = useCallback((p) => setActive(p), [])
  const nav = useCallback((d) => setActive((a) => places[(places.indexOf(a) + d + places.length) % places.length]), [places])
  const floaters = [places[0], places.find((p) => p.wiki === 'Santorini'), places.find((p) => p.wiki === 'Machu_Picchu')]

  return (
    <Ctx.Provider value={{ open }}>
      <div className="progress fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-coral via-gold to-teal" />
      <Cursor />
      <Nav onGo={go} />
      <main>
        <Hero floaters={floaters} />
        <Marquee places={places} />
        <Story />
        <Journey places={places} />
        <GlobeSection places={places} />
        <Stats places={places} />
        <Explore places={places} />
      </main>
      <Footer onSurprise={() => open(places[Math.floor(Math.random() * places.length)])} />
      {active && <Modal place={active} onClose={() => setActive(null)} onNav={nav} />}
    </Ctx.Provider>
  )
}
