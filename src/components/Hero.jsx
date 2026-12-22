import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { VIDEO_SCRUB } from '../data/places'
import { Words, useOpen } from './ui'

export default function Hero({ floaters }) {
  const root = useRef(null)
  const open = useOpen()

  useGSAP(() => {
    gsap.set('.hero-fade', { opacity: 0, y: 24 })
    gsap.timeline({ delay: 0.2 })
      .from('.hero-title .w', { yPercent: 120, rotate: 4, duration: 1.2, stagger: 0.08, ease: 'power4.out' })
      .to('.hero-fade', { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, '-=.6')
      .from('.floater', { scale: 0.6, opacity: 0, duration: 1, stagger: 0.15, ease: 'back.out(1.6)' }, '-=.9')

    const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
    gsap.to('.hero-video', { scale: 1.3, yPercent: 12, ease: 'none', scrollTrigger: st })
    gsap.to('.hero-content', { yPercent: -25, opacity: 0, ease: 'none', scrollTrigger: st })

    // mouse parallax on floating cards
    const move = (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5
      gsap.to('.floater', { x: (i) => nx * (i + 1) * -30, y: (i) => ny * (i + 1) * -24, duration: 1.2, ease: 'power3.out' })
    }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, { scope: root })

  return (
    <section id="top" ref={root} className="relative h-screen overflow-hidden grain">
      <video className="hero-video absolute inset-0 h-full w-full object-cover" src={VIDEO_SCRUB} autoPlay muted loop playsInline preload="auto" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/20 to-ink" />
      <div className="hero-content relative z-10 flex h-full flex-col justify-end px-6 pb-24 md:px-16">
        <p className="hero-fade mb-5 text-xs uppercase tracking-[.4em] text-gold">62 destinations · 1 journey</p>
        <h1 className="hero-title font-display text-[13vw] font-light leading-[.92] md:text-[9vw]">
          <Words text="The world is" /><br />
          <Words text="a story." className="italic text-coral" /> <Words text="Walk into it." />
        </h1>
        <div className="hero-fade mt-10 flex flex-wrap items-center gap-5">
          <a href="#journey" data-lenis-link className="rounded-full bg-coral px-8 py-4 text-sm font-medium text-white transition hover:bg-gold hover:text-ink">Begin the journey</a>
          <a href="#explore" className="rounded-full border border-white/30 px-8 py-4 text-sm backdrop-blur transition hover:bg-white/10">Browse all places</a>
        </div>
      </div>

      <div className="absolute right-10 top-28 hidden gap-4 lg:flex">
        {floaters.map((p, i) => (
          <button key={p.wiki} onClick={() => open(p)} className="floater" style={{ marginTop: i * 46 }}>
            <div className="float group relative h-52 w-40 overflow-hidden rounded-2xl border border-white/20 shadow-2xl" style={{ animationDelay: i * 0.8 + 's' }}>
              <img src={p.thumb} alt={p.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 p-3 pt-8 text-left text-xs">{p.name}</span>
            </div>
          </button>
        ))}
      </div>
      <div className="hero-fade absolute bottom-8 right-8 hidden items-center gap-3 text-[10px] uppercase tracking-[.3em] md:flex">
        Scroll <span className="block h-px w-14 origin-left animate-pulse bg-sand" />
      </div>
    </section>
  )
}
