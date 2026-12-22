import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { places } from '../lib/core'

const pics = ['Taj_Mahal', 'Santorini', 'Machu_Picchu', 'Tokyo', 'Ladakh', 'Bora_Bora', 'Petra'].map((id) => places.find((p) => p.id === id))

// Counts real image loading, cycles a photo strip, then wipes away.
export default function Loader({ onDone }) {
  const root = useRef(null)
  useEffect(() => {
    const q = gsap.utils.selector(root)
    let dead = false
    const prog = { v: 0 }
    let loaded = 0
    const total = pics.length + 1
    const bump = () => { loaded++; gsap.to(prog, { v: (loaded / total) * 100, duration: 0.6, ease: 'power2.out', onUpdate: () => { q('.ld-num')[0].textContent = String(Math.round(prog.v)).padStart(3, '0') } }) }
    pics.forEach((p) => { const im = new Image(); im.onload = im.onerror = bump; im.src = p.thumb })
    ;(document.fonts?.ready || Promise.resolve()).then(bump)

    const intro = gsap.timeline()
      .from(q('.ld-brand .c'), { yPercent: 110, stagger: 0.05, duration: 0.9, ease: 'power4.out' })
      .from(q('.ld-frame'), { clipPath: 'inset(50% 50% 50% 50%)', duration: 0.9, ease: 'power4.inOut' }, 0.2)
    const cycle = gsap.timeline({ repeat: -1 })
    q('.ld-pic').forEach((el, i) => cycle.set(el, { autoAlpha: 1, zIndex: i + 1 }, i * 0.28).fromTo(el, { scale: 1.3 }, { scale: 1, duration: 0.6 }, i * 0.28))

    const minTime = new Promise((r) => setTimeout(r, 2400))
    const maxTime = new Promise((r) => setTimeout(r, 6000))
    const done = new Promise((r) => { const t = setInterval(() => { if (loaded >= total) { clearInterval(t); r() } }, 100) })
    Promise.all([minTime, Promise.race([done, maxTime])]).then(() => {
      if (dead) return
      gsap.to(prog, { v: 100, duration: 0.3, onUpdate: () => { q('.ld-num')[0].textContent = String(Math.round(prog.v)).padStart(3, '0') } })
      gsap.timeline({ delay: 0.35, onComplete: () => { cycle.kill(); onDone() } })
        .to(q('.ld-brand .c'), { yPercent: -110, stagger: 0.03, duration: 0.6, ease: 'power3.in' })
        .to(q('.ld-meta'), { opacity: 0, duration: 0.3 }, '<')
        .to(q('.ld-frame'), { clipPath: 'inset(0% 0% 0% 0%)', width: '100vw', height: '100vh', borderRadius: 0, duration: 1, ease: 'power4.inOut' }, '-=.2')
        .to(root.current, { clipPath: 'polygon(0 0,100% 0,100% 0%,0 0%)', duration: 1, ease: 'power4.inOut' }, '+=.1')
    })
    return () => { dead = true; intro.kill(); cycle.kill() }
  }, [onDone])

  return (
    <div ref={root} className="fixed inset-0 z-[200] grid place-items-center overflow-hidden bg-ink" style={{ clipPath: 'polygon(0 0,100% 0,100% 100%,0 100%)' }}>
      <div className="ld-frame absolute left-1/2 top-1/2 h-[34vh] w-[24vh] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl" style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
        {pics.map((p) => <img key={p.id} src={p.thumb} alt="" className="ld-pic invisible absolute inset-0 h-full w-full object-cover" />)}
        <div className="absolute inset-0 bg-ink/30" />
      </div>
      <h1 className="ld-brand relative z-10 font-grotesk text-[18vw] font-extrabold uppercase leading-none tracking-tighter mix-blend-difference md:text-[13vw]">
        {[...'Wanderly'].map((c, i) => <span key={i} className="inline-block overflow-hidden align-bottom"><span className="c inline-block">{c}</span></span>)}
      </h1>
      <div className="ld-meta absolute inset-x-6 bottom-6 flex items-end justify-between md:inset-x-12">
        <p className="max-w-[14rem] text-[11px] uppercase tracking-[.3em] text-sand/60">Packing 62 destinations into your browser</p>
        <p className="ld-num font-grotesk text-7xl font-light tabular-nums md:text-9xl">000</p>
      </div>
    </div>
  )
}
