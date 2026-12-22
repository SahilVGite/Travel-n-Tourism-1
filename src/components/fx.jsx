import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { TLink } from '../lib/core'

// Giant text cut out of a black layer so the video shows through the letters.
// Pinned: on scroll the letters scale up until the video fills the screen.
export function MaskVideo({ text, src, children, origin = '50% 50%' }) {
  const root = useRef(null)
  useGSAP(() => {
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: '+=2200', pin: true, scrub: 1 } })
      .to('.mv-text', { scale: 18, transformOrigin: origin, ease: 'power2.in', duration: 1 })
      .to('.mv-layer', { opacity: 0, duration: 0.3 }, 0.7)
      .fromTo('.mv-vid', { scale: 1.25 }, { scale: 1, duration: 1, ease: 'none' }, 0)
      .from('.mv-after > *', { y: 60, opacity: 0, stagger: 0.08, duration: 0.3 }, 0.95)
  }, { scope: root })
  return (
    <section ref={root} className="relative h-screen overflow-hidden bg-ink">
      <video className="mv-vid absolute inset-0 h-full w-full object-cover" src={src} autoPlay muted loop playsInline preload="metadata" />
      <div className="absolute inset-0 bg-ink/35" />
      <div className="mv-layer absolute inset-0 grid place-items-center bg-black mix-blend-multiply">
        <h2 className="mv-text select-none whitespace-nowrap font-grotesk text-[24vw] font-extrabold uppercase leading-none tracking-tighter text-white">{text}</h2>
      </div>
      <div className="mv-after absolute inset-0 flex flex-col items-center justify-center px-6 text-center">{children}</div>
    </section>
  )
}

// Paragraph whose words light up as you scroll; inline image "pills" grow open.
export function ScrubText({ parts, className = '' }) {
  const root = useRef(null)
  useGSAP(() => {
    const st = { trigger: root.current, start: 'top 80%', end: 'bottom 45%', scrub: true }
    gsap.fromTo('.sw', { opacity: 0.12 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: st })
    gsap.fromTo('.pill', { width: 0 }, { width: '2.4em', ease: 'none', scrollTrigger: st })
  }, { scope: root })
  return (
    <p ref={root} className={className}>
      {parts.map((part, i) => typeof part === 'string'
        ? part.split(' ').filter(Boolean).map((w, j) => <span key={i + '-' + j} className="sw">{w} </span>)
        : <span key={i} className="pill mx-1 inline-block h-[.75em] overflow-hidden rounded-full align-middle"><img src={part.img} alt="" className="h-full w-[2.4em] max-w-none object-cover" /></span>)}
    </p>
  )
}

// Image revealed by a clip-path wipe, with inner parallax
export function RevealImg({ src, alt = '', className = '', from = 'inset(100% 0 0 0)' }) {
  const root = useRef(null)
  useGSAP(() => {
    gsap.fromTo(root.current, { clipPath: from }, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: { trigger: root.current, start: 'top 85%' } })
    gsap.fromTo('img', { yPercent: -10, scale: 1.2 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
  }, { scope: root })
  return <div ref={root} className={`overflow-hidden ${className}`}><img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" /></div>
}

// Heading whose words rise in when scrolled into view
export function RiseIn({ as: Tag = 'h2', children, className = '' }) {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from(root.current.querySelectorAll('.w, .c'), { yPercent: 115, rotate: 3, stagger: 0.05, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: root.current, start: 'top 88%' } })
  }, { scope: root })
  return <Tag ref={root} className={className}>{children}</Tag>
}

export function Magnetic({ children, className = '', strength = 0.35, ...rest }) {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    gsap.to(ref.current, { x: (e.clientX - r.left - r.width / 2) * strength, y: (e.clientY - r.top - r.height / 2) * strength, duration: 0.4 })
  }
  const leave = () => gsap.to(ref.current, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,.35)' })
  return <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`inline-block ${className}`} {...rest}>{children}</div>
}

// Scroll-velocity marquee: direction flips with scroll direction, speeds up with velocity
export function Marquee({ items, className = '' }) {
  const root = useRef(null)
  useGSAP(() => {
    const tween = gsap.to('.mq-track', { xPercent: -50, ease: 'none', duration: 40, repeat: -1 })
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', onUpdate: (s) => {
      gsap.to(tween, { timeScale: s.direction * Math.min(6, 1 + Math.abs(s.getVelocity()) / 400), duration: 0.3, overwrite: true })
      gsap.to(tween, { timeScale: s.direction, duration: 1.2, delay: 0.3 })
    } } })
  }, { scope: root })
  return (
    <div ref={root} className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="mq-track inline-flex">
        {[0, 1].map((k) => <div key={k} className="flex shrink-0 items-center">{items.map((t, i) => <span key={i} className="mx-6 flex items-center gap-12">{t}<span className="text-coral">✦</span></span>)}</div>)}
      </div>
    </div>
  )
}

export function Footer() {
  const root = useRef(null)
  useGSAP(() => {
    gsap.from('.ft-big .c', { yPercent: 100, stagger: 0.04, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom bottom', scrub: 1 } })
    // slides down into place while fading in, so no half-clipped line peeks over the edge
    gsap.from('.ft-inner', { yPercent: -40, opacity: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true } })
  }, { scope: root })
  const links = [['/destinations', 'Destinations'], ['/india', 'India'], ['/world', '3D World'], ['/plan', 'Plan a trip']]
  return (
    <footer ref={root} className="relative overflow-hidden bg-sand text-ink">
      <div className="ft-inner px-5 pb-6 pt-24 md:px-12">
        <div className="grid gap-10 md:grid-cols-3">
          <p className="font-display text-3xl font-light leading-tight md:text-4xl">Stories for people who<br /><em className="text-coral">collect horizons.</em></p>
          <ul className="space-y-2 text-sm">{links.map(([to, l]) => <li key={to}><TLink to={to} className="hover:text-coral">→ {l}</TLink></li>)}</ul>
          <p className="text-sm text-ink/60">Images, text &amp; video courtesy of Wikipedia and Wikimedia Commons contributors under free licences. Globe texture via three-globe.</p>
        </div>
        <h2 className="ft-big mt-16 select-none overflow-hidden whitespace-nowrap text-center font-grotesk text-[19vw] font-extrabold uppercase leading-[.8] tracking-tighter">
          {[...'Wanderly'].map((c, i) => <span key={i} className="c inline-block">{c}</span>)}
        </h2>
        <p className="mt-4 flex justify-between text-[11px] uppercase tracking-widest text-ink/50"><span>© {new Date().getFullYear()} Wanderly</span><span>Made with GSAP · Three.js · React</span></p>
      </div>
    </footer>
  )
}
