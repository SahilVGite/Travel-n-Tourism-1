import { useRef, useState, useMemo } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { themes } from '../data/places'
import { Words, Tag, useOpen } from './ui'

function Card({ p }) {
  const ref = useRef(null), open = useOpen()
  const tilt = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    gsap.to(ref.current, { rotateY: x * 14, rotateX: -y * 14, duration: 0.4, transformPerspective: 900 })
    gsap.to(ref.current.querySelector('img'), { x: x * -18, y: y * -18, duration: 0.5 })
  }
  const reset = () => {
    gsap.to(ref.current, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power3.out' })
    gsap.to(ref.current.querySelector('img'), { x: 0, y: 0, duration: 0.6 })
  }
  return (
    <button ref={ref} onClick={() => open(p)} onPointerMove={tilt} onPointerLeave={reset} data-cursor
      className="card group relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-night text-left will-change-transform">
      <img src={p.thumb || p.img} alt={p.name} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-[1.15] object-cover transition-[filter] duration-500 group-hover:brightness-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
      <div className="absolute left-4 top-4"><Tag>{p.theme}</Tag></div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="font-display text-3xl leading-none">{p.name}</p>
        <p className="mt-1 text-xs text-sand/60">{p.country}</p>
        <p className="mt-0 max-h-0 overflow-hidden text-sm text-sand/80 opacity-0 transition-all duration-500 group-hover:mt-3 group-hover:max-h-20 group-hover:opacity-100">{p.tag}</p>
      </div>
    </button>
  )
}

export default function Explore({ places }) {
  const root = useRef(null)
  const [f, setF] = useState('all'), [q, setQ] = useState('')
  const list = useMemo(() => places.filter((p) =>
    (f === 'all' || p.region === f || p.theme === f) && (p.name + p.country + p.theme).toLowerCase().includes(q.toLowerCase())), [places, f, q])

  useGSAP(() => {
    gsap.from('.e-title .w', { yPercent: 120, stagger: 0.07, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: '.e-title', start: 'top 85%' } })
  }, { scope: root })
  useGSAP(() => {
    const cards = gsap.utils.toArray('.card')
    gsap.fromTo(cards, { y: 60, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: { each: 0.035, amount: 0.8 }, ease: 'power3.out', overwrite: true, onComplete: () => ScrollTrigger.refresh() })
  }, { scope: root, dependencies: [f, q] })

  return (
    <section id="explore" ref={root} className="bg-sand px-6 py-32 text-ink md:px-16">
      <p className="mb-4 text-xs uppercase tracking-[.4em] text-coral">The atlas · {places.length} places</p>
      <h2 className="e-title font-display text-5xl font-light md:text-7xl"><Words text="Choose your" /><Words text="next chapter." className="italic text-coral" /></h2>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        {themes.map(([k, label]) => (
          <button key={k} onClick={() => setF(k)} className={`rounded-full border px-5 py-2 text-sm transition ${f === k ? 'border-ink bg-ink text-sand' : 'border-ink/20 hover:border-ink'}`}>{label}</button>
        ))}
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search places…" className="ml-auto w-full rounded-full border border-ink/20 bg-transparent px-5 py-2 text-sm outline-none focus:border-coral md:w-64" />
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => <Card key={p.wiki} p={p} />)}
      </div>
      {!list.length && <p className="py-20 text-center text-ink/60">No destinations match — try another filter.</p>}
    </section>
  )
}
