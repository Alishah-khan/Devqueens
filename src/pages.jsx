import { useEffect, useState } from 'react'
import { Card, Portal } from './Magic.jsx'
import PrizeStage from './PrizeStage.jsx'
import { config } from './config.js'
import { communities, eventDate, faqs, specialAwards, sponsors, team } from './content.js'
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
  <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
    {items.map(([t, d]) => (
      <div key={t}><dt className="text-lg font-medium text-orchid">{t}</dt><dd className="mt-2 text-body">{d}</dd></div>
    ))}
  </dl>
)

const Marquee = ({ ids, reverse }) => (
  <div className={`marquee ${reverse ? 'reverse' : ''}`}>
    {[...ids, ...ids, ...ids, ...ids].map((n, i) => (
      <img key={i} src={img(`photo${n}.webp`)} alt={i < ids.length ? 'DevQueens previous season' : ''} className="mr-4 h-28 w-auto shrink-0 rounded-lg border border-orchid/40 md:h-40" />
    ))}
  </div>
)

export const Home = () => (
  <>
    <header className="mx-auto grid min-h-screen max-w-6xl items-center gap-16 px-6 pt-28 pb-16 md:grid-cols-[1.2fr_1fr]">
      <div className="text-center md:text-left">
        <h1 className="mt-5">
          <img src={img('logo.png')} alt="DevQueens" className="mx-auto w-full max-w-xl drop-shadow-[0_0_30px_#d9aefe66] md:mx-0" />
          <span className="mt-4 block font-display text-xl text-orchid md:text-2xl">Women's Hackathon – 2</span>
        </h1>
        <p className="mt-6 text-xl">Women building, innovating and creating impact.</p>
        <p className="mt-3 text-peri">{eventDate}</p>
        <div className="mt-9"><Register /></div>
      </div>
      <Portal src={img('hero.png')} />
    </header>

    <Section title="More Than Just a Hackathon.">
      <p className="mb-12 max-w-2xl text-lg">DevQueens brings women developers, mentors and industry professionals together to solve real-world problems.</p>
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
      <LogoGrid logos={sponsors} placeholder="sponsor_logo" />
      <Cta href="#/partners/Sponsor">Become a Sponsor</Cta>
    </Section>

    <Section title="Stronger Together.">
      <LogoGrid logos={communities} placeholder="community_logo" />
      <Cta href="#/partners/Community Partner">Become a Community Partner</Cta>
    </Section>
  </>
)

export const About = () => (
  <>
    <PageHero title="DevQueens Women's Hackathon – 2" line="Queens don't wait, they innovate." />
    <Section title="Our Community">
      <p className="max-w-2xl text-lg leading-relaxed">DevQueens is a safe space where women in tech can learn, contribute and grow. Experienced members guide those just starting out, through hands-on sessions, competitions and our yearly hackathon.</p>
    </Section>
    <Section title="Mission & Vision">
      <div className="grid gap-10 md:grid-cols-2">
        {[['Mission', 'Learn, build and rise together.'], ['Vision', 'A tech world where every woman’s talent is seen.']].map(([k, v]) => (
          <div key={k}>
            <p className="text-lg font-medium text-orchid">{k}</p>
            <p className="mt-3 font-display text-xl leading-snug md:text-2xl">{v}</p>
          </div>
        ))}
      </div>
    </Section>
    <Section title="Why This Hackathon?">
      <p className="max-w-2xl text-lg leading-relaxed">Many women already do strong work, yet some underestimate themselves and others have never heard of the roles they could grow into. This hackathon helps them see what they are good at and go after the next step.</p>
    </Section>
    <Section title="Team">
      <p className="-mt-6 mb-10 text-sm text-peri">Hover or tap to meet the team</p>
      <div className="flex flex-wrap justify-center gap-10">
        {team.map(([name, role, photo], i) => (
          <div key={i} className={`orbit ${i % 2 ? 'md:mt-10' : ''}`} style={{ animationDelay: `${i * -1.3}s` }}>
            <button type="button" className="member" aria-label={`${name}, ${role}`}>
              <span className="role px-3 font-display text-base text-mist">{role}</span>
              <span className="photo">
                {photo ? <img src={img(photo)} alt="" className="h-full w-full object-cover" />
                  : <svg viewBox="0 0 24 24" className="h-16 w-16" fill="#a0b2e8" aria-hidden="true"><circle cx="12" cy="8" r="4.5" /><path d="M3 22a9 8 0 0 1 18 0z" /></svg>}
                <span className="absolute inset-x-0 bottom-0 bg-night/80 py-2 text-xs">{name}</span>
              </span>
            </button>
          </div>
        ))}
      </div>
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
    <div className="mx-auto max-w-6xl px-6 pb-16"><Register /></div>
  </>
)

const Info = ({ title, items }) => (
  <section className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1fr_2.4fr]">
    <h2 className="heading self-start font-display text-2xl md:text-3xl">{title}</h2>
    <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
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
      <Section title="Our Sponsors"><LogoGrid logos={sponsors} placeholder="sponsor_logo" /></Section>
      <Section title="Community Partners"><LogoGrid logos={communities} placeholder="community_logo" /></Section>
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
    <div className="mx-auto max-w-6xl px-6 pb-16">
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
    <div className="mx-auto max-w-6xl space-y-5 px-6 py-8 leading-relaxed [&>p]:max-w-2xl">{items.map((t) => <p key={t}>{t}</p>)}</div>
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
