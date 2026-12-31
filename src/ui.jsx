import { useEffect, useRef } from 'react'
import { config } from './config.js'

export const img = (n) => `${import.meta.env.BASE_URL}img/${n}`

// Official "Apply with Devfolio" button once a slug is set in config.js.
const page = () => (config.devfolioSlug ? `https://${config.devfolioSlug}.devfolio.co` : '')

export const Register = ({ compact, className = '', children = 'Apply with Devfolio →' }) => {
  if (config.devfolioSlug && !compact)
    return <div className="apply-button inline-block align-top" data-hackathon-slug={config.devfolioSlug} data-button-theme="light" style={{ height: '44px', width: '312px' }} />
  return <a className={`btn btn-main ${className}`} href={page() || '#/faqs'} {...(page() && { target: '_blank', rel: 'noopener noreferrer' })}>{children}</a>
}

export const Cta = ({ href, children }) => (
  <div className="mt-10 text-center"><a href={href} className="btn btn-ghost">{children}</a></div>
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
      <h2 className="heading mx-auto mb-10 max-w-3xl text-center font-display text-2xl md:text-3xl">{title}</h2>
      {children}
    </Reveal>
  </section>
)

export const PageHero = ({ title, line, children }) => (
  <header className="mx-auto max-w-6xl px-6 pt-36 pb-4 text-center">
    <h1 className="heading mx-auto max-w-3xl font-display text-3xl md:text-5xl">{title}</h1>
    <p className="mx-auto mt-4 max-w-xl text-lg">{line}</p>
    {children && <div className="mt-8">{children}</div>}
  </header>
)

export const LogoGrid = ({ logos, upcoming, invite, line, href }) => (
  <div className={`mx-auto grid gap-6 sm:grid-cols-2 ${invite ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
    {logos.map((l) => (
      <div key={l[0]} className="arch grid h-44 place-items-center p-5">
        <img src={img(`${l[0]}.png`)} alt={l[1]} loading="lazy" className={`max-h-16 max-w-full ${l[0] === 'mlh' ? 'bg-mist p-2' : ''} ${l[0] === 'lords' ? 'bg-royal p-2' : ''}`} />
      </div>
    ))}
    {Array.from({ length: invite ? Math.max(0, 3 - logos.length) : 0 }, (_, i) => (
      <div key={i} className="arch grid h-44 place-content-center !border-dashed p-5 text-center">
        <span className="font-display text-lg text-head">{upcoming}</span>
        <span className="mt-2 text-sm text-peri">To be revealed</span>
      </div>
    ))}
    {invite && <a href={href} className="arch grid h-44 place-content-center p-5 text-center">
      <span className="font-display text-lg text-orchid">{invite}</span>
      <span className="mt-2 text-sm text-body">{line}</span>
    </a>}
  </div>
)
