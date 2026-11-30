import { useState } from 'react'
import dsaLogo from './assets/logos/dreamspace-academy.svg'
import bmcLogo from './assets/logos/batticaloa-municipal-council.webp'
import chamberLogo from './assets/logos/batticaloa-chamber-of-commerce.webp'

const APPLY_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdDWGRM2FZ4IU4oDclbTAasUMIiraXJoNP2OPa2_IJhh8yy4Q/viewform'
const CRITERIA_URL =
  'https://docs.google.com/document/d/1vBrQO-mAxsZyh0XMz5wswFkX4lWm9JlJYKY7hqpdBIA/edit?usp=sharing'

// Applications close at the end of 31 December 2026, Sri Lanka time (UTC+5:30).
const CLOSES_AT = new Date('2027-01-01T00:00:00+05:30')

function daysLeft(now: Date): number {
  return Math.ceil((CLOSES_AT.getTime() - now.getTime()) / 86_400_000)
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path
        fill="currentColor"
        d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
      />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path
        fill="currentColor"
        d="M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2V2Zm12 8H5v10h14V10ZM7 12h2v2H7v-2Zm4 0h2v2h-2v-2Zm4 0h2v2h-2v-2Zm-8 4h2v2H7v-2Zm4 0h2v2h-2v-2Z"
      />
    </svg>
  )
}

export default function App() {
  const [left] = useState(() => daysLeft(new Date()))
  const open = left > 0

  return (
    <div className="page">
      <main className="poster">
        <header className="logos" aria-label="Organisers">
          <img src={dsaLogo} alt="DreamSpace Academy" className="logo logo-dsa" />
          <img src={bmcLogo} alt="Batticaloa Municipal Council" className="logo" />
          <img
            src={chamberLogo}
            alt="Batticaloa District Chamber of Commerce, Industry and Agriculture"
            className="logo"
          />
        </header>

        <h1 className="title">
          <span>Green Business</span>
          <span>
            Awards <span className="year">2027</span>
          </span>
        </h1>

        <p className="tagline">
          Celebrating Businesses. Inspiring Sustainability. Building a Greener Future!
        </p>

        <div className="banners">
          <div className="banner">
            <PinIcon />
            <p>Calling All Businesses Within Batticaloa Municipal Council Limits!</p>
          </div>
          <div className="banner">
            <CalendarIcon />
            <p>
              <span className="banner-label">Application deadline</span>
              31 December 2026
            </p>
          </div>
        </div>

        <p className="invite">
          We invite all eligible businesses to showcase their commitment to environmental
          responsibility and sustainable business practices.
        </p>

        <div className="cta">
          {open ? (
            <>
              <a className="apply" href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                Apply Now
                <span className="apply-ta" lang="ta">இப்போதே விண்ணப்பியுங்கள்</span>
              </a>
              <p className="countdown" aria-live="polite">
                {left === 1 ? 'Last day to apply!' : `${left} days left to apply`}
              </p>
            </>
          ) : (
            <p className="closed">Applications for 2027 are now closed. Thank you!</p>
          )}
          <a className="criteria" href={CRITERIA_URL} target="_blank" rel="noopener noreferrer">
            Read the rules and eligibility criteria
          </a>
        </div>

        <ul className="facts">
          <li>
            No application fee
            <span lang="ta">விண்ணப்பக் கட்டணம் இல்லை</span>
          </li>
          <li>
            Apply in Tamil or English
            <span lang="ta">தமிழ் அல்லது ஆங்கிலத்தில் விண்ணப்பிக்கலாம்</span>
          </li>
          <li>
            Judging in January, awards in February 2027
            <span lang="ta">மதிப்பீடு ஜனவரி, விருதுகள் பிப்ரவரி 2027</span>
          </li>
          <li>
            Category winners receive LKR 25,000 to reinvest
            <span lang="ta">பிரிவு வெற்றியாளர்களுக்கு ரூ. 25,000</span>
          </li>
        </ul>

        <footer className="credits">
          <p>
            Jointly initiated by DreamSpace Academy and the Batticaloa Municipal Council, in
            collaboration with the Central Environmental Authority (CEA), the Industrial
            Development Board (IDB), Batticaloa, and the Batticaloa District Chamber of Commerce,
            Industry and Agriculture.
          </p>
        </footer>
      </main>
    </div>
  )
}
