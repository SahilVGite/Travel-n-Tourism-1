import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return
    const x = gsap.quickTo(ref.current, 'x', { duration: 0.35, ease: 'power3' })
    const y = gsap.quickTo(ref.current, 'y', { duration: 0.35, ease: 'power3' })
    const move = (e) => { x(e.clientX); y(e.clientY) }
    const over = (e) => {
      const hit = e.target.closest?.('a,button,[data-cursor],input')
      gsap.to(ref.current, { scale: hit ? 3 : 1, duration: 0.3, backgroundColor: hit ? 'rgba(255,106,77,.35)' : '#f6ecd9' })
    }
    addEventListener('pointermove', move); addEventListener('pointerover', over)
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerover', over) }
  }, [])
  return <div ref={ref} className="cursor pointer-events-none fixed left-0 top-0 z-[100] -ml-2 -mt-2 h-4 w-4 rounded-full bg-sand mix-blend-difference" />
}
