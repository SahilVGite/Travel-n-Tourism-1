import { createContext, useContext } from 'react'
import { useGSAP } from '@gsap/react'
import { places as base } from '../data/places'
import wiki from '../data/wiki.json'

export const places = base.map((p, i) => ({ ...p, ...wiki[p.wiki], i, id: p.wiki }))
export const byId = (id) => places.find((p) => p.id === id)
export const placePath = (p) => '/destinations/' + encodeURIComponent(p.id)

export const AppCtx = createContext(null)
export const useApp = () => useContext(AppCtx)

// Runs an intro animation once the loader / page transition has revealed the page.
export function useIntro(fn, scope) {
  const { ready } = useApp()
  useGSAP(() => { if (ready) fn() }, { scope, dependencies: [ready], revertOnUpdate: true })
}

// Link that plays the page transition
export function TLink({ to, children, onClick, ...rest }) {
  const { go } = useApp()
  return (
    <a href={to} {...rest} onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return
      e.preventDefault(); onClick?.(e); go(to)
    }}>{children}</a>
  )
}

// Masked word split (animate `.w`)
export function Words({ text, className = '' }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[.1em] -mb-[.1em] align-bottom">
          <span className="w inline-block will-change-transform">{w}{'\u00a0'}</span>
        </span>
      ))}
    </span>
  )
}

// Masked character split (animate `.c`)
export function Chars({ text, className = '' }) {
  return (
    <span className={`inline-block overflow-hidden pb-[.08em] -mb-[.08em] align-bottom ${className}`} aria-label={text}>
      {[...text].map((c, i) => <span key={i} aria-hidden className="c inline-block will-change-transform">{c === ' ' ? '\u00a0' : c}</span>)}
    </span>
  )
}

export const Tag = ({ children, className = '' }) => (
  <span className={`inline-block rounded-full border border-current/30 px-3 py-1 text-[10px] uppercase tracking-[.2em] ${className}`}>{children}</span>
)

export const Eyebrow = ({ children, className = '' }) => (
  <p className={`mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[.35em] ${className}`}><span className="h-px w-8 bg-current" />{children}</p>
)
