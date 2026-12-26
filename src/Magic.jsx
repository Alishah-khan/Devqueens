import { useState } from 'react'

// Original fantasy-world scenes drawn in SVG: one realm per track.
const GOLD = '#f3d9a4'
const sky = [['#0b1650', '#4f7df0'], ['#06303a', '#37b89a'], ['#2a0c5e', '#c06cf0'], ['#140a46', '#7a5cff'], ['#3a0d45', '#f08a8a']]
const realms = ['Star Oracle', 'World Tree', 'Dream Gate', 'Crystal Keep', 'Lantern Vale']

const star = (x, y, r = 6) => <path key={`${x}-${y}`} d={`M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z`} fill="#fff" />
const dots = [[22, 40], [48, 22], [130, 30], [142, 72], [18, 100], [110, 52], [34, 70], [125, 118]]

const scenes = [
  // constellation oracle
  <g key="a">
    <path d="M42 112 L62 78 L96 66 L122 94 L104 128 L70 138 Z M62 78 L104 128 M96 66 L70 138" stroke="#cfe0ff" fill="none" opacity=".8" />
    {[[42, 112], [62, 78], [96, 66], [122, 94], [104, 128], [70, 138]].map(([x, y]) => star(x, y, 9))}
    <circle cx="82" cy="103" r="15" fill={GOLD} filter="url(#glow)" />
    <path d="M66 190 L80 150 L94 190Z" fill="#0a0f33" /><circle cx="80" cy="148" r="7" fill="#cfe0ff" filter="url(#glow)" />
  </g>,
  // floating world tree
  <g key="b">
    <path d="M34 156 Q80 140 126 156 L104 172 L94 196 L80 180 L66 200 L54 170Z" fill="#0c2b25" />
    <path d="M74 154 Q80 130 72 108 L60 96 M80 152 V96 M86 154 Q80 130 90 108 L102 94" stroke="#f3d9a4" strokeWidth="5" fill="none" strokeLinecap="round" />
    {[[80, 76, 26], [54, 94, 20], [106, 92, 21], [66, 70, 16], [96, 68, 15]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#9ff2c8" opacity=".75" filter="url(#glow)" />)}
    {[[62, 118], [104, 122], [88, 86], [70, 84]].map(([x, y]) => star(x, y, 5))}
  </g>,
  // portal gate
  <g key="c">
    <path d="M44 168 V96 Q44 50 80 42 Q116 50 116 96 V168Z" fill="#fff" opacity=".9" filter="url(#glow)" />
    <path d="M52 168 V98 Q52 60 80 52 Q108 60 108 98 V168Z" fill="#3b1180" />
    {[34, 24, 14].map(r => <ellipse key={r} cx="80" cy="110" rx={r * .7} ry={r} fill="none" stroke="#f0c4ff" strokeWidth="2.5" />)}
    {star(80, 110, 15)}
    <path d="M60 168 L40 200 H120 L100 168Z" fill="#e3c2ff" opacity=".55" />
  </g>,
  // crystal castle
  <g key="d">
    <g fill="#d9cbff" stroke="#fff" strokeWidth=".8">
      <path d="M68 160 V82 L80 48 L92 82 V160Z" /><path d="M46 160 V106 L56 82 L66 106 V160Z" /><path d="M94 160 V106 L104 82 L114 106 V160Z" />
    </g>
    <path d="M80 48 V160 M56 82 V160 M104 82 V160" stroke="#7a5cff" />
    <path d="M73 160 V140 Q80 128 87 140 V160Z" fill="#ffe3a1" filter="url(#glow)" />
    <path d="M30 160 H130 L108 182 L80 194 L52 182Z" fill="#1c0f55" />
    {[[30, 118], [132, 110]].map(([x, y]) => <path key={x} d={`M${x} ${y - 14} L${x + 8} ${y} L${x} ${y + 14} L${x - 8} ${y}Z`} fill="#bda6ff" filter="url(#glow)" />)}
  </g>,
  // sky lanterns
  <g key="e">
    {[[80, 98, 1.3], [44, 72, .7], [118, 66, .85], [40, 132, .55], [122, 128, .65]].map(([x, y, k]) => (
      <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
        <path d="M-17 -24 Q0 -34 17 -24 L12 22 H-12Z" fill="#ffd28a" filter="url(#glow)" />
        <ellipse cy="12" rx="6" ry="9" fill="#ff7a59" /><path d="M-12 22 H12" stroke="#7a2b3b" strokeWidth="4" />
      </g>
    ))}
    <path d="M0 184 L24 164 L44 184 L70 158 L96 184 L122 166 L160 188 V200 H0Z" fill="#2b0a33" />
  </g>,
]

export function Card({ i, name, tag }) {
  const [open, setOpen] = useState(false)
  const words = name.split(' ').reduce((l, w) => (l.length && (l.at(-1) + ' ' + w).length <= 14 ? [...l.slice(0, -1), `${l.at(-1)} ${w}`] : [...l, w]), [])
  return (
    <button type="button" className={`card card-${i} aspect-[8/13] w-40 sm:w-48 lg:w-auto lg:flex-1 ${open ? 'open' : ''}`} style={{ '--glow': sky[i][1] }} onClick={() => setOpen(!open)} aria-label={name}>
      <span className="card-in">
        {[false, true].map(back => (
          <span key={String(back)} className={`face ${back ? 'back' : ''}`}>
            <svg viewBox="0 0 160 260" className="h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id={`sky${i}${back}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={sky[i][0]} /><stop offset=".65" stopColor={sky[i][1]} /><stop offset="1" stopColor={sky[i][0]} />
                </linearGradient>
                <clipPath id={`arch${i}${back}`}><path d="M4 256 V76 Q4 24 80 4 Q156 24 156 76 V256Z" /></clipPath>
                <filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
              </defs>
              <g clipPath={`url(#arch${i}${back})`}>
                <rect width="160" height="260" fill={`url(#sky${i}${back})`} />
                <circle cx="80" cy="100" r="58" fill="#fff" opacity=".14" />
                {dots.map(([x, y], k) => star(x, y, 2 + (k % 3)))}
                {back ? (
                  <g textAnchor="middle" fontFamily="Cinzel, serif" fill="#fff">
                    <rect width="160" height="260" fill="#0e1119" opacity=".45" />
                    {star(80, 62, 18)}
                    {words.map((w, k) => <text key={w} x="80" y={132 - (words.length - 1) * 11 + k * 23} fontSize="17">{w}</text>)}
                    <text x="80" y="200" fontSize="8" fontFamily="monospace" fill={GOLD}>track: {tag}</text>
                  </g>
                ) : (
                  <>
                    {scenes[i]}
                    <rect y="204" width="160" height="56" fill="#0e1119" opacity=".75" />
                    <text x="80" y="227" textAnchor="middle" fill={GOLD} fontFamily="Cinzel, serif" fontSize="13.5">{realms[i]}</text>
                    <text x="80" y="243" textAnchor="middle" fill="#a0b2e8" fontFamily="monospace" fontSize="7.5">reveal_track()</text>
                  </>
                )}
              </g>
              <path d="M4 256 V76 Q4 24 80 4 Q156 24 156 76 V256Z" fill="none" stroke={GOLD} strokeWidth="3" />
              <path d="M10 250 V78 Q10 30 80 12 Q150 30 150 78 V250Z" fill="none" stroke={GOLD} strokeWidth=".8" />
              {star(80, 12, 11)}
            </svg>
          </span>
        ))}
      </span>
    </button>
  )
}

// The queen inside a glowing moon portal with drifting clouds.
export const Portal = ({ src }) => (
  <div className="portal relative mx-auto aspect-square w-full max-w-md">
    <div className="moon absolute inset-[6%] rounded-full" />
    <div className="spin-slow absolute inset-0 rounded-full border border-dashed border-peri/50" aria-hidden="true" />
    <img src={src} alt="DevQueens crown" className="queen absolute inset-[10%] h-[80%] w-[80%] rounded-full object-cover" />
  </div>
)
