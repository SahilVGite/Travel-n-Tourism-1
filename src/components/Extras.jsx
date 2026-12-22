import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Words } from './ui'

export function Nav({ onGo }) {
  const links = [['journey', 'Journey'], ['globe', 'Globe'], ['explore', 'Atlas']]
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 mix-blend-difference md:px-16">
      <a href="#top" onClick={(e) => { e.preventDefault(); onGo('#top') }} className="font-display text-2xl italic">Wanderly</a>
      <nav className="flex gap-6 text-sm">
        {links.map(([id, l]) => <a key={id} href={'#' + id} onClick={(e) => { e.preventDefault(); onGo('#' + id) }} className="hover:opacity-60">{l}</a>)}
      </nav>
    </header>
  )
}

export function Marquee({ places }) {
  const names = [...places, ...places].map((p) => p.name)
  return (
    <div className="overflow-hidden border-y border-white/10 bg-ink py-6">
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-5xl font-light italic text-sand/80 md:text-7xl">
        {names.map((n, i) => <span key={i}>{n} <span className="text-coral">✦</span></span>)}
      </div>
    </div>
  )
}

export function Stats({ places }) {
  const root = useRef(null)
  const stats = [
    [places.length, 'Destinations'],
    [places.filter((p) => p.region === 'india').length, 'Across India'],
    [new Set(places.map((p) => p.country.split(', ').pop())).size, 'Countries & regions'],
    [new Set(places.map((p) => p.theme)).size, 'Kinds of wonder'],
  ]
  useGSAP(() => {
    gsap.utils.toArray('.stat-n').forEach((el) => {
      const o = { v: 0 }, end = Number(el.dataset.v)
      gsap.to(o, { v: end, duration: 2, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(o.v)), scrollTrigger: { trigger: el, start: 'top 90%' } })
    })
  }, { scope: root })
  return (
    <section ref={root} className="grid grid-cols-2 gap-y-12 bg-ink px-6 py-28 md:grid-cols-4 md:px-16">
      {stats.map(([n, l]) => (
        <div key={l} className="text-center">
          <p className="stat-n font-display text-7xl font-light text-gold md:text-8xl" data-v={n}>0</p>
          <p className="mt-2 text-xs uppercase tracking-[.3em] text-sand/60">{l}</p>
        </div>
      ))}
    </section>
  )
}

export function Footer({ onSurprise }) {
  const root = useRef(null), btn = useRef(null)
  useGSAP(() => {
    gsap.from('.f-title .w', { yPercent: 120, stagger: 0.08, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: root.current, start: 'top 70%' } })
  }, { scope: root })
  const mag = (e) => {
    const r = btn.current.getBoundingClientRect()
    gsap.to(btn.current, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 })
  }
  return (
    <footer ref={root} className="relative overflow-hidden bg-gradient-to-b from-ink to-[#2a0f0a] px-6 pb-10 pt-32 text-center md:px-16">
      <h2 className="f-title font-display text-6xl font-light leading-none md:text-[10vw]"><Words text="Where to" /><br /><Words text="next?" className="italic text-coral" /></h2>
      <button ref={btn} onClick={onSurprise} onPointerMove={mag} onPointerLeave={() => gsap.to(btn.current, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,.4)' })}
        className="mt-14 h-40 w-40 rounded-full bg-gold text-sm font-medium uppercase tracking-widest text-ink transition-colors hover:bg-coral hover:text-white">Surprise me</button>
      <p className="mt-24 text-xs text-sand/40">© {new Date().getFullYear()} Wanderly · Imagery &amp; text courtesy of Wikipedia &amp; Wikimedia Commons · Globe texture via three-globe</p>
    </footer>
  )
}
