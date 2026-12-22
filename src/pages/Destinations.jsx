import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { themes } from '../data/places'
import { places, placePath, useIntro, TLink, Eyebrow } from '../lib/core'

gsap.registerPlugin(Flip)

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
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent" />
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
  const root = useRef(null), flip = useRef(null), pill = useRef(null)
  const [params, setParams] = useSearchParams()
  const [f, setF] = useState(params.get('f') || 'all'), [q, setQ] = useState(''), [view, setView] = useState('grid')
  const list = useMemo(() => places.filter((p) => (f === 'all' || p.region === f || p.theme === f) && (p.name + p.country + p.theme).toLowerCase().includes(q.toLowerCase())), [f, q])

  const change = (fn) => { flip.current = Flip.getState('.card'); fn() }

  useIntro(() => {
    gsap.timeline()
      .from('.d-title', { yPercent: 100, skewY: 6, duration: 1.3, ease: 'power4.out' })
      .from('.d-fade', { y: 30, opacity: 0, stagger: 0.08, duration: 0.8 }, '-=.7')
  }, root)
  useGSAP(() => {
    gsap.to('.d-title', { backgroundPosition: '50% 100%', ease: 'none', scrollTrigger: { trigger: '.d-title', start: 'top top', end: 'bottom top', scrub: true } })
  }, { scope: root })

  // move the sliding pill under the active chip
  useGSAP(() => {
    const el = root.current.querySelector(`[data-chip="${f}"]`)
    if (el) gsap.to(pill.current, { x: el.offsetLeft, width: el.offsetWidth, duration: 0.6, ease: 'power3.inOut' })
  }, { scope: root, dependencies: [f] })

  // animate layout changes with FLIP; reveal on scroll
  useGSAP(() => {
    if (flip.current) {
      Flip.from(flip.current, { targets: '.card', duration: 0.8, ease: 'power3.inOut', stagger: 0.015, absolute: true, scale: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.3 }),
        onComplete: () => ScrollTrigger.refresh() })
      flip.current = null
    } else {
      ScrollTrigger.batch('.card', { start: 'top 92%', once: true, onEnter: (b) => gsap.fromTo(b, { y: 80, opacity: 0, clipPath: 'inset(20% 0 0 0)' }, { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', stagger: 0.07, duration: 1, ease: 'power3.out' }) })
    }
  }, { scope: root, dependencies: [list, view] })

  const pick = (k) => change(() => { setF(k); setParams(k === 'all' ? {} : { f: k }, { replace: true }) })

  return (
    <div ref={root} className="min-h-screen bg-sand text-ink">
      <header className="px-5 pt-36 md:px-12">
        <Eyebrow className="d-fade text-coral">The atlas · {places.length} places</Eyebrow>
        <div className="overflow-hidden">
          <h1 className="d-title block bg-clip-text font-grotesk text-[24vw] font-extrabold uppercase leading-[.85] tracking-tighter text-transparent" style={{ backgroundImage: `url(${places[22].img})`, backgroundSize: 'cover', backgroundPosition: '50% 0%' }}>Atlas</h1>
        </div>
        <div className="d-fade mt-10 flex flex-wrap items-center gap-4">
          <div className="relative flex flex-wrap gap-1 rounded-full bg-ink/5 p-1">
            <span ref={pill} className="absolute left-0 top-1 h-[calc(100%-.5rem)] rounded-full bg-ink" />
            {themes.map(([k, l]) => (
              <button key={k} data-chip={k} onClick={() => pick(k)} className={`relative z-10 rounded-full px-4 py-2 text-sm transition-colors duration-500 ${f === k ? 'text-sand' : 'hover:text-coral'}`}>{l}</button>
            ))}
          </div>
          <input value={q} onChange={(e) => change(() => setQ(e.target.value))} placeholder="Search…" className="rounded-full border border-ink/20 bg-transparent px-5 py-2.5 text-sm outline-none focus:border-coral" />
          <div className="ml-auto flex gap-1 rounded-full bg-ink/5 p-1 text-sm">
            {['grid', 'list'].map((v) => <button key={v} onClick={() => setView(v)} className={`rounded-full px-4 py-2 capitalize ${view === v ? 'bg-coral text-white' : ''}`}>{v}</button>)}
          </div>
        </div>
        <p className="d-fade mt-6 text-sm text-ink/60">Showing {list.length} of {places.length}</p>
      </header>
      <section className="px-5 pb-32 pt-10 md:px-12">
        {view === 'grid'
          ? <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">{list.map((p) => <Card key={p.id} p={p} />)}</div>
          : <List list={list} />}
        {!list.length && <p className="py-24 text-center font-display text-3xl italic text-ink/50">Nowhere matches… yet.</p>}
      </section>
    </div>
  )
}
