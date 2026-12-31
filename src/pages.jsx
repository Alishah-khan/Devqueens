import { useEffect, useRef, useState } from 'react'
import { Card } from './Magic.jsx'
import PrizeStage from './PrizeStage.jsx'
import { config } from './config.js'
import { communities, eventDate, faqs, newSponsors, specialAwards, sponsors, team } from './content.js'
import { Cta, LogoGrid, PageHero, Register, Section, img } from './ui.jsx'

const tracks = [['Gen AI & ML', 'gen_ai'], ['Sustainable Development', 'sustain'], ['Open Innovation', 'open'], ['Blockchain & Web 3', 'web3'], ['IoT & Embedded Systems', 'iot']]
const gems = ['✦', '❖', '♛', '☾', '✧']
const Tiles = ({ items }) => (
  <div className="flex flex-wrap justify-center gap-x-8 gap-y-10">
    {items.map(([t, d], i) => (
      <div key={i} className="tile w-40 text-center md:w-48">
        <div className="gem" aria-hidden="true"><span>{gems[i % gems.length]}</span></div>
        <h3 className="font-display text-base text-orchid">{t}</h3>
        {d && <p className="mt-2 text-sm text-body">{d}</p>}
      </div>
    ))}
  </div>
)

const Columns = ({ items }) => (
  <dl className={`grid gap-x-10 gap-y-9 text-center ${items.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
    {items.map(([t, d]) => (
      <div key={t}><dt className="text-lg font-medium text-orchid">{t}</dt><dd className="mt-2 text-body">{d}</dd></div>
    ))}
  </dl>
)

const Marquee = ({ ids, reverse }) => (
  <div className={`marquee ${reverse ? 'reverse' : ''}`}>
    {[...ids, ...ids, ...ids, ...ids].map((n, i) => (
      <img key={i} src={img(`photo${n}.webp`)} alt={i < ids.length ? 'DevQueens previous season' : ''} className="mr-4 h-28 w-auto shrink-0 border border-orchid/40 md:h-40" />
    ))}
  </div>
)

const photoSrc = (p) => (p.startsWith('http') ? p : img(`team/${p}`))
const Rider = ({ member, copy, onPick, onLeave }) => (
  <button type="button" className="rider" tabIndex={copy ? -1 : 0} onMouseEnter={() => onPick(member)} onFocus={() => onPick(member)} onClick={() => onPick(member)} onMouseLeave={onLeave} onBlur={onLeave} aria-label={`${member.name}, ${member.role}`}>
    <span className="face-pic">
      {member.photo ? <img src={photoSrc(member.photo)} alt="" className="h-full w-full object-cover" />
        : <svg viewBox="0 0 24 24" className="h-14 w-14" fill="#a0b2e8" aria-hidden="true"><circle cx="12" cy="8" r="4.5" /><path d="M3 22a9 8 0 0 1 18 0z" /></svg>}
    </span>
  </button>
)

const Carriage = () => (
  <svg viewBox="0 0 260 110" className="carriage" aria-hidden="true">
    <path d="M0 14h260" stroke="#c9a66b" strokeWidth="2" />
    <rect x="14" y="8" width="232" height="10" fill="#8f76c2" />
    <path d="M22 18h216l-14 62H36z" fill="#2c1a6b" stroke="#c9a66b" strokeWidth="2" />
    <path d="M62 18l5 62M198 18l-5 62" stroke="#c9a66b" strokeWidth="2" />
    <path d="M111 60l-4-22 13 10 10-15 10 15 13-10-4 22z" fill="#d9aefe" />
    {[62, 198].map((x) => (
      <g key={x} transform={`translate(${x} 90)`}>
        <g className="wheel">
          <circle r="17" fill="#0e1119" stroke="#a0b2e8" strokeWidth="4" />
          <path d="M-15 0h30M0-15v30M-11-11l22 22M11-11l-22 22" stroke="#8f76c2" strokeWidth="2" />
          <circle r="4" fill="#c9a66b" />
        </g>
      </g>
    ))}
  </svg>
)

const Crew = () => {
  const [who, setWho] = useState(null)
  const timer = useRef(0)
  const show = (m) => { clearTimeout(timer.current); setWho(m) }
  const keep = () => clearTimeout(timer.current)
  // short delay so the pointer can reach the LinkedIn link before the details go
  const hide = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setWho(null), 1200) }
  useEffect(() => () => clearTimeout(timer.current), [])
  const cars = [0, 2, 4, 6].map((i) => team.slice(i, i + 2))
  return (
    <>
    <div className="mx-auto -mt-4 mb-2 min-h-24 w-fit min-w-48 text-center" aria-live="polite" onMouseEnter={keep} onMouseLeave={hide} onFocus={keep} onBlur={hide}>
      {who ? (
        <>
          <p className="font-display text-xl text-head">{who.name}</p>
          <p className="text-sm text-peri">{who.role}</p>
          {who.linkedin ? <a href={who.linkedin} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-sm text-orchid underline underline-offset-4">LinkedIn ↗</a>
            : <span className="mt-1 inline-block text-sm text-peri opacity-60">LinkedIn soon</span>}
        </>
      ) : <p className="pt-2 text-sm text-peri">Hover or tap to meet the team</p>}
    </div>
    <div className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden pt-8">
      <div className="marquee crew">
        {[0, 1, 2, 3].flatMap((copy) => cars.map((pair, i) => (
          <div key={`${copy}-${i}`} className={`car ${copy ? 'copy' : ''}`} aria-hidden={copy ? true : undefined}>
            <div className="riders">{pair.map((m) => <Rider key={m.name} member={m} copy={copy} onPick={show} onLeave={hide} />)}</div>
            <Carriage />
          </div>
        )))}
      </div>
      <div className="rails" />
    </div>
    </>
  )
}

export const Home = () => (
  <>
    <header className="relative flex min-h-screen items-center pt-28 pb-16">
      <div className="relative mx-auto w-full max-w-6xl px-6">
      <div className="max-w-2xl text-center md:text-left">
        <h1 className="mt-5">
          <img src={img('hero.png')} alt="" className="mx-auto -my-16 w-48 md:mx-0" />
          <span className="shine block pb-3 font-display text-5xl font-semibold tracking-wide md:text-7xl">DevQueens</span>
          <span className="mt-1 block font-display text-head text-2xl md:text-3xl">Women's Hackathon – 2</span>
        </h1>
        <p className="mt-6 text-xl">Women building, innovating and creating impact.</p>
        <p className="mt-3 text-peri">{eventDate}</p>
        <div className="mt-9"><Register /></div>
      </div>
      </div>
    </header>

    <Section title="More Than Just a Hackathon.">
      <p className="mx-auto mb-12 max-w-2xl text-center text-lg">DevQueens brings women developers, mentors and industry professionals together to solve real-world problems.</p>
      <Columns items={[['Innovation', 'Turn ideas into working projects.'], ['Collaboration', 'Build with a supportive community.'], ['Learning', 'Grow with mentors and hands-on work.'], ['Opportunities', 'Discover where tech can take you.']]} />
      <Cta href="#/about">Know More About Us</Cta>
    </Section>

    <Section title="What Will You Build?">
      <div className="flex flex-wrap justify-center gap-5 lg:flex-nowrap">
        {tracks.map(([name, tag], i) => <Card key={tag} i={i} name={name} tag={tag} />)}
      </div>
    </Section>

    <Section title="Prize Pool">
      <PrizeStage />
      <Cta href="#/prizes">Explore All Prizes</Cta>
    </Section>

    <Section title="Backed by Those Who Believe in Innovation.">
      <LogoGrid logos={sponsors} />
      <Cta href="#/partners/Sponsor">Become a Sponsor</Cta>
    </Section>

    <Section title="Upcoming Sponsors">
      <LogoGrid logos={newSponsors} upcoming="Upcoming Sponsor" invite="Your logo, our crown." line="Become a sponsor →" href="#/partners/Sponsor" />
    </Section>

    <Section title="Stronger Together.">
      <LogoGrid logos={communities} upcoming="Upcoming Community" invite="Every queen needs her court." line="Join as a community partner →" href="#/partners/Community Partner" />
      <Cta href="#/partners/Community Partner">Become a Community Partner</Cta>
    </Section>
  </>
)

export const About = () => (
  <>
    <PageHero title="DevQueens Women's Hackathon – 2" line="Queens don't wait, they innovate." />
    <Section title="Our Community">
      <p className="mx-auto max-w-2xl text-center text-lg leading-relaxed">DevQueens is a safe space where women in tech can learn, contribute and grow. Experienced members guide those just starting out, through hands-on sessions, competitions and our yearly hackathon.</p>
    </Section>
    <Section title="Mission & Vision">
      <div className="grid gap-10 text-center md:grid-cols-2">
        {[['Mission', 'Learn, build and rise together.'], ['Vision', 'A tech world where every woman’s talent is seen.']].map(([k, v]) => (
          <div key={k}>
            <p className="text-lg font-medium text-orchid">{k}</p>
            <p className="mt-3 font-display text-xl leading-snug md:text-2xl">{v}</p>
          </div>
        ))}
      </div>
    </Section>
    <Section title="Why This Hackathon?">
      <p className="mx-auto max-w-2xl text-center text-lg leading-relaxed">Many women already do strong work, yet some underestimate themselves and others have never heard of the roles they could grow into. This hackathon helps them see what they are good at and go after the next step.</p>
    </Section>
    <Section title="Meet the Crew">
      <Crew />
    </Section>
    <Section title="Previous Season Highlights">
      <div className="mb-12 grid grid-cols-2 gap-6 md:grid-cols-4">
        {[['300+', 'Registrations across India'], ['150+', 'Hackers attended'], ['35+', 'Teams participated'], ['4+', 'Telangana districts']].map(([n, l]) => (
          <div key={l} className="text-center"><div className="font-display text-3xl text-orchid">{n}</div><div className="mt-2 text-sm text-peri">{l}</div></div>
        ))}
      </div>
      <div className="relative left-1/2 w-screen -translate-x-1/2 space-y-4 overflow-hidden">
        <Marquee ids={[1, 2, 3, 4, 5]} /><Marquee ids={[6, 7, 8, 9, 10]} reverse />
      </div>
      <div className="mt-12 text-center"><Register /></div>
    </Section>
  </>
)

export const Prizes = () => (
  <>
    <PageHero title="Prize Pool" line="Three crowns for the top three teams." />
    <div className="mx-auto max-w-6xl px-6 py-10"><PrizeStage /></div>
    <Section title="Special Awards"><Tiles items={specialAwards} /></Section>
    <Info title="Judging Criteria" items={[['Innovation', 'Is the idea fresh?'], ['Execution', 'Does it work?'], ['Usability', 'Is it easy to use?'], ['Impact', 'Who does it help?'], ['Presentation', 'Is it explained well?']]} />
    <Info title="Recognition & Rewards" items={[['Certificates', 'For participants and winners.'], ['Recognition', 'Winners celebrated on our socials.'], ['Community', 'Connect with mentors and fellow builders.']]} />
    <div className="mx-auto max-w-6xl px-6 pb-16 text-center"><Register /></div>
  </>
)

const Info = ({ title, items }) => (
  <section className="mx-auto max-w-6xl space-y-10 px-6 py-12">
    <h2 className="heading text-center font-display text-2xl md:text-3xl">{title}</h2>
    <dl className="flex flex-wrap justify-center gap-x-10 gap-y-8 text-center [&>div]:w-52">
      {items.map(([t, d]) => <div key={t}><dt className="text-lg font-medium text-orchid">{t}</dt><dd className="mt-2 text-body">{d}</dd></div>)}
    </dl>
  </section>
)

const types = ['Sponsor', 'Community Partner']

function EnquiryForm({ type, setType }) {
  const [status, setStatus] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const form = e.target
    const d = Object.fromEntries(new FormData(form))
    if (!config.supabaseUrl || !config.supabaseAnonKey) {
      location.href = `mailto:${config.email}?subject=${encodeURIComponent(`${d.partnership_type} enquiry: ${d.organization}`)}&body=${encodeURIComponent(`${d.message}\n\n${d.contact_person}\n${d.organization}\n${d.email}`)}`
      setStatus('Opening your email app…')
      return
    }
    setStatus('Sending…')
    try {
      const r = await fetch(`${config.supabaseUrl}/rest/v1/partnership_enquiries`, {
        method: 'POST',
        headers: { apikey: config.supabaseAnonKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(d),
      })
      if (!r.ok) throw new Error()
      form.reset(); setStatus('Thank you. Our team will contact you.')
    } catch { setStatus(`Could not send. Please email ${config.email}`) }
  }
  const field = 'w-full border border-peri/30 bg-night/70 p-3 outline-none focus:border-orchid'
  return (
    <form id="enquiry" onSubmit={submit} className="detect mx-auto grid max-w-2xl scroll-mt-28 gap-4 p-6 md:grid-cols-2 md:p-8">
      <span className="tag">partnership_enquiry</span>
      <input className={field} name="organization" placeholder="Organization name" aria-label="Organization name" required maxLength={150} />
      <input className={field} name="contact_person" placeholder="Contact person" aria-label="Contact person" required maxLength={100} />
      <input className={field} name="email" type="email" placeholder="Email" aria-label="Email" required maxLength={200} />
      <select className={field} name="partnership_type" aria-label="Partnership type" value={type} onChange={(e) => setType(e.target.value)}>{types.map((t) => <option key={t}>{t}</option>)}</select>
      <textarea className={`${field} md:col-span-2`} name="message" rows="4" placeholder="Message" aria-label="Message" maxLength={2000} />
      <button className="btn btn-main md:col-span-2">Send Enquiry</button>
      <p role="status" className="text-sm text-peri md:col-span-2">{status}</p>
    </form>
  )
}

export function Partners({ preset }) {
  const [type, setType] = useState('Sponsor')
  const choose = (t) => { setType(t); document.getElementById('enquiry').scrollIntoView() }
  useEffect(() => { if (types.includes(preset)) choose(preset) }, [preset])
  return (
    <>
      <PageHero title="Partner With DevQueens" line="Help women developers build what comes next." />
      <Section title="Why Partner With DevQueens?">
        <Columns items={[['Reach Builders', '300+ registrations from across India last season.'], ['Real Engagement', '150+ hackers and 35+ teams attended.'], ['Visible Impact', 'Stand with a community that lifts women in tech.']]} />
      </Section>
      <Section title="Our Sponsors"><LogoGrid logos={sponsors} /></Section>
      <Section title="Community Partners"><LogoGrid logos={communities} upcoming="Upcoming Community" invite="Every queen needs her court." line="Join as a community partner →" href="#/partners/Community Partner" /></Section>
      <Section title="Ways to Partner">
        <div className="grid gap-8 md:grid-cols-2">
          {[['Sponsor Us', 'For companies, brands and organizations offering financial or in-kind support.', ['Logo on website and event creatives', 'Opening ceremony recognition', 'Social media spotlights', 'Sponsor-branded tracks', 'Speaking and mentoring slots'], 'Sponsor'],
            ['Become a Community Partner', 'For developer communities, student clubs, college societies and tech organizations.', ['Your community’s name alongside DevQueens', 'Cross-promotion on socials', 'A hackathon opportunity for your members', 'Connect with other builders'], 'Community Partner']].map(([t, d, list, val]) => (
            <div key={val} className="arch flex flex-col items-center px-8 py-10 text-center">
              <h3 className="font-display text-xl text-orchid">{t}</h3><p className="mt-3">{d}</p>
              <ul className="my-6 w-full max-w-xs grow space-y-3 text-left text-peri">{list.map((x) => <li key={x} className="grid grid-cols-[1.25rem_1fr] gap-2"><span className="text-center text-orchid" aria-hidden="true">✦</span><span>{x}</span></li>)}</ul>
              <button type="button" className="btn btn-main" onClick={() => choose(val)}>{t}</button>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-peri">Benefits depend on the sponsorship level. Ask us for details.</p>
      </Section>
      <Section title="Partnership Enquiry"><EnquiryForm type={type} setType={setType} /></Section>
    </>
  )
}

export const Faqs = () => (
  <>
    <PageHero title="FAQs" line="Everything you need before your quest."><Register /></PageHero>
    <div className="mx-auto max-w-3xl px-6 pt-8 pb-16">
      {faqs.flatMap(([, qs]) => qs).map(([q, ans]) => (
        <details key={q} className="group max-w-3xl border-b border-peri/25 py-4">
          <summary className="flex cursor-pointer list-none justify-between gap-4 text-lg font-medium hover:text-orchid">{q}<span className="text-orchid transition group-open:rotate-45" aria-hidden="true">+</span></summary>
          <p className="mt-3 text-body">{ans}</p>
        </details>
      ))}
    </div>
  </>
)

const Legal = ({ title, items }) => (
  <>
    <PageHero title={title} line="Draft: please review before launch." />
    <div className="mx-auto max-w-3xl space-y-5 px-6 py-8 leading-relaxed">{items.map((t) => <p key={t}>{t}</p>)}</div>
  </>
)
export const Privacy = () => <Legal title="Privacy Policy" items={[
  'When you send a partnership enquiry, we collect the organization name, contact person, email, partnership type and message you provide.',
  'We use these details only to respond to your enquiry. We do not sell them.',
  'Registration happens on Devfolio, which has its own privacy policy.',
  `To ask us to correct or delete your details, email ${config.email}.`]} />
export const Terms = () => <Legal title="Terms & Conditions" items={[
  'By taking part in DevQueens you agree to treat everyone with respect and to follow the organisers’ instructions.',
  'Projects must be your team’s own work, with third-party material used according to its licence.',
  'Event details, rules and prizes may change. Updates will be shared with registered participants.',
  `Questions can be sent to ${config.email}.`]} />
