import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { VIDEOS, MONTHS, bestMonths } from '../data/places'
import { places, byId, placePath, useIntro, TLink, Chars, Eyebrow, Words } from '../lib/core'
import { ScrubText, RevealImg, RiseIn, Magnetic } from '../components/fx'

const abs = (u) => (u?.startsWith('//') ? 'https:' + u : u)

function useMedia(p) {
  const [m, setM] = useState({ gallery: [], video: VIDEOS[p.id] || null })
  useEffect(() => {
    let dead = false
    setM({ gallery: [], video: VIDEOS[p.id] || null })
    fetch('https://en.wikipedia.org/api/rest_v1/page/media-list/' + encodeURIComponent(p.id))
      .then((r) => r.json())
      .then((j) => {
        if (dead) return
        const items = j.items || []
        const gallery = items.filter((i) => i.type === 'image' && i.srcset?.length && !/\.(svg|gif)/i.test(i.srcset[0].src)).slice(1, 7).map((i) => abs(i.srcset[i.srcset.length - 1].src))
        const v = items.find((i) => i.type === 'video')
        setM({ gallery, video: VIDEOS[p.id] || abs(v?.original?.source || v?.sources?.[0]?.url) || null })
      }).catch(() => {})
    return () => { dead = true }
  }, [p])
  return m
}

function Video({ src }) {
  const root = useRef(null)
  useGSAP(() => {
    gsap.fromTo('.pv', { clipPath: 'inset(20% 25% 20% 25% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: '+=1200', scrub: true, pin: true } })
    ScrollTrigger.sort(); ScrollTrigger.refresh()
  }, { scope: root })
  return (
    <section ref={root} className="relative h-screen bg-ink">
      <video className="pv absolute inset-0 h-full w-full object-cover" src={src} autoPlay muted loop playsInline preload="metadata" />
      <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[.3em]">Moving pictures</p>
    </section>
  )
}

export default function Place() {
  const { id } = useParams()
  const p = byId(decodeURIComponent(id)) || places[0]
  const root = useRef(null)
  const { gallery, video } = useMedia(p)
  const next = places[(p.i + 1) % places.length]
  const related = places.filter((x) => x.theme === p.theme && x.id !== p.id).slice(0, 3)
  const best = bestMonths(p.best)

  useIntro(() => {
    gsap.timeline()
      .from('.p-hero', { clipPath: 'inset(48% 0% 48% 0%)', duration: 1.4, ease: 'power4.inOut' })
      .from('.p-hero img', { scale: 1.5, duration: 1.8, ease: 'power3.out' }, 0)
      .from('.p-title .c', { yPercent: 120, stagger: 0.03, duration: 1, ease: 'power4.out' }, 0.7)
      .from('.p-fade', { y: 20, opacity: 0, stagger: 0.08, duration: 0.7 }, 1)
  }, root)

  useGSAP(() => {
    const st = { trigger: '.p-hero', start: 'top top', end: 'bottom top', scrub: true }
    gsap.to('.p-hero img', { yPercent: 25, ease: 'none', scrollTrigger: st })
    gsap.to('.p-title', { yPercent: -80, opacity: 0.2, ease: 'none', scrollTrigger: st })
    gsap.from('.m-bar', { scaleY: 0, transformOrigin: 'bottom', stagger: 0.04, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.months', start: 'top 85%' } })
    gsap.from('.nx-img', { clipPath: 'inset(0 50% 0 50%)', ease: 'none', scrollTrigger: { trigger: '.nx', start: 'top bottom', end: 'center center', scrub: true } })
    ScrollTrigger.refresh()
  }, { scope: root, dependencies: [p.id], revertOnUpdate: true })

  return (
    <div ref={root} key={p.id} className="bg-ink">
      <section className="relative h-screen">
        <div className="p-hero absolute inset-0 overflow-hidden" style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
          <img src={p.img} alt={p.name} className="h-[120%] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/40" />
        </div>
        <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-10 md:px-12">
          <div className="p-fade mb-4 flex flex-wrap gap-2 text-[10px] uppercase tracking-[.25em]">
            <TLink to="/destinations" className="rounded-full bg-sand px-3 py-1 text-ink">← Atlas</TLink>
            <span className="rounded-full border border-sand/40 px-3 py-1">{p.region === 'india' ? 'India' : 'International'}</span>
            <span className="rounded-full border border-sand/40 px-3 py-1">{p.theme}</span>
          </div>
          <h1 className="p-title font-grotesk text-[13vw] font-extrabold uppercase leading-[.82] tracking-tighter md:text-[10vw]"><Chars text={p.name} /></h1>
          <div className="p-fade mt-4 flex flex-wrap justify-between gap-4 text-sm text-sand/80">
            <span>{p.country}</span><span>{Math.abs(p.lat).toFixed(3)}° {p.lat >= 0 ? 'N' : 'S'}, {Math.abs(p.lng).toFixed(3)}° {p.lng >= 0 ? 'E' : 'W'}</span><span>Best · {p.best}</span>
          </div>
        </div>
      </section>

      <section className="grid gap-12 px-5 py-28 md:grid-cols-[1fr_2fr] md:px-12">
        <aside className="md:sticky md:top-28 md:h-fit">
          <Eyebrow className="text-gold">Field notes</Eyebrow>
          <p className="font-display text-3xl italic leading-tight text-gold">“{p.tag}.”</p>
          <dl className="mt-10 divide-y divide-white/10 border-y border-white/10 text-sm">
            {[['Location', p.country], ['Type', p.theme], ['Best season', p.best], ['Coordinates', `${p.lat.toFixed(2)}, ${p.lng.toFixed(2)}`]].map(([k, v]) => (
              <div key={k} className="flex justify-between py-3"><dt className="text-sand/50">{k}</dt><dd className="capitalize">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <a href={p.url} target="_blank" rel="noreferrer" className="rounded-full bg-coral px-5 py-2.5 text-white hover:bg-gold hover:text-ink">Wikipedia ↗</a>
            <a href={`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/30 px-5 py-2.5 hover:bg-white/10">Map ↗</a>
          </div>
        </aside>
        <div>
          <ScrubText key={p.id} className="font-display text-3xl font-light leading-snug md:text-5xl" parts={[p.extract || p.tag]} />
          <div className="months mt-20">
            <Eyebrow className="text-teal">When to go</Eyebrow>
            <div className="flex h-40 items-end gap-1.5 md:gap-3">
              {MONTHS.map((m, i) => (
                <div key={m} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <div className={`m-bar w-full rounded-t-lg ${best.includes(i) ? 'bg-gradient-to-t from-coral to-gold' : 'bg-white/10'}`} style={{ height: best.includes(i) ? `${70 + ((i * 37) % 30)}%` : '18%' }} />
                  <span className={`text-[10px] uppercase ${best.includes(i) ? 'text-gold' : 'text-sand/40'}`}>{m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {gallery.length > 2 && (
        <section className="px-5 pb-28 md:px-12">
          <RiseIn className="mb-12 font-display text-5xl font-light md:text-7xl"><Words text="Through the" /><Words text="lens" className="italic text-coral" /></RiseIn>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-12">
            {gallery.map((g, i) => (
              <RevealImg key={g} src={g} alt={`${p.name} photo`} className={`rounded-2xl ${['md:col-span-7 h-[60vh]', 'md:col-span-5 h-[40vh] md:mt-40', 'md:col-span-4 h-[45vh]', 'md:col-span-8 h-[55vh]', 'md:col-span-6 h-[50vh]', 'md:col-span-6 h-[35vh] md:mt-24'][i % 6]}`} />
            ))}
          </div>
        </section>
      )}

      {video && <Video src={video} />}

      {related.length > 0 && (
        <section className="px-5 py-28 md:px-12">
          <Eyebrow className="text-gold">If you like {p.name}</Eyebrow>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <TLink key={r.id} to={placePath(r)} data-cursor="View" className="group relative block h-80 overflow-hidden rounded-2xl">
                <img src={r.thumb} alt={r.name} loading="lazy" className="h-full w-full object-cover transition duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-ink/40 transition group-hover:bg-ink/10" />
                <p className="absolute bottom-5 left-5 font-display text-3xl">{r.name}</p>
              </TLink>
            ))}
          </div>
        </section>
      )}

      <TLink to={placePath(next)} data-cursor="Next" className="nx group relative block h-[80vh] overflow-hidden">
        <img src={next.img} alt={next.name} className="nx-img absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-105" />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="relative flex h-full flex-col items-center justify-center text-center">
          <p className="text-[11px] uppercase tracking-[.4em]">Next destination</p>
          <h2 className="mt-4 font-grotesk text-[12vw] font-extrabold uppercase leading-none tracking-tighter transition-transform duration-700 group-hover:scale-105">{next.name}</h2>
          <Magnetic className="mt-6"><span className="grid h-20 w-20 place-items-center rounded-full bg-coral text-2xl">→</span></Magnetic>
        </div>
      </TLink>
    </div>
  )
}
