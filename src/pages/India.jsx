import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { CLIPS } from '../data/places'
import { places, byId, placePath, useIntro, TLink, Chars, Words, Eyebrow } from '../lib/core'
import { MaskVideo, ScrubText, RiseIn, Marquee } from '../components/fx'

const india = places.filter((p) => p.region === 'india')

function Intro() {
  const root = useRef(null)
  useIntro(() => {
    gsap.timeline()
      .from('.i-title .c', { yPercent: 120, stagger: 0.05, duration: 1.2, ease: 'power4.out' })
      .from('.i-img', { clipPath: 'inset(100% 0 0 0)', stagger: 0.12, duration: 1.2, ease: 'power4.inOut' }, 0.2)
      .from('.i-fade', { opacity: 0, y: 20, duration: 0.8 }, '-=.6')
  }, root)
  useGSAP(() => {
    gsap.utils.toArray('.i-img').forEach((el, i) => gsap.to(el, { yPercent: -40 * (i + 1), ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } }))
  }, { scope: root })
  const pics = ['Taj_Mahal', 'Hawa_Mahal', 'Kerala_backwaters'].map(byId)
  return (
    <section ref={root} className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-[#1a0b06] px-5 pb-12 pt-32 md:px-12">
      {pics.map((p, i) => (
        <img key={p.id} src={p.img} alt={p.name} className="i-img absolute rounded-2xl object-cover shadow-2xl"
          style={[{ right: '6%', top: '14%', width: '26vw', height: '36vw' }, { right: '34%', top: '30%', width: '16vw', height: '22vw' }, { right: '18%', top: '58%', width: '20vw', height: '14vw' }][i]} />
      ))}
      <Eyebrow className="i-fade relative text-coral">Chapter · Bhārat</Eyebrow>
      <h1 className="i-title relative font-grotesk text-[20vw] font-extrabold uppercase leading-[.8] tracking-tighter"><Chars text="India" /></h1>
      <p className="i-fade relative mt-6 max-w-md text-sand/75">Twenty-one journeys through a country that is less a destination than a feeling — loud, sacred, ancient and endlessly new.</p>
    </section>
  )
}

// Horizontal pinned track of every Indian destination
function Track() {
  const root = useRef(null), track = useRef(null)
  useGSAP(() => {
    const dist = () => track.current.scrollWidth - innerWidth
    const run = gsap.to(track.current, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } })
    gsap.utils.toArray('.t-card').forEach((c) => {
      gsap.fromTo(c.querySelector('.t-mask'), { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', ease: 'power2.out', scrollTrigger: { trigger: c, containerAnimation: run, start: 'left 95%', end: 'left 45%', scrub: true } })
      gsap.fromTo(c.querySelector('img'), { xPercent: -15 }, { xPercent: 15, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: run, start: 'left right', end: 'right left', scrub: true } })
      gsap.from(c.querySelector('.t-num'), { yPercent: 100, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: run, start: 'left 90%', end: 'left 40%', scrub: true } })
    })
    gsap.to('.t-prog', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), scrub: true } })
  }, { scope: root })
  return (
    <section ref={root} className="relative h-screen overflow-hidden bg-[#1a0b06]">
      <div ref={track} className="flex h-full w-max items-center gap-[6vw] px-[8vw]">
        <div className="w-[70vw] shrink-0 md:w-[32vw]">
          <Eyebrow className="text-gold">The long road</Eyebrow>
          <h2 className="font-display text-6xl font-light leading-none md:text-8xl">From Himalaya<br /><em className="text-coral">to the sea.</em></h2>
        </div>
        {india.map((p, i) => (
          <TLink key={p.id} to={placePath(p)} data-cursor="View" className="t-card group relative block shrink-0" style={{ marginTop: i % 2 ? '14vh' : '-10vh' }}>
            <div className="mb-3 flex items-end gap-3 overflow-hidden">
              <span className="t-num block font-grotesk text-6xl font-extrabold text-coral">{String(i + 1).padStart(2, '0')}</span>
              <span className="pb-2 text-[10px] uppercase tracking-[.25em] text-sand/60">{p.country}</span>
            </div>
            <div className="t-mask relative h-[50vh] w-[70vw] overflow-hidden rounded-2xl md:w-[28vw]">
              <img src={p.img} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-[130%] max-w-none -translate-x-[12%] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent opacity-80 transition group-hover:opacity-40" />
              <div className="absolute inset-x-5 bottom-5">
                <p className="font-display text-4xl">{p.name}</p>
                <p className="max-h-0 overflow-hidden text-sm text-sand/80 transition-all duration-500 group-hover:max-h-12">{p.tag}</p>
              </div>
            </div>
          </TLink>
        ))}
      </div>
      <div className="absolute inset-x-12 bottom-8 h-px bg-white/15"><div className="t-prog h-full origin-left scale-x-0 bg-coral" /></div>
    </section>
  )
}

const seasons = [
  ['Winter', 'Oct – Mar', 'Forts glow gold, desert nights are cool and the Taj sits in soft mist.', ['Jaisalmer_Fort', 'Taj_Mahal', 'Goa']],
  ['Summer', 'Apr – Jun', 'Escape to the hills: monasteries, mountain passes and toy trains.', ['Ladakh', 'Darjeeling', 'Munnar']],
  ['Monsoon', 'Jul – Sep', 'The country turns emerald; Himalayan meadows burst into flower.', ['Valley_of_Flowers_National_Park', 'Kerala_backwaters', 'Rishikesh']],
  ['Festive', 'All year', 'Lamps on the Ganges, langar at the Golden Temple, temple towers ablaze.', ['Varanasi', 'Golden_Temple', 'Meenakshi_Temple']],
]

// Hover accordion: panels expand on hover
function Seasons() {
  const [open, setOpen] = useState(0)
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.sea', { y: 120, opacity: 0, stagger: 0.1, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: root.current, start: 'top 70%' } })
  }, { scope: root })
  return (
    <section ref={root} className="bg-sand px-5 py-28 text-ink md:px-12">
      <RiseIn className="mb-12 font-display text-5xl font-light md:text-8xl"><Words text="Four seasons," /><Words text="four Indias." className="italic text-coral" /></RiseIn>
      <div className="flex h-[75vh] flex-col gap-3 md:flex-row">
        {seasons.map(([t, m, d, ids], i) => (
          <div key={t} onMouseEnter={() => setOpen(i)} onClick={() => setOpen(i)} className="sea relative cursor-pointer overflow-hidden rounded-[1.6rem] transition-[flex] duration-700 ease-[cubic-bezier(.7,0,.2,1)]" style={{ flex: open === i ? 4 : 1 }}>
            <img src={byId(ids[0]).img} alt={t} className={`absolute inset-0 h-full w-full object-cover transition duration-1000 ${open === i ? 'scale-100' : 'scale-125 grayscale'}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
            <div className="absolute inset-x-6 bottom-6 text-sand">
              <p className="text-[10px] uppercase tracking-[.3em] text-gold">{m}</p>
              <h3 className="font-display text-4xl md:text-5xl">{t}</h3>
              <div className={`grid transition-all duration-700 ${open === i ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                  <p className="max-w-md text-sand/80">{d}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{ids.map((id) => <TLink key={id} to={placePath(byId(id))} className="rounded-full bg-sand/15 px-4 py-1.5 text-sm backdrop-blur hover:bg-coral">{byId(id).name} →</TLink>)}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function India() {
  return (
    <>
      <Intro />
      <MaskVideo text="Bhārat" src={CLIPS.india}>
        <h2 className="font-display text-5xl font-light md:text-8xl">Where rivers <em className="text-gold">roar.</em></h2>
        <p className="mt-6 max-w-md text-sand/80">Athirapally Falls, Kerala — the “Niagara of India”, swollen by the monsoon.</p>
      </MaskVideo>
      <section className="bg-[#1a0b06] px-5 py-32 md:px-12">
        <ScrubText className="max-w-6xl font-display text-4xl font-light leading-[1.15] md:text-6xl" parts={[
          'Mughal marble,', { img: byId('Taj_Mahal').thumb }, 'Rajput sandstone, Dravidian towers and Himalayan prayer flags', { img: byId('Ladakh').thumb }, '— India holds more of human history in one country than most continents do in total.',
        ]} />
      </section>
      <Track />
      <Marquee items={india.map((p) => p.name)} className="bg-coral py-5 font-grotesk text-4xl font-extrabold uppercase text-ink md:text-6xl" />
      <Seasons />
    </>
  )
}
