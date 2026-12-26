import { config } from './config.js'

const icons = {
  Mail: <path d="M3 6h18v12H3z M3 7l9 7 9-7" />,
  Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  LinkedIn: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7 M8 7h.01 M12 17v-7 M12 13c0-4 5-4 5 0v4" /></>,
  GitHub: <path d="M9 21v-3c-4 1-5-2-6-2 M15 21v-4c0-1 0-2-1-2 3 0 6-2 6-6 0-1-.5-2.500-1.500-3.500.3-1 .3-2 0-3-1.500 0-2.500 1-3.500 1.500a12 12 0 0 0-6 0C8 3.500 7 2.500 5.500 2.500c-.3 1-.3 2 0 3C4.500 6.500 4 8 4 9c0 4 3 6 6 6-1 0-1 1-1 2" />,
  Discord: <><path d="M8 6c3-1 5-1 8 0l2 1c2 3 3 7 3 10-2 1-3 2-5 2l-1-2c-2 .5-4 .5-6 0l-1 2c-2 0-3-1-5-2 0-3 1-7 3-10z" /><path d="M9 12h.01 M15 12h.01" /></>,
}

export default function Socials() {
  const links = [['Mail', `mailto:${config.email}`], ['Instagram', config.instagram], ['LinkedIn', config.linkedin], ['GitHub', config.github], ['Discord', config.discord]]
  return (
    <div className="mt-6 flex justify-center gap-4">
      {links.map(([name, url]) => (
        <a key={name} href={url || undefined} aria-label={name} title={url ? name : `${name}: link not added yet`}
          {...(url && name !== 'Mail' && { target: '_blank', rel: 'noopener noreferrer' })}
          className={`grid h-11 w-11 place-items-center rounded-full border border-lilac/40 ${url ? 'hover:border-orchid hover:text-orchid' : 'opacity-40'}`}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
        </a>
      ))}
    </div>
  )
}
