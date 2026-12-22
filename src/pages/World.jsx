import { lazy, Suspense, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { places, byId, placePath, useApp, useIntro, TLink, Chars, Words, Eyebrow } from '../lib/core'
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

const KINDS = [
  { k: 'historical', label: 'Historical', desc: 'Empires carved in stone — pyramids, palaces and lost cities.', accent: '#f6b94a', span: 'md:col-span-2 lg:col-span-7 lg:row-span-2', big: true },
  { k: 'modern', label: 'Modern', desc: 'Skylines, supertrees and engineering that feels like tomorrow.', accent: '#19c3b1', span: 'lg:col-span-5' },
  { k: 'nature', label: 'Nature', desc: 'Canyons, fjords and savannas at planetary scale.', accent: '#a3c45a', span: 'lg:col-span-5' },
  { k: 'beach', label: 'Beach & Islands', desc: 'Reefs, lagoons and islands in impossible blues.', accent: '#7fb8ff', span: 'lg:col-span-4' },
  { k: 'spiritual', label: 'Spiritual', desc: 'Ghats, gates and temples where time slows down.', accent: '#ff6a4d', span: 'lg:col-span-4' },
  { k: 'adventure', label: 'Adventure', desc: 'Summits, hot springs and balloons at dawn.', accent: '#b79cff', span: 'md:col-span-2 lg:col-span-4' },
]

// One bento tile: a stack of every place of that kind. Scrolling past flips through them like a
// flipbook; gliding the cursor across scrubs through them; clicking opens the one showing.
function KindTile({ kind, i }) {
  const { k, label, desc, accent, span, big } = kind
  const all = useMemo(() => places.filter((p) => p.theme === k), [k])
  const shown = all.slice(0, 12)
  const root = useRef(null), cur = useRef(0), hovering = useRef(false)
  const { go } = useApp()
  const src = (p) => (big ? p.thumb.replace('/500px-', '/960px-') : p.thumb)

  const show = (n) => {
    const el = root.current
    n = gsap.utils.clamp(0, shown.length - 1, n)
    if (!el || n === cur.current) return
    const imgs = el.querySelectorAll('.kt-img'), segs = el.querySelectorAll('.kt-seg'), name = el.querySelector('.kt-name')
    gsap.to(imgs[cur.current], { autoAlpha: 0, duration: 0.4, overwrite: true })
    gsap.fromTo(imgs[n], { autoAlpha: 0, scale: 1.12 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power3.out', overwrite: true })
    gsap.to(segs[cur.current], { opacity: 0.25, duration: 0.3 })
    gsap.to(segs[n], { opacity: 1, duration: 0.3 })
    name.textContent = shown[n].name
    gsap.fromTo(name, { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: 'power3.out', overwrite: true })
    cur.current = n
  }

  useGSAP(() => {
    const el = root.current, delay = (i % 3) * 0.12, st = { trigger: el, start: 'top 88%' }
    gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.3, delay, ease: 'power4.inOut', scrollTrigger: st })
    gsap.from(el.querySelectorAll('.kt-txt > *'), { y: 40, opacity: 0, stagger: 0.08, duration: 0.9, delay: delay + 0.5, ease: 'power3.out', scrollTrigger: st })
    ScrollTrigger.create({ trigger: el, start: 'top 85%', end: 'bottom 15%', onUpdate: (s) => { if (!hovering.current) show(Math.floor(s.progress * shown.length * 0.999)) } })
  }, { scope: root })

  const move = (e) => {
    const r = root.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    show(Math.floor(x * shown.length))
    gsap.to(root.current, { rotateY: (x - 0.5) * 7, rotateX: -(y - 0.5) * 7, duration: 0.6, ease: 'power3.out', transformPerspective: 1200 })
  }
  const leave = () => { hovering.current = false; gsap.to(root.current, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'power3.out' }) }
  const open = () => go(placePath(shown[cur.current]))

  return (
    <div ref={root} role="link" tabIndex={0} aria-label={`${label}: ${all.length} places`} data-cursor="View"
      onPointerEnter={() => { hovering.current = true }} onPointerMove={move} onPointerLeave={leave} onClick={open} onKeyDown={(e) => e.key === 'Enter' && open()}
      className={`group relative min-h-[24rem] cursor-pointer overflow-hidden rounded-[1.75rem] bg-night outline-none will-change-transform focus-visible:ring-2 focus-visible:ring-coral lg:min-h-0 ${span}`}>
      {shown.map((p, j) => (
        <img key={p.id} src={src(p)} alt={p.name} loading="lazy" decoding="async"
          onError={(e) => { if (e.currentTarget.src !== p.thumb) e.currentTarget.src = p.thumb }}
          className="kt-img absolute inset-0 h-full w-full object-cover" style={j ? { opacity: 0, visibility: 'hidden' } : undefined} />
      ))}
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/20 to-ink/50" />

      {/* story-style progress: one segment per place */}
      <div className="absolute inset-x-5 top-5 flex gap-1 md:inset-x-7 md:top-6">
        {shown.map((p, j) => <span key={p.id} className="kt-seg h-[3px] flex-1 rounded-full bg-sand" style={{ opacity: j ? 0.25 : 1 }} />)}
      </div>
      <div className="absolute left-5 top-10 flex items-center gap-2 text-[10px] uppercase tracking-[.25em] text-sand/80 md:left-7 md:top-12">
        <span className="h-2 w-2 rounded-full" style={{ background: accent }} />{String(i + 1).padStart(2, '0')} · {all.length} places
      </div>

      <div className="kt-txt absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 md:inset-x-7 md:bottom-7">
        <div className="min-w-0">
          <p className="mb-2 flex items-center gap-2 overflow-hidden text-xs text-sand/75"><span style={{ color: accent }}>●</span><span className="kt-name inline-block truncate">{shown[0].name}</span></p>
          <h3 className={`font-display leading-[.95] ${big ? 'text-5xl md:text-7xl xl:text-8xl' : 'text-4xl md:text-5xl'}`}>{label}</h3>
          <p className={`mt-3 max-w-sm text-sm text-sand/70 ${big ? '' : 'lg:hidden xl:block'}`}>{desc}</p>
        </div>
        <TLink to={`/destinations?f=${k}`} onClick={(e) => e.stopPropagation()} data-cursor="All"
          className="shrink-0 rounded-full border border-white/20 bg-ink/40 px-4 py-2 text-xs backdrop-blur transition hover:border-transparent hover:bg-sand hover:text-ink">All {all.length} →</TLink>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100" style={{ background: accent }} />
    </div>
  )
}

function Kinds() {
  return (
    <section className="relative overflow-hidden bg-ink px-5 py-32 md:px-12">
      <div className="pointer-events-none absolute -left-40 top-10 h-[40rem] w-[40rem] rounded-full bg-teal/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[36rem] w-[36rem] rounded-full bg-coral/10 blur-[120px]" />
      <div className="relative mb-14 flex flex-wrap items-end justify-between gap-8">
        <div>
          <Eyebrow className="text-teal">Wonders by type</Eyebrow>
          <RiseIn className="font-display text-5xl font-light leading-none md:text-8xl"><Words text="Six kinds" /><Words text="of awe." className="italic text-gold" /></RiseIn>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-sand/60">Scroll and every collection flips through its places. Glide your cursor across a tile to scrub through them all, then click to open the one you land on.</p>
      </div>
      <div className="relative grid grid-cols-1 gap-4 md:grid-cols-2 lg:auto-rows-[17rem] lg:grid-cols-12">
        {KINDS.map((kd, i) => <KindTile key={kd.k} kind={kd} i={i} />)}
      </div>
    </section>
  )
}

export default function World() {
  return <><Tour /><Kinds /></>
}
