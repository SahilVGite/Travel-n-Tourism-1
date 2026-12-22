import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { VIDEOS } from '../data/places'
import { Tag } from './ui'

const abs = (u) => (u?.startsWith('//') ? 'https:' + u : u)

export default function Modal({ place: p, onClose, onNav }) {
  const root = useRef(null), scroller = useRef(null)
  const [gallery, setGallery] = useState([]), [video, setVideo] = useState(VIDEOS[p.wiki] || null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.35 })
      gsap.fromTo('.m-panel', { yPercent: 8, scale: 0.96, opacity: 0 }, { yPercent: 0, scale: 1, opacity: 1, duration: 0.7, ease: 'power4.out' })
      gsap.from('.m-in', { y: 30, opacity: 0, stagger: 0.08, duration: 0.7, delay: 0.25, ease: 'power3.out' })
    }, root)
    scroller.current?.scrollTo(0, 0)
    return () => ctx.revert()
  }, [p])

  useEffect(() => {
    let dead = false
    setGallery([]); setVideo(VIDEOS[p.wiki] || null)
    fetch('https://en.wikipedia.org/api/rest_v1/page/media-list/' + encodeURIComponent(p.wiki))
      .then((r) => r.json())
      .then((j) => {
        if (dead) return
        const items = j.items || []
        setGallery(items.filter((i) => i.type === 'image' && i.srcset?.length && !/\.svg/i.test(i.srcset[0].src)).slice(0, 7).map((i) => abs(i.srcset[i.srcset.length - 1].src)))
        const v = items.find((i) => i.type === 'video')
        const src = abs(v?.original?.source || v?.sources?.[0]?.url)
        if (src && !VIDEOS[p.wiki]) setVideo(src)
      }).catch(() => {})
    return () => { dead = true }
  }, [p])

  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') onNav(1); if (e.key === 'ArrowLeft') onNav(-1) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [onClose, onNav])

  const onScroll = (e) => gsap.set('.m-hero-img', { y: e.currentTarget.scrollTop * 0.35 })
  const facts = [['Best time', p.best], ['Region', p.region === 'india' ? 'India' : 'International'], ['Type', p.theme], ['Coordinates', `${p.lat.toFixed(2)}°, ${p.lng.toFixed(2)}°`]]

  return (
    <div ref={root} className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/80 p-0 backdrop-blur-md md:p-8" onClick={onClose} role="dialog" aria-modal="true" aria-label={p.name}>
      <div className="m-panel relative h-full w-full max-w-5xl overflow-hidden bg-night md:rounded-[2rem]" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-ink/70 text-xl backdrop-blur hover:bg-coral">✕</button>
        <div ref={scroller} onScroll={onScroll} data-lenis-prevent className="h-full overflow-y-auto">
          <div className="relative h-[55vh] overflow-hidden">
            <img src={p.img} alt={p.name} className="m-hero-img absolute inset-0 h-[115%] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
              <div className="m-in mb-3 flex gap-2"><Tag>{p.theme}</Tag><Tag>{p.region === 'india' ? 'India' : 'International'}</Tag></div>
              <h2 className="m-in font-display text-5xl font-light leading-none md:text-8xl">{p.name}</h2>
              <p className="m-in mt-2 text-sand/70">{p.country}</p>
            </div>
          </div>
          <div className="grid gap-10 p-6 md:grid-cols-[1.6fr_1fr] md:p-12">
            <div>
              <p className="m-in font-display text-2xl italic text-gold">{p.tag}</p>
              <p className="m-in mt-6 text-lg leading-relaxed text-sand/85">{p.extract}</p>
              <div className="m-in mt-8 flex flex-wrap gap-3">
                <a href={p.url} target="_blank" rel="noreferrer" className="rounded-full bg-coral px-6 py-3 text-sm font-medium text-white hover:bg-gold hover:text-ink">Read the full story ↗</a>
                <a href={`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/30 px-6 py-3 text-sm hover:bg-white/10">Open in Maps ↗</a>
              </div>
            </div>
            <dl className="m-in grid h-fit grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 text-sm md:grid-cols-1">
              {facts.map(([k, v]) => <div key={k} className="bg-night p-4"><dt className="text-[10px] uppercase tracking-[.25em] text-sand/50">{k}</dt><dd className="mt-1 capitalize">{v}</dd></div>)}
            </dl>
          </div>
          {video && (
            <div className="px-6 pb-8 md:px-12">
              <p className="mb-3 text-xs uppercase tracking-[.3em] text-teal">Watch</p>
              <video key={video} src={video} controls muted playsInline preload="metadata" className="w-full rounded-2xl bg-black" />
            </div>
          )}
          {gallery.length > 1 && (
            <div className="px-6 pb-8 md:px-12">
              <p className="mb-3 text-xs uppercase tracking-[.3em] text-teal">Gallery</p>
              <div className="columns-2 gap-3 md:columns-3 [&>img]:mb-3">
                {gallery.map((g) => <img key={g} src={g} alt={`${p.name} gallery`} loading="lazy" onError={(e) => e.currentTarget.remove()} className="w-full rounded-xl transition hover:scale-[1.02]" />)}
              </div>
            </div>
          )}
          <div className="flex justify-between border-t border-white/10 p-6 text-sm md:px-12">
            <button onClick={() => onNav(-1)} className="hover:text-coral">← Previous place</button>
            <button onClick={() => onNav(1)} className="hover:text-coral">Next place →</button>
          </div>
          <p className="px-6 pb-8 text-[11px] text-sand/40 md:px-12">Text and images from Wikipedia &amp; Wikimedia Commons under their respective free licences.</p>
        </div>
      </div>
    </div>
  )
}
