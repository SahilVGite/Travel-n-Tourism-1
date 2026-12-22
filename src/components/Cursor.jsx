import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Dot cursor; grows over interactive things and shows a label from data-cursor="Label"
export default function Cursor() {
  const ref = useRef(null), label = useRef(null)
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return
    const x = gsap.quickTo(ref.current, 'x', { duration: 0.45, ease: 'power3' })
    const y = gsap.quickTo(ref.current, 'y', { duration: 0.45, ease: 'power3' })
    const move = (e) => { x(e.clientX); y(e.clientY) }
    const over = (e) => {
      const t = e.target.closest?.('[data-cursor]')
      const hit = t || e.target.closest?.('a,button,input,textarea,select')
      const text = t?.dataset.cursor || ''
      label.current.textContent = text
      gsap.to(ref.current, { width: text ? 96 : hit ? 48 : 12, height: text ? 96 : hit ? 48 : 12, duration: 0.4, ease: 'power3.out' })
      gsap.to(label.current, { opacity: text ? 1 : 0, duration: 0.2 })
    }
    addEventListener('pointermove', move); addEventListener('pointerover', over)
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerover', over) }
  }, [])
  return (
    <div ref={ref} className="cursor pointer-events-none fixed left-0 top-0 z-[300] grid h-3 w-3 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sand mix-blend-difference">
      <span ref={label} className="text-[10px] font-semibold uppercase tracking-widest text-ink opacity-0" />
    </div>
  )
}
