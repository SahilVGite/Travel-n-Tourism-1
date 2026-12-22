import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { CLIPS } from '../data/places'
import { places, byId, placePath, useIntro, TLink, Chars, Words, Eyebrow, Tag } from '../lib/core'
import { MaskVideo, ScrubText, RiseIn, Magnetic, Marquee } from '../components/fx'

function Hero() {
  const root = useRef(null)
  useIntro(() => {
    gsap.timeline()
      .from('.h-vid-wrap', { clipPath: 'inset(30% 30% 30% 30% round 30px)', duration: 1.6, ease: 'power4.inOut' })
      .from('.h-vid', { scale: 1.6, duration: 1.6, ease: 'power4.inOut' }, 0)
      .from('.h-title .c', { yPercent: 120, stagger: 0.035, duration: 1.1, ease: 'power4.out' }, 0.7)
      .from('.h-fade', { y: 30, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out' }, 1.1)
  }, root)
  useGSAP(() => {
    const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
    gsap.to('.h-vid-wrap', { clipPath: 'inset(7% 5% 7% 5% round 36px)', ease: 'none', scrollTrigger: st })
    gsap.to('.h-title', { yPercent: -60, ease: 'none', scrollTrigger: st })
    gsap.to('.h-line-1', { xPercent: -18, ease: 'none', scrollTrigger: st })
    gsap.to('.h-line-2', { xPercent: 14, ease: 'none', scrollTrigger: st })
  }, { scope: root })

  return (
    <section ref={root} className="relative h-[110vh] overflow-hidden">
      <div className="h-vid-wrap absolute inset-0" style={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }}>
        <video className="h-vid h-full w-full object-cover" src={CLIPS.coast} autoPlay muted loop playsInline preload="auto" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink/80" />
      </div>
      <div className="relative z-10 flex h-screen flex-col justify-end px-5 pb-10 md:px-12">
        <div className="h-fade mb-auto mt-28 flex justify-between text-[11px] uppercase tracking-[.3em]">
          <span>Est. on the road</span><span className="hidden md:block">Scroll to set off ↓</span>
        </div>
        <h1 className="h-title font-grotesk font-extrabold uppercase leading-[.82] tracking-tighter">
          <span className="h-line-1 block text-[17vw]"><Chars text="Wander" /></span>
          <span className="h-line-2 block text-right font-display text-[15vw] font-light normal-case italic tracking-tight text-gold"><Chars text="further." /></span>
        </h1>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <p className="h-fade max-w-sm text-sand/80">A cinematic atlas of 62 places — from Himalayan monasteries to neon megacities — told one scroll at a time.</p>
          <Magnetic className="h-fade"><TLink to="/destinations" data-cursor="Go" className="grid h-28 w-28 place-items-center rounded-full bg-coral text-xs font-semibold uppercase tracking-widest text-white">Explore</TLink></Magnetic>
        </div>
      </div>
    </section>
  )
}

// A 3D cylinder of postcards rotating with scroll
function Ring() {
  const root = useRef(null)
  const list = ['Taj_Mahal', 'Machu_Picchu', 'Santorini', 'Tokyo', 'Petra', 'Ladakh', 'Bora_Bora', 'Colosseum', 'Banff_National_Park', 'Angkor_Wat', 'Burj_Khalifa', 'Cappadocia'].map(byId)
  useGSAP(() => {
    const n = list.length, cards = gsap.utils.toArray('.ring-card')
    const R = () => Math.max(300, Math.min(innerWidth * 0.42, 620))
    // rotate first, then push out along the card's own Z axis
    const place = () => cards.forEach((c, i) => { c.style.transform = `translate(-50%,-50%) rotateY(${(360 / n) * i}deg) translateZ(${R()}px)` })
    place(); addEventListener('resize', place)
    const name = root.current.querySelector('.ring-name')
    let cur = -1
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: '+=3200', pin: true, scrub: 1,
      onUpdate: (s) => {
        const i = Math.round(s.progress * (n - 1)) % n
        if (i !== cur) { cur = i; gsap.fromTo(name, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }); name.textContent = list[i].name }
      } } })
      .fromTo('.ring', { rotateY: 0, rotateX: -14, z: -400 }, { rotateY: -(360 / n) * (n - 1), rotateX: 6, z: -200, ease: 'none' })
      .fromTo('.ring-bg', { scale: 1 }, { scale: 1.3, ease: 'none' }, 0)
    return () => removeEventListener('resize', place)
  }, { scope: root })

  return (
    <section ref={root} className="relative h-screen overflow-hidden bg-ink">
      <div className="ring-bg absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,#1f2c55_0%,#0a1020_60%)]" />
      <div className="absolute inset-x-0 top-24 z-10 text-center">
        <Eyebrow className="justify-center text-gold">Twelve postcards</Eyebrow>
        <div className="h-[1.1em] overflow-hidden font-display text-5xl italic md:text-7xl"><p className="ring-name">Taj Mahal</p></div>
      </div>
      <div className="absolute inset-0 [perspective:1400px]">
        <div className="ring absolute left-1/2 top-[58%] [transform-style:preserve-3d]">
          {list.map((p) => (
            <TLink key={p.id} to={placePath(p)} data-cursor="View" className="ring-card group absolute left-0 top-0 block h-[44vh] w-[30vh] overflow-hidden rounded-2xl border border-white/15 shadow-2xl [backface-visibility:hidden]">
              <img src={p.thumb} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute bottom-3 left-4 text-sm">{p.country}</span>
            </TLink>
          ))}
        </div>
      </div>
      <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[.3em] text-sand/50">Scroll to spin</p>
    </section>
  )
}

const cats = [
  { k: 'india', t: 'Incredible India', d: 'Marble mausoleums, desert forts, tea hills and the Ganges at dawn.', img: 'Hawa_Mahal', bg: '#ff6a4d' },
  { k: 'historical', t: 'Echoes of Empire', d: 'Walk where pharaohs, emperors and Inca kings once stood.', img: 'Petra', bg: '#f6b94a' },
  { k: 'modern', t: 'Cities of Tomorrow', d: 'Glass needles, neon canals and gardens growing into the sky.', img: 'Gardens_by_the_Bay', bg: '#19c3b1' },
  { k: 'nature', t: 'Wild Earth', d: 'Fjords, falls, savannas — the planet as the original masterpiece.', img: 'Zhangjiajie_National_Forest_Park', bg: '#a3c45a' },
  { k: 'beach', t: 'Island Time', d: 'Lagoons in impossible blues, and nowhere to be.', img: 'Maldives', bg: '#7fb8ff' },
]

// Cards pin and stack on top of each other; the covered one sinks back.
function Stack() {
  const root = useRef(null)
  useGSAP(() => {
    const cards = gsap.utils.toArray('.stk')
    cards.forEach((c, i) => {
      gsap.fromTo(c.querySelector('.stk-img'), { clipPath: 'inset(15% 15% 15% 15% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top top', scrub: true } })
      if (i === cards.length - 1) return
      ScrollTrigger.create({ trigger: c, start: 'top top', endTrigger: cards[cards.length - 1], end: 'top top', pin: true, pinSpacing: false })
      gsap.to(c.querySelector('.stk-inner'), { scale: 0.88, rotateX: 8, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top top', scrub: true } })
    })
  }, { scope: root })
  return (
    <section ref={root} className="relative bg-ink">
      <div className="px-5 pb-16 pt-32 md:px-12">
        <Eyebrow className="text-teal">Five ways to travel</Eyebrow>
        <RiseIn className="max-w-4xl font-display text-5xl font-light leading-[1.02] md:text-8xl"><Words text="Pick a mood," /><Words text="we'll find the place." className="italic text-gold" /></RiseIn>
      </div>
      {cats.map((c, i) => (
        <div key={c.k} className="stk h-screen px-3 py-3 md:px-6 md:py-6 [perspective:1200px]">
          <div className="stk-inner relative grid h-full origin-top grid-rows-[1fr_auto] overflow-hidden rounded-[2rem] text-ink md:grid-cols-[1fr_1.3fr] md:grid-rows-1" style={{ background: c.bg }}>
            <div className="flex flex-col justify-between p-7 md:p-12">
              <span className="font-grotesk text-8xl font-extrabold opacity-20 md:text-[10rem]">0{i + 1}</span>
              <div>
                <h3 className="font-display text-5xl leading-none md:text-7xl">{c.t}</h3>
                <p className="mt-4 max-w-sm text-lg">{c.d}</p>
                <TLink to={`/destinations?f=${c.k}`} data-cursor="Open" className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-sm text-sand transition hover:gap-6">
                  {places.filter((p) => p.region === c.k || p.theme === c.k).length} places →
                </TLink>
              </div>
            </div>
            <div className="stk-img relative order-first m-3 overflow-hidden md:order-none"><img src={byId(c.img).img} alt={c.t} className="absolute inset-0 h-full w-full object-cover" /></div>
          </div>
        </div>
      ))}
    </section>
  )
}

function Cta() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.fromTo('.cta-text', { backgroundPosition: '50% 0%' }, { backgroundPosition: '50% 100%', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    gsap.from('.cta-text', { scale: 0.7, opacity: 0, duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: root.current, start: 'top 70%' } })
  }, { scope: root })
  return (
    <section ref={root} className="relative overflow-hidden bg-ink px-5 py-32 text-center md:px-12">
      <Eyebrow className="justify-center text-coral">Your turn</Eyebrow>
      <h2 className="cta-text bg-cover bg-clip-text font-grotesk text-[26vw] font-extrabold uppercase leading-[.8] tracking-tighter text-transparent" style={{ backgroundImage: `url(${byId('Halong_Bay').img})`, backgroundSize: '100% 220%' }}>Go.</h2>
      <p className="mx-auto mt-8 max-w-md text-sand/70">Tell us your mood and month — our planner matches you with places at their very best.</p>
      <Magnetic className="mt-10"><TLink to="/plan" data-cursor="Plan" className="grid h-36 w-36 place-items-center rounded-full border border-sand/40 text-xs uppercase tracking-widest transition hover:bg-sand hover:text-ink">Plan a trip</TLink></Magnetic>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={places.slice(0, 20).map((p) => p.name)} className="border-y border-white/10 bg-ink py-6 font-display text-5xl font-light italic md:text-7xl" />
      <section className="bg-ink px-5 py-32 md:px-12">
        <Eyebrow className="text-gold">The manifesto</Eyebrow>
        <ScrubText className="max-w-6xl font-display text-4xl font-light leading-[1.15] md:text-7xl" parts={[
          'We believe travel is the', { img: byId('Varanasi').thumb }, 'only thing you buy that makes you richer. From the ghats of Varanasi to the', { img: byId('Santorini').thumb }, 'white domes of Santorini, every place here is a chapter — and you write the', { img: byId('Machu_Picchu').thumb }, 'ending.',
        ]} />
      </section>
      <MaskVideo text="Explore" src={CLIPS.drone}>
        <Tag className="mb-6 text-sand">Chapter one</Tag>
        <h2 className="font-display text-5xl font-light md:text-8xl">Fall into the <em className="text-gold">wild.</em></h2>
        <p className="mt-6 max-w-md text-sand/80">Drone footage diving into Vøringsfossen, Norway — the kind of place that rearranges you.</p>
      </MaskVideo>
      <Ring />
      <Stack />
      <Cta />
    </>
  )
}
