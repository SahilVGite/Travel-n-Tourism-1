import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { VIDEO_SCRUB } from '../data/places'

const chapters = [
  ['I', 'Wake', 'Every journey begins as a quiet restlessness — a map you cannot stop looking at.'],
  ['II', 'Wander', 'The road narrows, the horizon opens. You stop counting days and start collecting moments.'],
  ['III', 'Wonder', 'Cliffs, coasts and cities you have only dreamt about rise up and rearrange you.'],
  ['IV', 'Return', 'You come home the same person, but with a larger world folded inside.'],
]

// Pinned section: scrolling scrubs the video's playhead.
export default function Story() {
  const root = useRef(null), vid = useRef(null)

  useGSAP(() => {
    const v = vid.current
    const proxy = { p: 0 }
    const seek = () => { if (v.duration && Math.abs(v.currentTime - proxy.p * v.duration) > 0.03) v.currentTime = proxy.p * v.duration }
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: '+=4200', pin: true, scrub: 0.6 } })
    tl.to(proxy, { p: 1, duration: chapters.length, ease: 'none', onUpdate: seek }, 0)
      .fromTo('.s-bar', { scaleX: 0 }, { scaleX: 1, duration: chapters.length, ease: 'none' }, 0)
    chapters.forEach((_, i) => {
      tl.fromTo(`.chap-${i}`, { opacity: 0, y: 60, filter: 'blur(12px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.35 }, i + 0.1)
      if (i < chapters.length - 1) tl.to(`.chap-${i}`, { opacity: 0, y: -60, filter: 'blur(12px)', duration: 0.3 }, i + 0.7)
    })
  }, { scope: root })

  return (
    <section ref={root} className="relative h-screen overflow-hidden bg-ink">
      <video ref={vid} src={VIDEO_SCRUB} muted playsInline preload="auto" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/45" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0a1020_100%)]" />
      {chapters.map(([n, t, d], i) => (
        <div key={n} className={`chap-${i} absolute inset-0 flex flex-col items-center justify-center px-6 text-center opacity-0`}>
          <span className="mb-3 text-xs uppercase tracking-[.5em] text-gold">Chapter {n}</span>
          <h2 className="font-display text-[22vw] font-light italic leading-none md:text-[14vw]">{t}</h2>
          <p className="mt-4 max-w-md text-lg text-sand/80">{d}</p>
        </div>
      ))}
      <div className="absolute inset-x-6 bottom-8 flex items-center gap-4 text-[10px] uppercase tracking-[.3em] md:inset-x-16">
        <span>Scroll to play</span>
        <div className="h-px flex-1 bg-white/20"><div className="s-bar h-full origin-left bg-coral" /></div>
      </div>
    </section>
  )
}
