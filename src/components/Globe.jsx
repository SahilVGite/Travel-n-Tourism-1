import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

const toVec = (lat, lng, r = 1) => {
  const phi = ((90 - lat) * Math.PI) / 180, th = ((lng + 180) * Math.PI) / 180
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th))
}

export default function Globe({ places, selected, onSelect, zoom = 4.4 }) {
  const mount = useRef(null), api = useRef({})
  const [hover, setHover] = useState(null)

  useEffect(() => {
    const el = mount.current
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(el.clientWidth, el.clientHeight)
    el.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const cam = new THREE.PerspectiveCamera(38, el.clientWidth / el.clientHeight, 0.1, 100)
    cam.position.z = 4.4
    const group = new THREE.Group(); scene.add(group)

    const loader = new THREE.TextureLoader().setCrossOrigin('anonymous')
    const tex = loader.load('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg'); tex.colorSpace = THREE.SRGBColorSpace
    group.add(new THREE.Mesh(new THREE.SphereGeometry(1, 64, 64), new THREE.MeshStandardMaterial({ map: tex, roughness: 1, color: 0xdddddd })))
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(1.14, 48, 48), new THREE.MeshBasicMaterial({ color: 0x19c3b1, transparent: true, opacity: 0.1, side: THREE.BackSide })))
    scene.add(new THREE.AmbientLight(0xffffff, 1.3))
    const sun = new THREE.DirectionalLight(0xffe2b0, 2.2); sun.position.set(4, 2, 5); scene.add(sun)

    const sp = new Float32Array(900)
    for (let i = 0; i < 900; i += 3) { const v = new THREE.Vector3().randomDirection().multiplyScalar(12 + Math.random() * 8); sp.set([v.x, v.y, v.z], i) }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3))
    scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: 0.05, color: 0xf6ecd9 })))

    const markers = places.map((p) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 12), new THREE.MeshBasicMaterial({ color: p.region === 'india' ? 0xff6a4d : 0xf6b94a }))
      m.position.copy(toVec(p.lat, p.lng, 1.01)); m.userData.place = p; group.add(m); return m
    })

    const s = { tz: 4.4, ty: 0.4, tx: 0.25, auto: true, drag: false, moved: 0, visible: true, sel: null }
    group.rotation.set(s.tx, s.ty, 0)
    const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2()
    const pick = (e) => {
      const r = renderer.domElement.getBoundingClientRect()
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      ray.setFromCamera(ndc, cam)
      // ignore markers on the far side
      return ray.intersectObjects(markers).find((h) => h.object.getWorldPosition(new THREE.Vector3()).z > 0.1)?.object
    }
    let last = 0
    const down = (e) => { s.drag = true; s.auto = false; s.moved = 0; last = e.clientX; s.lastY = e.clientY; renderer.domElement.setPointerCapture(e.pointerId) }
    const move = (e) => {
      if (s.drag) {
        const dx = e.clientX - last, dy = e.clientY - s.lastY
        s.ty += dx * 0.006; s.tx = Math.max(-1.1, Math.min(1.1, s.tx + dy * 0.004)); s.moved += Math.abs(dx) + Math.abs(dy)
        last = e.clientX; s.lastY = e.clientY
      } else setHover(pick(e)?.userData.place || null)
    }
    const up = (e) => {
      s.drag = false
      if (s.moved < 6) { const m = pick(e); if (m) api.current.onSelect(m.userData.place) }
      setTimeout(() => { if (!s.sel) s.auto = true }, 2500)
    }
    const dom = renderer.domElement
    dom.style.cursor = 'grab'; dom.style.touchAction = 'pan-y'
    dom.addEventListener('pointerdown', down); dom.addEventListener('pointermove', move); dom.addEventListener('pointerup', up)

    api.current.focus = (p) => {
      s.sel = p; s.auto = false
      const v = toVec(p.lat, p.lng)
      let target = -Math.atan2(v.x, v.z)
      s.ty += Math.atan2(Math.sin(target - s.ty), Math.cos(target - s.ty)); s.tx = (p.lat * Math.PI) / 180 * 0.7
    }

    api.current.zoom = (z) => { s.tz = z }
    const io = new IntersectionObserver(([en]) => (s.visible = en.isIntersecting)); io.observe(el)
    const ro = new ResizeObserver(() => { renderer.setSize(el.clientWidth, el.clientHeight); cam.aspect = el.clientWidth / el.clientHeight; cam.updateProjectionMatrix() }); ro.observe(el)

    let raf
    const tick = (t) => {
      raf = requestAnimationFrame(tick)
      if (!s.visible) return
      if (s.auto) s.ty += 0.0018
      group.rotation.y += (s.ty - group.rotation.y) * 0.07
      group.rotation.x += (s.tx - group.rotation.x) * 0.07
      cam.position.z += (s.tz - cam.position.z) * 0.05
      markers.forEach((m) => { const on = m.userData.place === s.sel; m.scale.setScalar(on ? 2.2 + Math.sin(t / 220) * 0.5 : 1); m.material.color.setHex(on ? 0xffffff : m.userData.place.region === 'india' ? 0xff6a4d : 0xf6b94a) })
      renderer.render(scene, cam)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect()
      renderer.dispose(); scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.() }); tex.dispose(); dom.remove()
    }
  }, [places])

  api.current.onSelect = onSelect
  useEffect(() => { if (selected) api.current.focus?.(selected) }, [selected])
  useEffect(() => { api.current.zoom?.(zoom) }, [zoom])

  return (
    <div className="relative h-full w-full" data-cursor>
      <div ref={mount} className="h-full w-full" />
      {hover && <div className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 rounded-full bg-sand px-4 py-1.5 text-xs font-medium text-ink">{hover.name} · {hover.country}</div>}
    </div>
  )
}
