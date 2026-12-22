import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function App() {
  const box = useRef(null)

  useGSAP(() => {
    gsap.from('.title', { y: 40, opacity: 0, duration: 1, ease: 'power3.out' })
  }, { scope: box })

  return (
    <main ref={box} className="min-h-screen grid place-items-center bg-slate-900 text-white">
      <h1 className="title text-5xl font-bold">React + Tailwind + GSAP</h1>
    </main>
  )
}
