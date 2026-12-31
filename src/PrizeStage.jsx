import { useEffect, useRef, useState } from 'react'
import { Register } from './ui.jsx'

const prizes = [
  ['2nd Place', '₹15,000', '#cdd8ff', 'md:mt-8'],
  ['1st Place', '₹25,000', '#f3d9a4', 'order-first md:order-none'],
  ['3rd Place', '₹10,000', '#e3b7ff', 'md:mt-8'],
]

const Trophy = ({ color }) => (
  <svg viewBox="0 0 48 48" className="mx-auto h-12 w-12" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 6h20v12a10 10 0 0 1-20 0z M14 10H7c0 8 3 11 8 12 M34 10h7c0 8-3 11-8 12 M24 28v8 M17 42h14 M19 36h10v6H19z" />
  </svg>
)

export default function PrizeStage() {
  const ref = useRef(null)
  const [lit, setLit] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setLit(e.isIntersecting), { threshold: .35 })
    o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  return (
    <div ref={ref} className={`stage mx-auto max-w-4xl text-center ${lit ? 'lit' : ''}`}>
      <span className="beam left" aria-hidden="true" /><span className="beam right" aria-hidden="true" />
      <p className="glow-amount mt-2 text-5xl font-medium tracking-tight md:text-6xl">₹50,000</p>
      <div className="mt-10 grid items-start gap-4 md:grid-cols-3">
        {prizes.map(([place, amount, color, cls]) => (
          <div key={place} className={`prize ${cls}`} style={{ '--c': color }}>
            <Trophy color={color} />
            <p className="mt-4 text-sm text-peri">{place}</p>
            <p className="mt-1 text-3xl font-medium" style={{ color }}>{amount}</p>
          </div>
        ))}
      </div>
      <div className="mt-10"><Register /></div>
    </div>
  )
}
