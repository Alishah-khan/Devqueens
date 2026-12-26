import { useEffect, useRef } from 'react'

// Drifting ASCII field: characters are picked by ASCII value and glow near the cursor.
export default function Ascii() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, g = c.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ramp = [46, 58, 45, 61, 43, 42, 124, 49, 48, 35].map(n => String.fromCharCode(n))
    let w, h, raf, last = 0, mx = -999, my = -999
    const draw = (t) => {
      g.clearRect(0, 0, w, h)
      g.font = '12px "JetBrains Mono", monospace'
      for (let y = 10; y < h; y += 18) for (let x = 4; x < w; x += 14) {
        const v = Math.sin(x * .011 + t * .0004) + Math.sin(y * .017 - t * .0003) + Math.sin((x + y) * .006 + t * .0002)
        const near = Math.max(0, 1 - Math.hypot(x - mx, y - my) / 170)
        if (v < .9 && !near) continue
        const i = Math.min(ramp.length - 1, Math.floor(Math.max(v / 3, near) * ramp.length))
        g.fillStyle = near ? `rgba(217,174,254,${.15 + near * .75})` : `rgba(160,178,232,${.06 + (v - .9) * .13})`
        g.fillText(ramp[i], x, y)
      }
    }
    const resize = () => {
      const r = Math.min(devicePixelRatio, 2)
      w = innerWidth; h = innerHeight
      c.width = w * r; c.height = h * r; g.setTransform(r, 0, 0, r, 0, 0)
      if (still) draw(0)
    }
    const loop = (t) => { if (t - last > 50) { draw(t); last = t } raf = requestAnimationFrame(loop) }
    const move = (e) => { mx = e.clientX; my = e.clientY }
    resize(); addEventListener('resize', resize)
    if (!still) { addEventListener('pointermove', move); raf = requestAnimationFrame(loop) }
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="ascii fixed inset-0 -z-10 h-screen w-screen" />
}
