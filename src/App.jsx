import { useEffect, useState } from 'react'
import { AsciiField } from '@/components/ui/ascii-field'
import Socials from './Socials.jsx'
import { About, Faqs, Home, Partners, Prizes, Privacy, Terms } from './pages.jsx'
import { Register, img } from './ui.jsx'

const nav = [['', 'Home'], ['about', 'About'], ['prizes', 'Prizes'], ['partners', 'Partners'], ['faqs', 'FAQs']]
const pages = { '': Home, about: About, prizes: Prizes, partners: Partners, faqs: Faqs, privacy: Privacy, terms: Terms }
const read = () => { const [, page = '', extra = ''] = decodeURIComponent(location.hash).split('/'); return { page: pages[page] ? page : '', extra } }

export default function App() {
  const [route, setRoute] = useState(read)
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    const on = () => { setRoute(read()); setMenu(false); scrollTo({ top: 0, behavior: 'instant' }) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  useEffect(() => { document.title = `${nav.find(([p]) => p === route.page)?.[1] ?? 'DevQueens'} | DevQueens Women's Hackathon 2` }, [route.page])
  const Page = pages[route.page]
  const links = nav.map(([p, l]) => <a key={l} href={`#/${p}`} aria-current={route.page === p ? 'page' : undefined} className={`hover:text-orchid ${route.page === p ? 'text-orchid underline underline-offset-8' : ''}`}>{l}</a>)
  return (
    <>
      <div className="loader sky pointer-events-none fixed inset-0 z-50 grid place-content-center gap-5 text-center">
        <p className="font-display text-3xl text-orchid">SEASON 2 LOADING…</p>
        <div className="mx-auto h-1 w-64 bg-peri/20"><div className="bar h-full bg-orchid" /></div>
        <p className="font-mono text-xs text-peri">new map unlocked. welcome back, queens!</p>
      </div>
      <div className="sky fixed inset-0 -z-20" />
      <div className="pointer-events-none fixed inset-0 -z-10">
        <AsciiField colors={['#6a3fe0', '#a97bff', '#e8d5ff']} />
      </div>

      <nav className="fixed inset-x-0 top-0 z-40 border-b border-peri/10 bg-night/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-3">
          <a href="#/"><img src={img('logo.png')} alt="DevQueens home" className="h-10" /></a>
          <div className="hidden gap-8 text-sm md:flex">{links}</div>
          <div className="flex items-center gap-3">
            <Register compact className="!px-4 !py-2 !text-sm">Apply<span className="hidden sm:inline">&nbsp;with Devfolio</span></Register>
            <button type="button" className="text-2xl md:hidden" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu">{menu ? '✕' : '☰'}</button>
          </div>
        </div>
        {menu && <div className="flex flex-col items-center gap-5 pb-6 md:hidden">{links}</div>}
      </nav>

      <main key={route.page} className="min-h-screen">
        <Page preset={route.extra} />
      </main>

      <footer className="border-t border-peri/15 bg-night/90 px-6 py-12 text-center">
        <img src={img('logo.png')} alt="DevQueens" className="mx-auto h-16" />
        <p className="mx-auto mt-4 max-w-md text-peri">A women's hackathon to learn, build and connect with a supportive community.</p>
        <Socials />
        <a href={`${import.meta.env.BASE_URL}guidelines.pdf`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6 !px-5 !py-2 !text-sm">Guidelines (PDF) ↓</a>
        <div className="mt-6 flex flex-wrap justify-center gap-6 text-xs text-peri">
          <a href="#/privacy">Privacy Policy</a><a href="#/terms">Terms & Conditions</a><span>© 2027 DevQueens. All rights reserved.</span>
        </div>
      </footer>
    </>
  )
}
