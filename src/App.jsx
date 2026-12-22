import { useCallback, useEffect, useRef, useState } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { AppCtx, byId } from './lib/core'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Nav, { PAGES } from './components/Nav'
import { Footer } from './components/fx'
import Home from './pages/Home'
import Destinations from './pages/Destinations'
import Place from './pages/Place'
import India from './pages/India'
import World from './pages/World'
import Plan from './pages/Plan'

gsap.registerPlugin(ScrollTrigger)

const labelFor = (to) => {
  const path = to.split('?')[0]
  if (path.startsWith('/destinations/')) return byId(decodeURIComponent(path.split('/')[2]))?.name || 'Destination'
  return PAGES.find(([p]) => p === path)?.[1] || 'Wanderly'
}

export default function App() {
  const navigate = useNavigate(), location = useLocation()
  const [loaded, setLoaded] = useState(false), [ready, setReady] = useState(false)
  const lenis = useRef(null), busy = useRef(false), cover = useRef(null), here = useRef('')
  here.current = location.pathname + location.search

  useEffect(() => {
    history.scrollRestoration = 'manual'
    const l = new Lenis({ lerp: 0.085, wheelMultiplier: 1 })
    lenis.current = l
    l.on('scroll', ScrollTrigger.update)
    const tick = (t) => l.raf(t * 1000)
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
    const bar = gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
    return () => { gsap.ticker.remove(tick); l.destroy(); bar.scrollTrigger?.kill() }
  }, [])

  useEffect(() => { loaded ? lenis.current?.start() : lenis.current?.stop() }, [loaded])

  // browser back/forward: reset scroll
  useEffect(() => {
    if (busy.current) return
    lenis.current?.scrollTo(0, { immediate: true, force: true })
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [location.pathname])

  // Page transition: strips sweep up, route swaps underneath, strips leave.
  const go = useCallback((to) => {
    if (busy.current) return
    if (to === here.current) { lenis.current?.scrollTo(0, { duration: 1.2 }); return }
    busy.current = true
    const q = gsap.utils.selector(cover)
    q('.cv-label')[0].textContent = labelFor(to)
    gsap.timeline({ onComplete: () => { busy.current = false } })
      .set(cover.current, { visibility: 'visible' })
      .fromTo(q('.cv-strip'), { scaleY: 0, transformOrigin: 'bottom' }, { scaleY: 1, duration: 0.7, stagger: 0.05, ease: 'power4.inOut' })
      .fromTo(q('.cv-label'), { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: 'power4.out' }, '-=.35')
      .add(() => { setReady(false); navigate(to); lenis.current?.scrollTo(0, { immediate: true, force: true }) })
      .add(() => { ScrollTrigger.refresh(); setReady(true) }, '+=.35')
      .to(q('.cv-label'), { yPercent: -110, duration: 0.5, ease: 'power3.in' })
      .to(q('.cv-strip'), { scaleY: 0, transformOrigin: 'top', duration: 0.7, stagger: 0.05, ease: 'power4.inOut' }, '-=.15')
      .set(cover.current, { visibility: 'hidden' })
  }, [navigate])

  const onLoaded = useCallback(() => { setLoaded(true); setReady(true); ScrollTrigger.refresh() }, [])

  return (
    <AppCtx.Provider value={{ go, ready, lenis }}>
      {!loaded && <Loader onDone={onLoaded} />}
      <div className="progress fixed inset-x-0 top-0 z-[130] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-coral via-gold to-teal" />
      <Cursor />
      <Nav />
      <main>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:id" element={<Place />} />
          <Route path="/india" element={<India />} />
          <Route path="/world" element={<World />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <div ref={cover} className="invisible fixed inset-0 z-[150] flex">
        {['#ff6a4d', '#f6b94a', '#19c3b1', '#111a33', '#0a1020'].map((c) => <div key={c} className="cv-strip h-full flex-1 scale-y-0" style={{ background: c }} />)}
        <div className="absolute inset-0 grid place-items-center overflow-hidden">
          <p className="cv-label font-display text-6xl italic text-sand md:text-9xl" />
        </div>
      </div>
    </AppCtx.Provider>
  )
}
