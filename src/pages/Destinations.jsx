import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { themes } from '../data/places'
import { places, placePath, useApp, useIntro, TLink, Chars } from '../lib/core'

gsap.registerPlugin(Flip)

const indiaCount = places.filter((p) => p.region === 'india').length

const SearchIcon = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
)

// Raise a tile off the table and reveal its name (or drop it back down)
const lift = (tile, on) => {
  gsap.to(tile, { z: on ? 120 : 0, duration: 0.7, ease: 'power3.out', overwrite: 'auto' })
  gsap.to(tile.querySelector('.dh-dim'), { opacity: on ? 0 : 1, duration: 0.5, overwrite: 'auto' })
  gsap.fromTo(tile.querySelector('.dh-label'), { y: on ? 12 : 0 }, { y: 0, opacity: on ? 1 : 0, duration: 0.5, overwrite: 'auto' })
}

// Hero: every destination laid out on a tilted 3D "map table". The table follows the mouse,
// tiles lift on hover (and at random), and it flattens towards you as you scroll.
function Hero({ q, onSearch, count }) {
  const root = useRef(null)
  const { lenis } = useApp()
  const tiles = useMemo(() => [...places, ...places.slice(0, 2)], []) // 64 tiles = 8 × 8

  useIntro(() => {
    const n = { v: 0 }, el = root.current.querySelector('.dh-count')
    gsap.timeline()
      .from('.dh-tile', { z: -700, opacity: 0, duration: 1.5, ease: 'power3.out', stagger: { grid: [8, 8], from: 'center', amount: 0.9 } })
      .from('.dh-title .c', { yPercent: 120, stagger: 0.03, duration: 1.1, ease: 'power4.out' }, 0.25)
      .to(n, { v: places.length, duration: 1.8, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(n.v) } }, 0.25)
      .from('.dh-fade', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out' }, 0.8)
  }, root)

  useGSAP(() => {
    const el = root.current
    gsap.set('.dh-tilt', { xPercent: -50, yPercent: -50, z: -260, rotationX: 54 })
    gsap.set('.dh-plane', { rotation: -18 })

    // scroll: the table tips up and flies towards the camera while the copy drifts away
    const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: true }
    gsap.to('.dh-tilt', { rotationX: 16, z: 160, ease: 'none', scrollTrigger: st })
    gsap.to('.dh-plane', { rotation: -6, ease: 'none', scrollTrigger: st })
    gsap.to('.dh-copy', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: st })

    // mouse: tilt the whole table a few degrees
    const mouse = el.querySelector('.dh-mouse')
    const rx = gsap.quickTo(mouse, 'rotationX', { duration: 1.2, ease: 'power3' })
    const ry = gsap.quickTo(mouse, 'rotationY', { duration: 1.2, ease: 'power3' })
    const move = (e) => { ry((e.clientX / innerWidth - 0.5) * 10); rx(-(e.clientY / innerHeight - 0.5) * 6) }
    el.addEventListener('pointermove', move)

    // ambient: a random tile pops up every second while the hero is on screen
    const all = gsap.utils.toArray('.dh-tile')
    let timer
    const start = setTimeout(() => {
      timer = setInterval(() => {
        if (!ScrollTrigger.isInViewport(el, 0.2)) return
        const t = all[Math.floor(Math.random() * all.length)]
        if (t.matches(':hover')) return
        lift(t, true)
        setTimeout(() => { if (!t.matches(':hover')) lift(t, false) }, 1500)
      }, 1000)
    }, 2800)
    return () => { clearTimeout(start); clearInterval(timer); el.removeEventListener('pointermove', move) }
  }, { scope: root })

  const submit = (e) => { e.preventDefault(); lenis.current?.scrollTo('#results', { duration: 1.4 }) }

  return (
    <section ref={root} className="relative min-h-screen overflow-hidden bg-ink text-sand">
      {/* the wrappers are click-through: they share the tiles' 3D space and would otherwise
          sit "in front of" every tile behind z = 0 and swallow the hover */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden [perspective:1400px]">
        <div className="dh-mouse pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
          <div className="dh-tilt pointer-events-none absolute left-1/2 top-[56%] [transform-style:preserve-3d]">
            <div className="dh-plane pointer-events-none grid w-[230vw] grid-cols-8 gap-3 md:w-[118vw] md:gap-4 [transform-style:preserve-3d]">
              {tiles.map((p, i) => (
                <TLink key={i} to={placePath(p)} data-cursor="View" tabIndex={-1}
                  onPointerEnter={(e) => lift(e.currentTarget, true)} onPointerLeave={(e) => lift(e.currentTarget, false)}
                  className="dh-tile pointer-events-auto relative block aspect-[4/5] overflow-hidden rounded-xl bg-night shadow-[0_40px_60px_-30px_rgba(0,0,0,.9)]">
                  <img src={p.thumb} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  <span className="dh-dim absolute inset-0 bg-ink/55" />
                  <span className="dh-label absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-3 pt-10 text-sm font-medium opacity-0">{p.name}<br /><span className="text-[10px] uppercase tracking-[.2em] text-sand/60">{p.country}</span></span>
                </TLink>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* fade the far edge of the table into the night, and darken behind the copy */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[48%] bg-linear-to-b from-ink via-ink/75 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] bg-linear-to-t from-ink via-ink/65 to-transparent" />

      <div className="dh-copy pointer-events-none relative z-10 flex min-h-screen flex-col justify-end px-5 pb-24 pt-32 md:px-12">
        <div className="dh-fade mb-6 flex flex-wrap gap-2 text-[10px] uppercase tracking-[.25em]">
          {[`${indiaCount} in India`, `${places.length - indiaCount} international`, '6 kinds of trip'].map((t) => (
            <span key={t} className="rounded-full border border-white/20 bg-ink/40 px-3 py-1.5 backdrop-blur">{t}</span>
          ))}
        </div>
        <h1 className="dh-title font-grotesk font-extrabold uppercase leading-[.85] tracking-tighter">
          <span className="block text-[17vw] md:text-[10.5vw]">
            <span className="inline-block overflow-hidden pb-[.08em] -mb-[.08em] align-bottom"><span className="c dh-count inline-block tabular-nums">{places.length}</span></span>{' '}
            <Chars text="places" />
          </span>
          <span className="block font-display text-[14vw] font-light normal-case italic tracking-tight text-coral md:text-[8vw]"><Chars text="to fall for." /></span>
        </h1>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <form onSubmit={submit} className="dh-fade pointer-events-auto flex w-full max-w-xl items-center gap-3 rounded-full border border-white/15 bg-white/10 p-1.5 pl-5 backdrop-blur-md transition-colors focus-within:border-coral">
            <SearchIcon />
            <input value={q} onChange={(e) => onSearch(e.target.value)} placeholder="Where to? Try “Kyoto” or “temple”" aria-label="Search destinations"
              className="min-w-0 flex-1 bg-transparent py-2.5 text-sand outline-none placeholder:text-sand/45" />
            <span className="hidden whitespace-nowrap text-xs tabular-nums text-sand/60 sm:block">{count} found</span>
            <button className="rounded-full bg-coral px-5 py-3 text-sm font-medium text-white transition hover:bg-gold hover:text-ink">Explore</button>
          </form>
          <p className="dh-fade text-[11px] uppercase tracking-[.3em] text-sand/50">Hover the table · scroll to browse ↓</p>
        </div>
      </div>
    </section>
  )
}

function Card({ p }) {
  const ref = useRef(null)
  const tilt = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    gsap.to(ref.current, { rotateY: x * 12, rotateX: -y * 12, duration: 0.5, transformPerspective: 1000 })
    gsap.to(ref.current.querySelector('.cd-shine'), { x: x * 200, y: y * 200, opacity: 0.5, duration: 0.5 })
  }
  const leave = () => {
    gsap.to(ref.current, { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'power3.out' })
    gsap.to(ref.current.querySelector('.cd-shine'), { opacity: 0, duration: 0.5 })
  }
  return (
    <TLink to={placePath(p)} data-flip-id={p.id} data-cursor="View" className="card group relative block" onPointerMove={tilt} onPointerLeave={leave}>
      <div ref={ref} className="relative aspect-[3/4] overflow-hidden rounded-[1.4rem] bg-night will-change-transform">
        <img src={p.thumb || p.img} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
        <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-transparent" />
        <div className="cd-shine pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 opacity-0 blur-3xl" />
        <span className="absolute left-4 top-4 rounded-full bg-ink/60 px-3 py-1 text-[10px] uppercase tracking-[.2em] text-sand backdrop-blur">{p.theme}</span>
        <div className="absolute inset-x-4 bottom-4 text-sand">
          <p className="overflow-hidden font-display text-3xl leading-tight"><span className="block transition-transform duration-500 group-hover:-translate-y-1">{p.name}</span></p>
          <p className="text-xs text-sand/60">{p.country}</p>
        </div>
      </div>
    </TLink>
  )
}

// List view: rows with a floating image preview that follows the cursor
function List({ list }) {
  const prev = useRef(null), img = useRef(null)
  useEffect(() => {
    const x = gsap.quickTo(prev.current, 'x', { duration: 0.6, ease: 'power3' }), y = gsap.quickTo(prev.current, 'y', { duration: 0.6, ease: 'power3' })
    const m = (e) => { x(e.clientX); y(e.clientY) }
    addEventListener('pointermove', m); return () => removeEventListener('pointermove', m)
  }, [])
  const show = (p) => { img.current.src = p.thumb; gsap.to(prev.current, { scale: 1, opacity: 1, rotate: gsap.utils.random(-6, 6), duration: 0.5, ease: 'power3.out' }) }
  const hide = () => gsap.to(prev.current, { scale: 0.6, opacity: 0, duration: 0.4 })
  return (
    <div onPointerLeave={hide}>
      <div ref={prev} className="pointer-events-none fixed left-0 top-0 z-50 -ml-28 -mt-36 h-72 w-56 scale-50 overflow-hidden rounded-2xl opacity-0 shadow-2xl"><img ref={img} alt="" className="h-full w-full object-cover" /></div>
      {list.map((p, i) => (
        <TLink key={p.id} to={placePath(p)} data-flip-id={p.id} onPointerEnter={() => show(p)}
          className="card group grid grid-cols-[3rem_1fr_auto] items-center gap-4 border-b border-ink/15 py-5 transition-colors hover:bg-ink hover:text-sand md:grid-cols-[4rem_1fr_1fr_8rem] md:px-4">
          <span className="font-grotesk text-sm opacity-50">{String(i + 1).padStart(2, '0')}</span>
          <span className="font-display text-3xl transition-transform duration-500 group-hover:translate-x-4 md:text-5xl">{p.name}</span>
          <span className="hidden text-sm opacity-60 md:block">{p.country}</span>
          <span className="text-right text-[10px] uppercase tracking-[.2em] opacity-60">{p.theme}</span>
        </TLink>
      ))}
    </div>
  )
}

export default function Destinations() {
  const root = useRef(null), flip = useRef(null), batch = useRef(null), pill = useRef(null), chips = useRef(null)
  const [params, setParams] = useSearchParams()
  const [f, setF] = useState(params.get('f') || 'all'), [q, setQ] = useState(''), [view, setView] = useState('grid')
  const list = useMemo(() => places.filter((p) => (f === 'all' || p.region === f || p.theme === f) && (p.name + p.country + p.theme).toLowerCase().includes(q.toLowerCase())), [f, q])

  const { lenis } = useApp()

  // Before the list changes: finish any in-flight reveal/flip so no card is left half-faded,
  // switch the scroll reveal off (everything is visible from now on), and record where the
  // on-screen cards are so FLIP can glide them; off-screen ones fade in at their new spot.
  const change = (fn) => {
    const cards = gsap.utils.toArray('.card', root.current)
    Flip.killFlipsOf(cards, true)
    gsap.getTweensOf(cards).forEach((t) => t.progress(1).kill())
    batch.current?.forEach((t) => t.kill())
    batch.current = null
    flip.current = Flip.getState(cards.filter((c) => { const r = c.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight }))
    fn()
  }
  // when filtering from deep inside the grid the list shrinks above you — glide back to its top
  const toResults = () => {
    const el = root.current?.querySelector('#results')
    if (el && el.getBoundingClientRect().top < 0) lenis.current?.scrollTo(el, { duration: 1 })
  }
  const search = (v) => change(() => setQ(v))
  const pick = (k) => { change(() => { setF(k); setParams(k === 'all' ? {} : { f: k }, { replace: true }) }); toResults() }

  // sliding pill behind the active filter chip
  const fRef = useRef(f)
  const placePill = useCallback((duration = 0.6) => {
    const el = chips.current?.querySelector(`[data-chip="${fRef.current}"]`)
    if (el) gsap.to(pill.current, { x: el.offsetLeft, width: el.offsetWidth, duration, ease: 'power3.inOut' })
  }, [])
  useEffect(() => { fRef.current = f; placePill() }, [f, placePill])
  useEffect(() => {
    const snap = () => placePill(0)
    document.fonts?.ready.then(snap)
    addEventListener('resize', snap)
    return () => removeEventListener('resize', snap)
  }, [placePill])

  // animate layout changes with FLIP; reveal on scroll
  useGSAP(() => {
    if (flip.current) {
      Flip.from(flip.current, { targets: '.card', duration: 0.8, ease: 'power3.inOut', stagger: 0.015, absolute: true, scale: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.7, stagger: 0.04, delay: 0.15, ease: 'power3.out' }),
        onComplete: () => ScrollTrigger.refresh() })
      flip.current = null
    } else {
      batch.current?.forEach((t) => t.kill())
      batch.current = ScrollTrigger.batch('.card', { start: 'top 92%', once: true, onEnter: (b) => gsap.fromTo(b, { y: 80, opacity: 0, clipPath: 'inset(20% 0 0 0)' }, { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', stagger: 0.07, duration: 1, ease: 'power3.out' }) })
    }
  }, { scope: root, dependencies: [list, view] })

  return (
    <div ref={root} className="bg-ink">
      <Hero q={q} onSearch={search} count={list.length} />

      <section id="results" className="relative z-10 -mt-10 min-h-screen rounded-t-[2.5rem] bg-sand px-4 pb-32 pt-8 text-ink md:px-12">
        {/* sticky toolbar: sits just under the floating header while you browse */}
        <div className="sticky top-20 z-30 flex flex-wrap items-center gap-2 rounded-[1.75rem] border border-ink/10 bg-sand/80 p-2 shadow-[0_18px_40px_-24px_rgba(10,16,32,.5)] backdrop-blur-xl md:flex-nowrap">
          <div ref={chips} className="no-scrollbar relative flex min-w-0 flex-1 gap-1 overflow-x-auto rounded-full bg-ink/5 p-1">
            <span ref={pill} className="absolute left-0 top-1 h-[calc(100%-.5rem)] rounded-full bg-ink" />
            {themes.map(([k, l]) => (
              <button key={k} data-chip={k} onClick={() => pick(k)} className={`relative z-10 shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors duration-500 ${f === k ? 'text-sand' : 'hover:text-coral'}`}>{l}</button>
            ))}
          </div>
          <label className="hidden items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm transition-colors focus-within:border-coral lg:flex">
            <SearchIcon className="h-4 w-4 opacity-60" />
            <input value={q} onChange={(e) => { search(e.target.value); toResults() }} placeholder="Search…" aria-label="Search destinations" className="w-32 bg-transparent outline-none placeholder:text-ink/40" />
          </label>
          <span className="px-2 text-sm tabular-nums text-ink/60">{list.length}/{places.length}</span>
          <div className="flex gap-1 rounded-full bg-ink/5 p-1 text-sm">
            {['grid', 'list'].map((v) => <button key={v} onClick={() => setView(v)} className={`rounded-full px-4 py-2 capitalize transition-colors ${view === v ? 'bg-coral text-white' : 'hover:text-coral'}`}>{v}</button>)}
          </div>
        </div>

        <div className="mt-10">
          {view === 'grid'
            ? <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">{list.map((p) => <Card key={p.id} p={p} />)}</div>
            : <List list={list} />}
          {!list.length && <p className="py-24 text-center font-display text-3xl italic text-ink/50">Nowhere matches… yet.</p>}
        </div>
      </section>
    </div>
  )
}
