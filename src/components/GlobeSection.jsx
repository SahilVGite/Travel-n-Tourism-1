import { lazy, Suspense, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Words, Tag, useOpen } from './ui'

const Globe = lazy(() => import('./Globe'))

export default function GlobeSection({ places }) {
  const root = useRef(null), open = useOpen()
  const [sel, setSel] = useState(places[0])

  useGSAP(() => {
    gsap.from('.g-title .w', { yPercent: 120, stagger: 0.07, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: root.current, start: 'top 70%' } })
    gsap.from('.g-stage', { scale: 0.8, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 60%' } })
  }, { scope: root })

  const step = (d) => setSel(places[(places.indexOf(sel) + d + places.length) % places.length])

  return (
    <section id="globe" ref={root} className="relative overflow-hidden bg-gradient-to-b from-ink via-night to-ink px-6 py-32 md:px-16">
      <p className="mb-4 text-xs uppercase tracking-[.4em] text-teal">Interactive 3D globe</p>
      <h2 className="g-title font-display text-5xl font-light md:text-7xl"><Words text="Spin the planet," /><br /><Words text="pick a pin." className="italic text-gold" /></h2>
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="g-stage h-[70vh] min-h-[420px] rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_50%_40%,#16305a,#0a1020_70%)]">
          <Suspense fallback={<div className="grid h-full place-items-center text-sm opacity-60">Loading globe…</div>}>
            <Globe places={places} selected={sel} onSelect={setSel} />
          </Suspense>
        </div>
        <aside className="flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur">
          <div className="relative h-64 overflow-hidden">
            <img key={sel.wiki} src={sel.img} alt={sel.name} className="absolute inset-0 h-full w-full animate-[fade_.8s_ease] object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent" />
          </div>
          <div className="flex flex-1 flex-col gap-3 p-7">
            <div className="flex gap-2"><Tag>{sel.region === 'india' ? 'India' : 'International'}</Tag><Tag>{sel.theme}</Tag></div>
            <h3 className="font-display text-4xl">{sel.name}</h3>
            <p className="text-sm text-sand/60">{sel.country} · {sel.lat.toFixed(2)}°, {sel.lng.toFixed(2)}°</p>
            <p className="text-sand/80">{sel.tag}</p>
            <div className="mt-auto flex items-center gap-3 pt-4">
              <button onClick={() => open(sel)} className="rounded-full bg-coral px-6 py-3 text-sm font-medium text-white transition hover:bg-gold hover:text-ink">Explore {sel.name}</button>
              <button onClick={() => step(-1)} aria-label="Previous" className="grid h-11 w-11 place-items-center rounded-full border border-white/25 hover:bg-white/10">←</button>
              <button onClick={() => step(1)} aria-label="Next" className="grid h-11 w-11 place-items-center rounded-full border border-white/25 hover:bg-white/10">→</button>
            </div>
          </div>
        </aside>
      </div>
      <p className="mt-4 text-xs text-sand/50">Drag to rotate · click a pin · <span className="text-coral">●</span> India <span className="text-gold">●</span> International</p>
    </section>
  )
}
