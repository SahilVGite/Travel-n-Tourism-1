import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { MONTHS, bestMonths } from '../data/places'
import { places, placePath, useIntro, TLink, Chars, Words, Eyebrow } from '../lib/core'
import { RiseIn, Magnetic } from '../components/fx'

const moods = [['historical', 'Heritage'], ['nature', 'Wild'], ['modern', 'Urban'], ['beach', 'Beach'], ['spiritual', 'Soulful'], ['adventure', 'Thrill']]

// Hero: three columns of photos drifting in opposite directions
function Hero() {
  const root = useRef(null)
  const cols = [0, 1, 2].map((c) => places.filter((_, i) => i % 3 === c).slice(0, 8))
  useIntro(() => {
    gsap.timeline()
      .from('.pl-title .c', { yPercent: 120, stagger: 0.04, duration: 1.1, ease: 'power4.out' })
      .from('.pl-col', { yPercent: (i) => (i % 2 ? -30 : 30), opacity: 0, duration: 1.6, ease: 'power3.out' }, 0)
  }, root)
  useGSAP(() => {
    gsap.utils.toArray('.pl-col').forEach((c, i) => {
      gsap.to(c.querySelector('.pl-inner'), { yPercent: i % 2 ? 0 : -50, startAt: { yPercent: i % 2 ? -50 : 0 }, duration: 30 + i * 6, ease: 'none', repeat: -1 })
      gsap.to(c, { y: (i % 2 ? 1 : -1) * 200, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    })
  }, { scope: root })
  return (
    <section ref={root} className="relative grid h-screen place-items-center overflow-hidden bg-ink">
      <div className="absolute inset-0 grid -rotate-6 scale-125 grid-cols-3 gap-4 opacity-60">
        {cols.map((c, i) => (
          <div key={i} className="pl-col overflow-hidden">
            <div className="pl-inner flex flex-col gap-4">{[...c, ...c].map((p, j) => <img key={j} src={p.thumb} alt="" className="h-[40vh] w-full rounded-2xl object-cover" />)}</div>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/40 to-ink" />
      <div className="relative text-center">
        <Eyebrow className="justify-center text-gold">Trip studio</Eyebrow>
        <h1 className="pl-title font-grotesk text-[16vw] font-extrabold uppercase leading-[.8] tracking-tighter"><Chars text="Plan" /><br /><span className="font-display font-light normal-case italic text-coral"><Chars text="it right." /></span></h1>
      </div>
    </section>
  )
}

function Planner() {
  const root = useRef(null)
  const [mood, setMood] = useState(['nature']), [month, setMonth] = useState(new Date().getMonth()), [where, setWhere] = useState('any')
  const [res, setRes] = useState(null)
  const toggle = (k) => setMood((m) => (m.includes(k) ? m.filter((x) => x !== k) : [...m, k]))

  const find = () => {
    const score = (p) => (mood.includes(p.theme) ? 3 : 0) + (bestMonths(p.best).includes(month) ? 2 : 0) + (where === 'any' || where === p.region ? 1 : -9)
    setRes(places.map((p) => [score(p), p]).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0] || Math.random() - 0.5).slice(0, 3).map(([s, p]) => ({ ...p, match: Math.round((s / 6) * 100) })))
  }
  useGSAP(() => {
    if (!res) return
    gsap.fromTo('.r-card', { y: 100, rotateX: -40, opacity: 0 }, { y: 0, rotateX: 0, opacity: 1, stagger: 0.12, duration: 1, ease: 'power4.out', onComplete: () => ScrollTrigger.refresh() })
    gsap.fromTo('.r-match', { innerText: 0 }, { innerText: (i, el) => el.dataset.v, snap: { innerText: 1 }, duration: 1.4, ease: 'power2.out' })
  }, { scope: root, dependencies: [res] })

  const chip = (on) => `rounded-full border px-5 py-2.5 text-sm transition-all duration-300 ${on ? 'border-coral bg-coral text-white' : 'border-ink/20 hover:border-ink'}`
  return (
    <section ref={root} className="bg-sand px-5 py-28 text-ink md:px-12">
      <RiseIn className="mb-14 max-w-4xl font-display text-5xl font-light md:text-7xl"><Words text="Three questions." /><Words text="Three perfect places." className="italic text-coral" /></RiseIn>
      <div className="grid gap-10 md:grid-cols-3">
        <div><p className="mb-4 font-grotesk text-sm">01 — What's your mood?</p><div className="flex flex-wrap gap-2">{moods.map(([k, l]) => <button key={k} onClick={() => toggle(k)} className={chip(mood.includes(k))}>{l}</button>)}</div></div>
        <div><p className="mb-4 font-grotesk text-sm">02 — When are you going?</p><div className="grid grid-cols-6 gap-1.5">{MONTHS.map((m, i) => <button key={m} onClick={() => setMonth(i)} className={chip(month === i) + ' !px-0'}>{m}</button>)}</div></div>
        <div><p className="mb-4 font-grotesk text-sm">03 — Where?</p><div className="flex flex-wrap gap-2">{[['any', 'Anywhere'], ['india', 'India'], ['world', 'Abroad']].map(([k, l]) => <button key={k} onClick={() => setWhere(k)} className={chip(where === k)}>{l}</button>)}</div></div>
      </div>
      <Magnetic className="mt-12"><button onClick={find} data-cursor="Go" className="rounded-full bg-ink px-10 py-5 text-sm uppercase tracking-widest text-sand transition hover:bg-coral">Find my trip →</button></Magnetic>
      {res && (
        <div className="mt-16 grid gap-5 [perspective:1200px] md:grid-cols-3">
          {res.length ? res.map((p) => (
            <TLink key={p.id} to={placePath(p)} data-cursor="View" className="r-card group relative block h-[60vh] overflow-hidden rounded-[1.6rem]">
              <img src={p.img} alt={p.name} className="h-full w-full object-cover transition duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent" />
              <span className="absolute right-4 top-4 rounded-full bg-sand px-3 py-1 text-xs text-ink"><span className="r-match" data-v={p.match}>0</span>% match</span>
              <div className="absolute inset-x-5 bottom-5 text-sand"><p className="font-display text-4xl">{p.name}</p><p className="text-sm text-sand/70">{p.country} · best {p.best}</p></div>
            </TLink>
          )) : <p className="font-display text-3xl italic">No match — try another mood or month.</p>}
        </div>
      )}
    </section>
  )
}

const faqs = [
  ['When is the best time to visit India?', 'October to March suits most of the plains, Rajasthan and the south. The Himalaya (Ladakh, Spiti) is best June to September, and the monsoon turns Kerala and the Western Ghats lush from July.'],
  ['Do I need a visa?', 'Most international destinations require a visa or e-visa for Indian passport holders; many (Maldives, Thailand, Indonesia on arrival) are simpler. Always check the official embassy site before booking.'],
  ['How much should I budget?', 'Domestic trips can be comfortable at ₹3–6k per day; Southeast Asia ₹6–10k; Europe, Japan or Australia ₹15k+ per day including stays and transport.'],
  ['How are places picked for Wanderly?', 'A mix of UNESCO heritage, natural wonders and modern icons — balanced across India and the world, with descriptions and imagery from Wikipedia.'],
]

function Faq() {
  const [open, setOpen] = useState(0)
  const root = useRef(null)
  useGSAP(() => {
    root.current.querySelectorAll('.faq-a').forEach((el, i) => gsap.to(el, { height: i === open ? 'auto' : 0, opacity: i === open ? 1 : 0, duration: 0.6, ease: 'power3.inOut' }))
  }, { scope: root, dependencies: [open] })
  return (
    <section ref={root} className="grid gap-10 bg-ink px-5 py-28 md:grid-cols-[1fr_1.6fr] md:px-12">
      <RiseIn className="font-display text-5xl font-light md:text-7xl"><Words text="Good" /><Words text="questions." className="italic text-gold" /></RiseIn>
      <div>
        {faqs.map(([q, a], i) => (
          <div key={q} className="border-b border-white/10">
            <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left text-xl md:text-2xl">
              {q}<span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 transition-transform duration-500 ${open === i ? 'rotate-45 bg-coral' : ''}`}>+</span>
            </button>
            <div className="faq-a h-0 overflow-hidden opacity-0"><p className="pb-6 text-sand/70">{a}</p></div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const root = useRef(null)
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    gsap.timeline().to('.ct-form', { y: -30, opacity: 0, duration: 0.5 }).add(() => setSent(true))
  }
  useGSAP(() => { if (sent) gsap.from('.ct-ok > *', { y: 60, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power4.out' }) }, { scope: root, dependencies: [sent] })
  const field = 'peer w-full border-b border-ink/30 bg-transparent pb-3 pt-6 text-lg outline-none transition-colors focus:border-coral'
  const label = 'pointer-events-none absolute left-0 top-6 text-ink/50 transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:text-coral peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs'
  return (
    <section ref={root} className="bg-gold px-5 py-28 text-ink md:px-12">
      {!sent ? (
        <form onSubmit={submit} className="ct-form mx-auto max-w-3xl">
          <h2 className="mb-10 font-display text-5xl font-light md:text-7xl">Let's sketch your <em>journey.</em></h2>
          <div className="grid gap-8 md:grid-cols-2">
            {[['name', 'Your name', 'text'], ['dest', 'Dream destination', 'text']].map(([n, l, t]) => (
              <label key={n} className="relative block"><input required name={n} type={t} placeholder=" " className={field} /><span className={label}>{l}</span></label>
            ))}
            <label className="relative block md:col-span-2"><textarea name="msg" rows="3" placeholder=" " className={field} /><span className={label}>Tell us about the trip</span></label>
          </div>
          <button className="mt-10 rounded-full bg-ink px-10 py-5 text-sm uppercase tracking-widest text-sand transition hover:bg-coral">Send it ✈</button>
          <p className="mt-4 text-xs text-ink/60">Demo form — nothing is sent or stored.</p>
        </form>
      ) : (
        <div className="ct-ok mx-auto max-w-3xl text-center">
          <p className="text-7xl">✈</p>
          <h2 className="mt-6 font-display text-5xl md:text-7xl">Bon voyage!</h2>
          <p className="mt-4">Your dream trip is noted. Keep exploring while we pack.</p>
          <TLink to="/destinations" className="mt-8 inline-block rounded-full bg-ink px-8 py-4 text-sm text-sand">Browse destinations</TLink>
        </div>
      )}
    </section>
  )
}

export default function Plan() {
  return <><Hero /><Planner /><Faq /><Contact /></>
}
