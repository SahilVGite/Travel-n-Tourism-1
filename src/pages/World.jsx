import { lazy, Suspense, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { themes } from '../data/places'
import { places, byId, placePath, useIntro, TLink, Chars, Words, Eyebrow } from '../lib/core'
import { RiseIn } from '../components/fx'

const Globe = lazy(() => import('../components/Globe'))
const tour = ['Taj_Mahal', 'Petra', 'Colosseum', 'Machu_Picchu', 'Serengeti', 'Tokyo', 'Sydney_Opera_House'].map(byId)

// Pinned scroll tour: each scroll step flies the 3D globe to the next place
function Tour() {
  const root = useRef(null)
  const [idx, setIdx] = useState(-1), [picked, setPicked] = useState(null)
  const n = tour.length
  const step = idx >= n ? null : tour[idx]
  const sel = picked || step

  useIntro(() => {
    gsap.timeline()
      .from('.w-title .c', { yPercent: 120, stagger: 0.04, duration: 1.2, ease: 'power4.out' })
      .from('.w-globe', { scale: 0.4, opacity: 0, rotate: -30, duration: 1.8, ease: 'expo.out' }, 0.1)
  }, root)

  useGSAP(() => {
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: `+=${(n + 1.5) * 900}`, pin: true, scrub: 1,
      onUpdate: (s) => { const i = s.progress < 0.08 ? -1 : Math.min(n, Math.floor(((s.progress - 0.08) / 0.92) * (n + 1))); setIdx((v) => (v === i ? v : i)) } } })
      .to('.w-title', { yPercent: -120, opacity: 0, duration: 0.08, ease: 'power2.in' }, 0)
      .fromTo('.w-globe', { xPercent: 0 }, { xPercent: innerWidth > 768 ? 18 : 0, duration: 0.08 }, 0)
      .to('.w-ring', { rotate: 360, duration: 1, ease: 'none' }, 0)
      .to('.w-bar', { scaleY: 1, duration: 1, ease: 'none' }, 0)
  }, { scope: root })

  useGSAP(() => {
    if (step) gsap.fromTo('.w-card > *', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.6, ease: 'power3.out' })
  }, { scope: root, dependencies: [idx] })

  return (
    <section ref={root} className="relative h-screen overflow-hidden bg-[radial-gradient(circle_at_60%_50%,#16305a,#0a1020_65%)]">
      <div className="w-globe absolute inset-0">
        <div className="w-ring pointer-events-none absolute left-1/2 top-1/2 h-[86vmin] w-[86vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-teal/30" />
        <Suspense fallback={null}>
          <Globe places={places} selected={sel} onSelect={setPicked} zoom={idx < 0 ? 5.6 : idx >= n ? 4.4 : 3.3} />
        </Suspense>
      </div>
      <h1 className="w-title pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-grotesk text-[17vw] font-extrabold uppercase leading-[.8] tracking-tighter mix-blend-overlay"><Chars text="Planet" /><br /><Chars text="Earth" /></h1>
      <div className="absolute left-5 top-1/2 h-40 w-px -translate-y-1/2 bg-white/15 md:left-12"><div className="w-bar h-full origin-top scale-y-0 bg-coral" /></div>

      {step && !picked && (
        <div className="w-card pointer-events-none absolute bottom-10 left-10 max-w-md md:bottom-auto md:left-24 md:top-1/2 md:-translate-y-1/2">
          <p className="font-grotesk text-sm text-coral">Stop {String(idx + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</p>
          <h2 className="mt-2 font-display text-5xl leading-none md:text-7xl">{step.name}</h2>
          <p className="mt-2 text-sm uppercase tracking-[.2em] text-sand/60">{step.country}</p>
          <img src={step.thumb} alt={step.name} className="mt-5 h-40 w-64 rounded-xl object-cover" />
          <p className="mt-4 text-sand/80">{step.tag}</p>
        </div>
      )}
      {(idx >= n || picked) && (
        <div className="absolute bottom-10 left-5 max-w-sm rounded-2xl border border-white/10 bg-ink/70 p-6 backdrop-blur md:left-24 md:top-1/2 md:bottom-auto md:-translate-y-1/2">
          {picked ? (
            <>
              <img src={picked.thumb} alt={picked.name} className="mb-4 h-36 w-full rounded-xl object-cover" />
              <h3 className="font-display text-4xl">{picked.name}</h3>
              <p className="text-sm text-sand/60">{picked.country}</p>
              <div className="mt-4 flex gap-3 text-sm">
                <TLink to={placePath(picked)} className="rounded-full bg-coral px-5 py-2 text-white">Open story →</TLink>
                <button onClick={() => setPicked(null)} className="rounded-full border border-white/30 px-5 py-2">Back</button>
              </div>
            </>
          ) : (
            <><h3 className="font-display text-4xl italic text-gold">Your turn.</h3><p className="mt-2 text-sand/80">Drag the globe and click any of the 62 pins to open its story.</p></>
          )}
        </div>
      )}
      <p className="absolute bottom-6 right-6 text-[11px] uppercase tracking-[.3em] text-sand/50">{idx < 0 ? 'Scroll to take off' : 'Drag · click pins'}</p>
    </section>
  )
}

function Kinds() {
  const root = useRef(null)
  const [hov, setHov] = useState(null)
  const kinds = themes.slice(3).map(([k, l]) => [k, l, places.filter((p) => p.theme === k)])
  useGSAP(() => {
    gsap.from('.k-row', { yPercent: 100, opacity: 0, stagger: 0.08, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: root.current, start: 'top 70%' } })
  }, { scope: root })
  return (
    <section ref={root} className="relative bg-ink px-5 py-32 md:px-12">
      <Eyebrow className="text-teal">Wonders by type</Eyebrow>
      <RiseIn className="mb-14 font-display text-5xl font-light md:text-8xl"><Words text="Six kinds" /><Words text="of awe." className="italic text-gold" /></RiseIn>
      <div className="relative">
        {hov && <img key={hov} src={byId(hov).img} alt="" className="pointer-events-none absolute right-0 top-1/2 hidden h-[110%] w-[38%] -translate-y-1/2 animate-[fade_.7s_ease] rounded-2xl object-cover md:block" />}
        {kinds.map(([k, l, list]) => (
          <div key={k} className="overflow-hidden border-b border-white/10">
            <TLink to={`/destinations?f=${k}`} onMouseEnter={() => setHov(list[0].id)} onMouseLeave={() => setHov(null)} className="k-row group flex items-baseline justify-between py-6 md:w-[58%]">
              <span className="font-grotesk text-5xl font-extrabold uppercase tracking-tighter text-sand/30 transition-all duration-500 group-hover:pl-6 group-hover:text-sand md:text-7xl">{l}</span>
              <span className="font-display text-2xl italic text-coral">{list.length}</span>
            </TLink>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function World() {
  return <><Tour /><Kinds /></>
}
