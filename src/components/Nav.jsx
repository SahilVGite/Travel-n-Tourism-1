import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { TLink, byId } from '../lib/core'

export const PAGES = [
  ['/', 'Home', 'Bora_Bora'],
  ['/destinations', 'Destinations', 'Santorini'],
  ['/india', 'India', 'Taj_Mahal'],
  ['/world', '3D World', 'Great_Wall_of_China'],
  ['/plan', 'Plan a trip', 'Cappadocia'],
]

export default function Nav() {
  const [open, setOpen] = useState(false), [scrolled, setScrolled] = useState(false)
  const root = useRef(null), bar = useRef(null), tl = useRef(null)
  const { pathname } = useLocation()
  const pill = scrolled && !open

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60)
    on(); addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  // Once you scroll, the full-width bar shrinks into a floating glass pill so it stays
  // readable over any section; it widens back out at the top of the page.
  useGSAP(() => {
    const el = bar.current, cs = getComputedStyle(el.parentElement)
    const full = el.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
    gsap.fromTo(el, { maxWidth: el.offsetWidth }, {
      maxWidth: pill ? Math.min(980, full) : full, duration: 0.8, ease: 'power4.inOut', overwrite: true,
      onComplete: () => { if (!pill) el.style.maxWidth = '' },
    })
  }, { dependencies: [pill] })

  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true })
      .set('.menu', { display: 'grid' })
      .fromTo('.menu', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'power4.inOut' })
      .from('.menu-link .w', { yPercent: 110, stagger: 0.06, duration: 0.7, ease: 'power4.out' }, '-=.35')
      .from('.menu-prev', { clipPath: 'inset(100% 0 0 0)', duration: 0.9, ease: 'power4.out' }, '<')
      .from('.menu-foot', { opacity: 0, y: 20, duration: 0.5 }, '<.2')
  }, { scope: root })

  const toggle = (v = !open) => {
    setOpen(v)
    if (v) tl.current.timeScale(1).play()
    else tl.current.timeScale(1.6).reverse()
  }
  const preview = (id) => {
    const img = root.current.querySelector('.menu-prev img')
    gsap.fromTo(img, { scale: 1.25, opacity: 0.3 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out' })
    img.src = byId(id).img
  }

  return (
    <div ref={root}>
      <header className="fixed inset-x-0 top-0 z-[120] px-3 pt-3 md:px-6">
        {/* soft scrim keeps the bar legible over bright hero images while at the top */}
        <div aria-hidden className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-ink/70 to-transparent transition-opacity duration-500 ${scrolled || open ? 'opacity-0' : ''}`} />
        <div ref={bar} className={`relative mx-auto flex items-center justify-between gap-6 rounded-full border transition-[background-color,border-color,padding,box-shadow,color] duration-500 ${pill ? 'border-white/10 bg-ink/85 py-2.5 pl-6 pr-4 shadow-[0_16px_40px_-16px_rgba(0,0,0,.7)] backdrop-blur-xl' : 'border-transparent bg-transparent px-2 py-3 md:px-6'} ${open ? 'text-ink' : 'text-sand'}`}>
          <TLink to="/" onClick={() => open && toggle(false)} className="font-grotesk text-xl font-extrabold uppercase tracking-tight">Wanderly<sup className="text-coral">●</sup></TLink>
          <nav className="hidden gap-7 text-[13px] lg:flex">
            {PAGES.slice(1).map(([to, l]) => (
              <TLink key={to} to={to} className={`group relative overflow-hidden ${pathname.startsWith(to) ? (open ? 'underline underline-offset-4' : 'text-coral') : ''}`}>
                <span className="block transition-transform duration-500 group-hover:-translate-y-full">{l}</span>
                <span className="absolute left-0 top-full block transition-transform duration-500 group-hover:-translate-y-full">{l}</span>
              </TLink>
            ))}
          </nav>
          <button onClick={() => toggle()} className={`flex items-center gap-3 rounded-full text-[13px] uppercase tracking-widest transition-colors ${pill ? 'bg-sand/10 px-4 py-2 hover:bg-sand/20' : ''}`} aria-expanded={open}>
            {open ? 'Close' : 'Menu'}
            <span className="relative block h-3 w-7">
              <span className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </header>

      <div className="menu fixed inset-0 z-[110] hidden grid-cols-1 bg-coral px-5 pb-8 pt-28 text-ink md:grid-cols-[1.3fr_1fr] md:px-12">
        <ul className="flex flex-col justify-center">
          {PAGES.map(([to, l, img], i) => (
            <li key={to} className="menu-link border-b border-ink/20" onMouseEnter={() => preview(img)}>
              <TLink to={to} onClick={() => toggle(false)} className="group flex items-baseline gap-5 py-2">
                <span className="font-grotesk text-sm">0{i + 1}</span>
                <span className="overflow-hidden font-display text-5xl font-light leading-none transition-all duration-500 group-hover:pl-6 group-hover:italic md:text-[5.5vw]"><span className="w inline-block">{l}</span></span>
              </TLink>
            </li>
          ))}
        </ul>
        <div className="menu-prev relative hidden overflow-hidden rounded-[2rem] md:block" style={{ clipPath: 'inset(0 0 0 0)' }}>
          <img src={byId('Bora_Bora').img} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="menu-foot col-span-full mt-6 flex justify-between text-xs uppercase tracking-widest">
          <span>62 destinations · 2 hemispheres</span><span>hello@wanderly.example</span>
        </div>
      </div>
    </div>
  )
}
