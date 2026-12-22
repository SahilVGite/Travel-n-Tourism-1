import { createContext, useContext } from 'react'

export const Ctx = createContext({ open: () => {} })
export const useOpen = () => useContext(Ctx).open

// Splits text into masked words for reveal animations (.w are animated)
export function Words({ text, className = '' }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[.12em] -mb-[.12em] mr-[.25em]">
          <span className="w inline-block will-change-transform">{w}</span>
        </span>
      ))}
    </span>
  )
}

export function Img({ src, alt, className = '' }) {
  return (
    <img
      src={src} alt={alt} loading="lazy" decoding="async" draggable="false"
      onError={(e) => { e.currentTarget.style.opacity = 0 }}
      className={`bg-night object-cover ${className}`}
    />
  )
}

export const Tag = ({ children }) => (
  <span className="inline-block rounded-full border border-white/25 px-3 py-1 text-[11px] uppercase tracking-[.18em] backdrop-blur">{children}</span>
)
