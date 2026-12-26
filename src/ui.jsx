import { useEffect, useRef } from 'react'
import { config } from './config.js'

export const img = (n) => `${import.meta.env.BASE_URL}img/${n}`

export const Register = ({ className = '', children = 'Register Now →' }) => (
  <a className={`btn btn-main ${className}`} href={config.devfolioUrl || '#/faqs'}
     {...(config.devfolioUrl && { target: '_blank', rel: 'noopener noreferrer' })}>{children}</a>
)

export const Cta = ({ href, children }) => (
  <div className="mt-10"><a href={href} className="btn btn-ghost">{children}</a></div>
)

export function Reveal({ children }) {
  const ref = useRef(null)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { ref.current.classList.add('in'); o.disconnect() } }, { threshold: .05 })
    o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  return <div ref={ref} className="reveal">{children}</div>
}

export const Section = ({ title, children }) => (
  <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
    <Reveal>
      <h2 className="heading mb-10 max-w-2xl font-display text-2xl md:text-3xl">{title}</h2>
      {children}
    </Reveal>
  </section>
)

export const PageHero = ({ title, line, children }) => (
  <header className="mx-auto max-w-6xl px-6 pt-36 pb-4">
    <h1 className="heading max-w-3xl font-display text-3xl md:text-5xl">{title}</h1>
    <p className="mt-4 max-w-xl text-lg">{line}</p>
    {children && <div className="mt-8">{children}</div>}
  </header>
)

export const LogoGrid = ({ logos, placeholder }) => (
  <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
    {(logos.length ? logos : [null, null, null]).map((l, i) => (
      <div key={i} className={`arch grid h-36 place-items-center p-5 ${l ? '' : '!border-dashed'}`}>
        {l ? <img src={img(`${l[0]}.png`)} alt={l[1]} loading="lazy" className={`max-h-16 max-w-full ${l[0] === 'mlh' ? 'rounded bg-mist p-2' : ''} ${l[0] === 'lords' ? 'rounded bg-royal p-2' : ''}`} />
           : <span className="font-mono text-sm text-peri">{placeholder}</span>}
      </div>
    ))}
  </div>
)
