import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Words, useOpen } from './ui'

const chapters = (all) => [
  { n: '01', title: 'Incredible India', color: '#2a0f0a', accent: 'text-coral', copy: 'Marble love letters, Himalayan monasteries, backwater lullabies — a civilisation that you do not visit so much as fall into.', list: all.filter((p) => p.region === 'india') },
  { n: '02', title: 'Echoes of Empire', color: '#1c1608', accent: 'text-gold', copy: 'Walk where emperors, pharaohs and priests once stood. Stone remembers everything the history books forgot.', list: all.filter((p) => p.region === 'world' && p.theme === 'historical') },
  { n: '03', title: 'Cities of Tomorrow', color: '#091a2e', accent: 'text-teal', copy: 'Glass needles, neon canals and gardens in the sky. The present, built boldly enough to feel like the future.', list: all.filter((p) => p.theme === 'modern' && p.region === 'world') },
  { n: '04', title: 'Wild & Blue', color: '#06241f', accent: 'text-teal', copy: 'Fjords, falls, savannas and lagoons — the places that remind us the planet is the original masterpiece.', list: all.filter((p) => p.region === 'world' && ['nature', 'beach', 'adventure', 'spiritual'].includes(p.theme)) },
]

// Horizontal pinned scroll through story chapters
export default function Journey({ places }) {
  const root = useRef(null), track = useRef(null), open = useOpen()
  const chs = chapters(places)

  useGSAP(() => {
    const total = track.current.scrollWidth - innerWidth
    const run = gsap.to(track.current, { x: -total, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + total, pin: true, scrub: 0.8, invalidateOnRefresh: true } })
    gsap.utils.toArray('.jimg').forEach((el) => {
      const d = Number(el.dataset.speed)
      gsap.fromTo(el, { x: d * 90 }, { x: -d * 90, ease: 'none', scrollTrigger: { trigger: el.closest('.panel'), containerAnimation: run, start: 'left right', end: 'right left', scrub: true } })
    })
    gsap.utils.toArray('.panel .reveal').forEach((el) => {
      gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, containerAnimation: run, start: 'left 85%' } })
    })
    gsap.to('.j-prog', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + total, scrub: true } })
  }, { scope: root })

  return (
    <section id="journey" ref={root} className="relative h-screen overflow-hidden">
      <div ref={track} className="flex h-full w-max">
        <div className="panel flex h-full w-screen shrink-0 flex-col justify-center bg-ink px-6 md:px-20">
          <p className="reveal mb-4 text-xs uppercase tracking-[.4em] text-gold">The journey</p>
          <h2 className="reveal font-display text-6xl font-light leading-none md:text-[9vw]">Four chapters.<br /><span className="italic text-coral">One planet.</span></h2>
          <p className="reveal mt-8 max-w-md text-sand/70">Keep scrolling — the story moves sideways. Tap any photograph to open its full guide.</p>
        </div>
        {chs.map((c) => (
          <div key={c.n} className="panel relative flex h-full w-max shrink-0 items-center gap-10 px-6 md:px-20" style={{ background: c.color }}>
            <div className="w-[85vw] shrink-0 md:w-[34vw]">
              <span className={`reveal font-display text-8xl font-light italic ${c.accent} opacity-60`}>{c.n}</span>
              <h3 className="reveal mt-2 font-display text-5xl leading-tight md:text-7xl">{c.title}</h3>
              <p className="reveal mt-6 max-w-sm text-sand/70">{c.copy}</p>
              <p className="reveal mt-6 text-xs uppercase tracking-[.3em] text-sand/50">{c.list.length} destinations</p>
            </div>
            <div className="flex h-[70vh] items-center gap-6">
              {c.list.slice(0, 5).map((p, i) => (
                <button key={p.wiki} onClick={() => open(p)} data-cursor className="reveal group relative shrink-0 overflow-hidden rounded-3xl" style={{ width: i % 2 ? '17vw' : '21vw', minWidth: 190, height: i % 2 ? '45vh' : '62vh', marginTop: i % 2 ? '12vh' : 0 }}>
                  <img data-speed={0.5 + (i % 3) * 0.3} src={p.img} alt={p.name} loading="lazy" className="jimg absolute -inset-x-[20%] inset-y-0 h-full w-[140%] max-w-none object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-left"><p className="font-display text-2xl">{p.name}</p><p className="text-xs text-sand/70">{p.country}</p></div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10"><div className="j-prog h-full origin-left scale-x-0 bg-gradient-to-r from-coral to-gold" /></div>
    </section>
  )
}
