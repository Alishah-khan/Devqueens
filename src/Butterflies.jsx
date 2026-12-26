import { useEffect, useRef } from 'react'

// Butterflies built from ASCII characters: two wing curves, flapping and drifting.
const wing = []
for (let y = -1; y <= 1; y += .13) for (let x = .08; x <= 1; x += .11) {
  const top = ((x - .55) / .5) ** 2 + ((y + .42 + (x - .55) * .5) / .48) ** 2
  const low = ((x - .42) / .34) ** 2 + ((y - .45) / .42) ** 2
  const d = Math.min(top, low)
  if (d <= 1) wing.push([x, y, d > .65 ? '*' : d > .3 ? '%' : '@'])
}

export default function Butterflies() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, g = c.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, raf
    const flock = [[.04, .28, 30], [.96, .68, 28], [.95, .18, 20]]
    const draw = (t) => {
      g.clearRect(0, 0, w, h)
      g.textAlign = 'center'; g.textBaseline = 'middle'
      flock.forEach(([px, py, base], i) => {
        const size = w < 640 ? base * .6 : base
        const x = px * w + Math.sin(t * .0003 + i * 2) * w * .015
        const y = py * h + Math.sin(t * .0007 + i) * 40
        const flap = still ? 1 : .3 + .7 * Math.abs(Math.sin(t * .004 + i))
        g.save(); g.translate(x, y); g.rotate(Math.sin(t * .0005 + i) * .3)
        g.font = `${Math.max(7, size / 5)}px "JetBrains Mono", monospace`
        g.fillStyle = i % 2 ? '#a0b2e8' : '#d9aefe'
        g.shadowColor = '#d9aefe'; g.shadowBlur = 8
        for (const [wx, wy, ch] of wing) for (const side of [-1, 1]) g.fillText(ch, side * wx * size * flap, wy * size * .8)
        for (let k = -4; k <= 4; k++) g.fillText('|', 0, k * size * .1)
        g.restore()
      })
    }
    const resize = () => {
      const r = Math.min(devicePixelRatio, 2)
      w = innerWidth; h = innerHeight
      c.width = w * r; c.height = h * r; g.setTransform(r, 0, 0, r, 0, 0)
      if (still) draw(0)
    }
    const loop = (t) => { draw(t); raf = requestAnimationFrame(loop) }
    resize(); addEventListener('resize', resize)
    if (!still) raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-screen w-screen opacity-50" />
}
