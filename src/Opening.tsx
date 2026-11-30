// /opening: the launch ceremony. Velvet curtains cover the landing page; one touch
// (or Enter / Space) draws them open, lifts the swag valance and releases a shower of
// paper leaves and gold flecks, then hands over to the live landing page.
// Press R to close the curtains again for a rehearsal.
import { useCallback, useEffect, useState } from 'react'
import App from './App'
import dsaLogo from './assets/logos/dreamspace-academy.svg'
import bmcLogo from './assets/logos/batticaloa-municipal-council.webp'
import chamberLogo from './assets/logos/batticaloa-chamber-of-commerce.webp'

type Stage = 'closed' | 'opening' | 'open'

// Deterministic scatter, so the burst is identical on every rehearsal.
const rand = (i: number, k: number) => {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453
  return x - Math.floor(x)
}

const PIECES = Array.from({ length: 70 }, (_, i) => ({
  left: rand(i, 1) * 100,
  delay: rand(i, 2) * 1.4,
  duration: 3.2 + rand(i, 3) * 2.6,
  drift: (rand(i, 4) - 0.5) * 40,
  spin: (rand(i, 5) - 0.5) * 1440,
  size: 14 + rand(i, 6) * 22,
  kind: i % 5 === 0 ? 'fleck' : 'leaf',
  tone: ['#a2d7af', '#69bf7e', '#46a45e', '#cdead4', '#f1e4b3'][i % 5],
}))

// A stage drape made of velvet folds. Index 0 is the outer fold, the last one is the
// leading edge that is pulled first; each fold follows a beat later, so the
// fabric bunches up at the side like a real traveller curtain.
const FOLDS = 14
function Drape({ side }: { side: 'left' | 'right' }) {
  return (
    <div className={`drape drape-${side}`}>
      {Array.from({ length: FOLDS }, (_, i) => (
        <div key={i} className="fold" style={{ ['--i' as string]: i, ['--n' as string]: FOLDS }}>
          <div className="fold-cloth" />
        </div>
      ))}
    </div>
  )
}

// Swag valance: overlapping scooped festoons across the top of the stage, each
// built from nested folds (largest first, smaller ones laid over it) so every
// fold shows as a shaded crescent. The centre swag is larger and sits in front.
// Swags repeat past both sides of the 1600-wide drawing; the svg lets them
// overflow, so any screen wider than the drawing still has swags to its edges.
const SWAGS = [
  ...[-1160, -500, 2100, 2760].map((x) => ({ x, w: 760, d: 215, z: 0 })),
  { x: -60, w: 640, d: 205, z: 1 },
  { x: 1660, w: 640, d: 205, z: 1 },
  { x: 330, w: 680, d: 225, z: 2 },
  { x: 1270, w: 680, d: 225, z: 2 },
  { x: 800, w: 800, d: 260, z: 3 },
]
const SWAG_FOLDS = 6

function swagPath(x: number, w: number, depth: number, lip: number) {
  const l = x - w / 2, r = x + w / 2
  return `M${l},-10 L${r},-10 L${r},${lip} Q${x},${depth * 2 - lip} ${l},${lip} Z`
}

function Valance() {
  // Landscape: fit the whole drawing (meet) so wide screens never slice the swag
  // bottoms. Portrait: scale to the valance height (slice) so phones get full-size
  // swags; the sides overflow, and the bottom can never be cut because height rules.
  const [portrait, setPortrait] = useState(() => window.matchMedia('(orientation: portrait)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(orientation: portrait)')
    const on = () => setPortrait(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const ordered = [...SWAGS].sort((a, b) => a.z - b.z)
  return (
    <svg className="valance" viewBox="0 0 1600 300" preserveAspectRatio={portrait ? 'xMidYMin slice' : 'xMidYMin meet'} aria-hidden="true">
      <defs>
        <linearGradient id="swag-fold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1d12" />
          <stop offset="0.55" stopColor="#23522f" />
          <stop offset="0.85" stopColor="#4f9a5f" />
          <stop offset="1" stopColor="#2a5f37" />
        </linearGradient>
        <filter id="swag-shadow" x="-10%" y="-10%" width="120%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#020a05" floodOpacity="0.6" />
        </filter>
      </defs>
      <rect x="-2000" y="-10" width="5600" height="36" fill="#0b1d12" />
      {ordered.map((sw) => (
        <g key={sw.x} filter="url(#swag-shadow)">
          {Array.from({ length: SWAG_FOLDS }, (_, j) => {
            const t = j / SWAG_FOLDS
            const depth = sw.d * (1 - t * 0.78)
            const w = sw.w * (1 - t * 0.06)
            return (
              <path
                key={j}
                d={swagPath(sw.x, w, depth, 18 + t * 6)}
                fill="url(#swag-fold)"
                stroke={j === 0 ? '#c9b46e' : 'rgb(2 10 5 / .35)'}
                strokeWidth={j === 0 ? 3 : 1.2}
              />
            )
          })}
        </g>
      ))}
    </svg>
  )
}

const LEAF = 'M0,12 C6,0 18,0 24,12 C18,24 6,24 0,12 Z'

export default function Opening() {
  const [stage, setStage] = useState<Stage>('closed')

  const open = useCallback(() => {
    setStage((s) => {
      if (s !== 'closed') return s
      window.setTimeout(() => setStage('open'), 6000)
      return 'opening'
    })
  }, [])

  // No scrollbar on the stage until the curtains are fully open.
  useEffect(() => {
    document.documentElement.style.overflow = stage === 'open' ? '' : 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [stage])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') open()
      if (e.key === 'r' || e.key === 'R') setStage('closed')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className={`ceremony is-${stage}`}>
      <div className="stage-page">
        <App />
      </div>

      {stage !== 'open' && (
        <div className="curtains" onClick={open} role="presentation">
          <Drape side="left" />
          <Drape side="right" />
          <div className="spotlight" />
          <div className="beams" />
          <Valance />

          <div className="invite">
            <div className="invite-logos">
              <img src={dsaLogo} alt="DreamSpace Academy" />
              <img src={bmcLogo} alt="Batticaloa Municipal Council" />
              <img src={chamberLogo} alt="Batticaloa District Chamber of Commerce, Industry and Agriculture" />
            </div>
            <p className="invite-kicker">Official launch</p>
            <h1 className="invite-title">
              Green Business Awards <span>2027</span>
            </h1>
            <button className="invite-button" onClick={open} autoFocus>
              Launch
            </button>
          </div>

          {stage === 'opening' && (
            <div className="burst" aria-hidden="true">
              {PIECES.map((p, i) => (
                <span
                  key={i}
                  className={`piece ${p.kind}`}
                  style={{
                    left: `${p.left}%`,
                    width: p.size,
                    height: p.kind === 'fleck' ? p.size / 3 : p.size,
                    animationDelay: `${0.5 + p.delay}s`,
                    animationDuration: `${p.duration}s`,
                    ['--drift' as string]: `${p.drift}vw`,
                    ['--spin' as string]: `${p.spin}deg`,
                    color: p.tone,
                  }}
                >
                  {p.kind === 'leaf' && (
                    <svg viewBox="0 0 24 24"><path d={LEAF} fill="currentColor" /></svg>
                  )}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
