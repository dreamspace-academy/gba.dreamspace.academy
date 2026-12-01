import { useEffect, useState } from 'react'
import dsaLogo from './assets/logos/dreamspace-academy.svg'
import bmcLogo from './assets/logos/batticaloa-municipal-council.webp'
import chamberLogo from './assets/logos/batticaloa-chamber-of-commerce.webp'
import { Landscape } from './papercut'
import { COPY, type Lang } from './i18n'

const APPLY_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdDWGRM2FZ4IU4oDclbTAasUMIiraXJoNP2OPa2_IJhh8yy4Q/viewform'
const CRITERIA_URL =
  'https://docs.google.com/document/d/1vBrQO-mAxsZyh0XMz5wswFkX4lWm9JlJYKY7hqpdBIA/'
const CRITERIA_TA_URL =
  'https://docs.google.com/document/d/1feNNVAA4FHE4X-ZnHYYRTS-AwHMwW93JyUTgPQcNpxI/'

// Applications close at the end of 31 December 2026, Sri Lanka time (UTC+5:30).
const CLOSES_AT = new Date('2027-01-01T00:00:00+05:30').getTime()

function remaining(now: number) {
  const ms = Math.max(0, CLOSES_AT - now)
  return {
    open: ms > 0,
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    minutes: Math.floor(ms / 60_000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  }
}

function useCountdown() {
  const [state, setState] = useState(() => remaining(Date.now()))
  useEffect(() => {
    const id = window.setInterval(() => setState(remaining(Date.now())), 1000)
    return () => window.clearInterval(id)
  }, [])
  return state
}

const pad = (n: number) => String(n).padStart(2, '0')

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="meta-icon">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const ICONS = {
  fee: 'M12 3v18M17 7.5c0-1.9-2.2-3-5-3s-5 1.1-5 3 2.2 2.6 5 3.2 5 1.4 5 3.3-2.2 3-5 3-5-1.1-5-3',
  lang: 'M4 5h9M8.5 3v2M6 5c.6 3.4 2.6 6 6 7.5M11 5c-.8 4-3.4 7-7 8.5M13 21l4-9 4 9M14.5 18h5',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4v3h-4z',
  pin: 'M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Zm0-8.7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
}

// The visitor's language. Tamil is the default; ?lang=en in the link wins, then a
// choice the visitor made with the toggle. (The key was renamed when Tamil became
// the default, because the old one recorded English for every earlier visit.)
const LANG_KEY = 'gba-lang-choice'
function initialLang(): Lang {
  if (typeof window === 'undefined') return 'ta'
  const q = new URLSearchParams(window.location.search).get('lang')
  if (q === 'ta' || q === 'en') return q
  try {
    return window.localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ta'
  } catch {
    return 'ta'
  }
}

export default function App() {
  const t = useCountdown()
  const [lang, setLang] = useState<Lang>(initialLang)
  const c = COPY[lang]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Only a deliberate toggle is remembered.
  const toggleLang = () => {
    const next = lang === 'en' ? 'ta' : 'en'
    setLang(next)
    try {
      window.localStorage.setItem(LANG_KEY, next)
    } catch {
      /* storage blocked: the toggle still works for this visit */
    }
  }

  return (
    <div className={`page lang-${lang}`}>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="logo-link" href="https://dreamspace.academy" target="_blank" rel="noopener" title="DreamSpace Academy website">
            <img src={dsaLogo} alt="DreamSpace Academy" className="logo" width={141} height={50} />
          </a>
          <img src={bmcLogo} alt="Batticaloa Municipal Council" className="logo" width={202} height={50} />
          <img
            src={chamberLogo}
            alt="Batticaloa District Chamber of Commerce, Industry and Agriculture"
            className="logo"
            width={147}
            height={50}
          />
          <button
          type="button"
          className="lang-toggle"
          onClick={toggleLang}
          aria-label={c.toggleLabel}
          lang={lang === 'en' ? 'ta' : 'en'}
        >
          <svg className="lang-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
          </svg>
          {c.toggleTo}
        </button>
        </div>
      </header>

      <main className="hero">
        <Landscape />

        <div className="hero-inner">
          <section className="copy">
            <p className="eyebrow">
              <Icon d={ICONS.pin} />
              {c.eyebrow}
            </p>

            <h1 className="title">
              {c.titleA}
              <br />
              {c.titleB} <span className="year">2027</span>
            </h1>

            <p className="tagline">{c.tagline}</p>

            <p className="lead">{c.lead}</p>

            <div className="actions">
              {t.open ? (
                <a className="btn-apply" href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                  {c.apply}
                  <Icon d={ICONS.arrow} />
                </a>
              ) : (
                <span className="btn-apply is-closed">{c.closed}</span>
              )}
              <div className="criteria">
                <span className="criteria-label">{c.criteria}</span>
                <span className="criteria-links">
                  <a className="btn-ghost" href={CRITERIA_URL} target="_blank" rel="noopener noreferrer" hrefLang="en">
                    English
                  </a>
                  <a className="btn-ghost" href={CRITERIA_TA_URL} target="_blank" rel="noopener noreferrer" hrefLang="ta" lang="ta">
                    தமிழ்
                  </a>
                </span>
              </div>
            </div>
          </section>

          <aside className="card" aria-label={c.deadlineLabel}>
            <p className="card-label">{c.deadlineLabel}</p>
            <p className="card-date">{c.deadline}</p>

            {import.meta.env.SSR ? null : t.open ? (
              <div className="countdown" role="timer" aria-live="off">
                {[t.days, t.hours, t.minutes, t.seconds].map((value, i) => (
                  <div className="unit" key={i}>
                    <span className="unit-value">{i === 0 ? value : pad(value)}</span>
                    <span className="unit-label">{c.units[i]}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="card-closed">{c.closedNote}</p>
            )}

            <ul className="meta">
              <li>
                <Icon d={ICONS.fee} />
                <span>
                  <strong>{c.feeTitle}</strong>
                  {c.feeText}
                </span>
              </li>
              <li>
                <Icon d={ICONS.lang} />
                <span>
                  <strong>{c.langTitle}</strong>
                  {c.langText}
                </span>
              </li>
              <li>
                <Icon d={ICONS.trophy} />
                <span>
                  <strong>{c.awardTitle}</strong>
                  {c.awardText}
                </span>
              </li>
            </ul>
          </aside>
        </div>

      </main>

      <footer className="credits">{c.credits}</footer>
    </div>
  )
}
