// Paper-cut artwork: wavy layered edges, a layered portal and leaf sprigs.
// Every shape is generated here, so it stays crisp at any size and needs no images.

type Pt = [number, number]

// Smooth closed or open path through points (Catmull-Rom to cubic Bezier).
function smooth(points: Pt[], closed: boolean): string {
  const n = points.length
  const at = (i: number) => (closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))])
  let d = `M${points[0][0].toFixed(2)},${points[0][1].toFixed(2)}`
  const last = closed ? n : n - 1
  for (let i = 0; i < last; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2)
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(2)},${c1[1].toFixed(2)} ${c2[0].toFixed(2)},${c2[1].toFixed(2)} ${p2[0].toFixed(2)},${p2[1].toFixed(2)}`
  }
  return closed ? d + 'Z' : d
}

// An organic closed blob around (50,50).
function blob(radius: number, seed: number): string {
  const pts: Pt[] = []
  const k = 14
  for (let i = 0; i < k; i++) {
    const a = (i / k) * Math.PI * 2
    const r = radius * (1 + 0.07 * Math.sin(3 * a + seed) + 0.045 * Math.sin(5 * a + seed * 2.3))
    pts.push([50 + r * Math.cos(a), 50 + r * Math.sin(a)])
  }
  return smooth(pts, true)
}

// Paper ramp, top sheet (darkest) to the base paper. Each sheet is shaded from a
// darker left (under the sheet above it) to a lighter cut edge.
const SHEETS = [
  { id: 's5', edge: 905, amp: 60, phase: 0.6, from: '#439d5a', to: '#48a860' },
  { id: 's4', edge: 835, amp: 64, phase: 1.2, from: '#367d47', to: '#3a884e' },
  { id: 's3', edge: 765, amp: 58, phase: 1.9, from: '#296037', to: '#2e6b3d' },
  { id: 's2', edge: 700, amp: 52, phase: 2.5, from: '#1f4729', to: '#23522f' },
  { id: 's1', edge: 640, amp: 40, phase: 3.1, from: '#15301c', to: '#183921' },
]

function sheetEdge(edge: number, amp: number, phase: number, horizontal: boolean, len: number): Pt[] {
  const pts: Pt[] = []
  for (let i = 0; i <= 6; i++) {
    const t = (i / 6) * len
    const w = edge + amp * Math.sin(phase + i * 1.15) + amp * 0.35 * Math.sin(phase * 1.7 + i * 2.3)
    pts.push(horizontal ? [t, w] : [w, t])
  }
  return pts
}

function Sheets({ horizontal }: { horizontal: boolean }) {
  const W = horizontal ? 900 : 1440
  const H = horizontal ? 420 : 900
  return (
    <svg
      className={`sheets ${horizontal ? 'is-horizontal' : 'is-vertical'}`}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio={horizontal ? 'xMidYMin slice' : 'xMinYMid slice'}
    >
      <defs>
        <filter id={`cast-${horizontal ? 'h' : 'v'}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx={horizontal ? 0 : 14} dy={horizontal ? 14 : 6} stdDeviation="16" floodColor="#03170c" floodOpacity="0.5" />
        </filter>
        {SHEETS.map((sh) => (
          <linearGradient key={sh.id} id={`${sh.id}-${horizontal ? 'h' : 'v'}`} x1="0" y1="0" x2={horizontal ? 0 : 1} y2={horizontal ? 1 : 0}>
            <stop offset="0.55" stopColor={sh.from} />
            <stop offset="1" stopColor={sh.to} />
          </linearGradient>
        ))}
      </defs>
      {SHEETS.map((sh, i) => {
        const edge = horizontal ? 70 + (SHEETS.length - 1 - i) * 62 : sh.edge
        const pts = sheetEdge(edge, horizontal ? sh.amp * 0.55 : sh.amp, sh.phase, horizontal, horizontal ? W : H)
        const curve = smooth(pts, false)
        const d = horizontal ? `${curve} L${W},0 L0,0 Z` : `${curve} L0,${H} L0,0 Z`
        return (
          <g key={sh.id}>
            <path d={d} fill={`url(#${sh.id}-${horizontal ? 'h' : 'v'})`} filter={`url(#cast-${horizontal ? 'h' : 'v'})`} />
            <path d={curve} className="sheet-edge" />
          </g>
        )
      })}
    </svg>
  )
}

export function PaperLayers() {
  return (
    <div className="paper-layers" aria-hidden="true">
      <Sheets horizontal={false} />
      <Sheets horizontal />
    </div>
  )
}

// A leaf sprig: a curved stem with paired leaves, drawn in a 0..120 x 0..60 box.
const LEAF = 'M0,0 C5,-7 16,-8 24,0 C16,8 5,7 0,0 Z'
export function Sprig({ className, leaves = 5 }: { className?: string; leaves?: number }) {
  const items = []
  for (let i = 0; i < leaves; i++) {
    const x = 14 + i * 20
    const y = 34 - Math.sin((i / leaves) * Math.PI) * 10
    const s = 1 - i * 0.08
    items.push(
      <path key={`a${i}`} d={LEAF} transform={`translate(${x},${y}) rotate(-38) scale(${s})`} />,
      <path key={`b${i}`} d={LEAF} transform={`translate(${x + 6},${y + 1}) rotate(34) scale(${s})`} />,
    )
  }
  return (
    <svg className={`sprig ${className ?? ''}`} viewBox="0 0 130 60" aria-hidden="true">
      <path className="stem" d="M2,40 C30,30 70,20 126,22" fill="none" strokeWidth="2.4" strokeLinecap="round" />
      {items}
      <path d={LEAF} transform="translate(118,22) rotate(-4) scale(0.9)" />
    </svg>
  )
}

// The portal is a hole cut through stacked sheets, built deepest first. Each sheet
// is a disc with a hole; its drop shadow falls into the hole onto the sheet below,
// and leaf clusters slide in between sheets so their stems tuck under the next one.
const LEVELS = [
  { hole: 29.5, seed: 4.4, color: '#2b6439' },
  { hole: 33, seed: 3.5, color: '#3f9254' },
  { hole: 36.5, seed: 2.6, color: '#4db266' },
  { hole: 40, seed: 1.4, color: '#69bf7e' },
  { hole: 43.3, seed: 0.3, color: '#86cb97' },
]
const DISC = 'M50,1 A49,49 0 1 1 49.99,1 Z'
const DISC_INNER = 'M50,4.5 A45.5,45.5 0 1 1 49.99,4.5 Z'
// The top sheet reaches past the clip, so its outer edge (and that edge's shadow) never shows.
const DISC_TOP = 'M50,-6 A56,56 0 1 1 49.99,-6 Z'

// Leaves that sit on the sheet below level `under`, pointing into the hole.
const TUCKED: { under: number; angle: number; s: number; curl: number; tone: string }[] = [
  { under: 1, angle: 150, s: 0.85, curl: -16, tone: '#a2d7af' },
  { under: 1, angle: 25, s: 0.75, curl: 20, tone: '#a2d7af' },
  { under: 2, angle: 95, s: 0.9, curl: 14, tone: '#cdead4' },
  { under: 3, angle: 212, s: 1.05, curl: 18, tone: '#e2f3e7' },
  { under: 3, angle: 236, s: 0.8, curl: -12, tone: '#cdead4' },
  { under: 3, angle: 322, s: 1, curl: -20, tone: '#e2f3e7' },
]
const WINDOW = blob(29.5, 4.4)

// A wavy strip of lagoon water, two wavelengths wider than the window so it can drift.
function waterPath(top: number, amp: number, wl: number): string {
  let d = `M-40,${top}`
  for (let x = -40; x < 140; x += wl) {
    d += ` q${wl / 4},${-amp} ${wl / 2},0 t${wl / 2},0`
  }
  return d + ' V100 H-40 Z'
}

// Palmyra palm: a slightly curved trunk and a fan of fronds that sway from the crown.
function Palm({ x, base, top, lean, scale = 1 }: { x: number; base: number; top: number; lean: number; scale?: number }) {
  const cx = x + lean
  const fronds = []
  for (let i = 0; i < 11; i++) {
    const a = (-170 + i * 16) * (Math.PI / 180)
    const len = (8 + (i % 2) * 1.6) * scale
    const ex = cx + Math.cos(a) * len
    const ey = top + Math.sin(a) * len * 0.8
    const nx = -Math.sin(a) * 1.3 * scale
    const ny = Math.cos(a) * 1.3 * scale
    fronds.push(
      <path
        key={i}
        d={`M${cx},${top} Q${(cx + ex) / 2 + nx},${(top + ey) / 2 + ny} ${ex},${ey} Q${(cx + ex) / 2 - nx},${(top + ey) / 2 - ny} ${cx},${top}Z`}
      />,
    )
  }
  return (
    <g className="palm">
      <path className="trunk" d={`M${x - 0.8 * scale},${base} Q${x + lean * 0.2},${(base + top) / 2} ${cx - 0.45 * scale},${top} L${cx + 0.45 * scale},${top} Q${x + lean * 0.2 + 1.2 * scale},${(base + top) / 2} ${x + 0.8 * scale},${base}Z`} />
      <g className="crown" style={{ transformOrigin: `${cx}px ${top}px` }}>
        {fronds}
        <circle cx={cx} cy={top} r={1.1 * scale} />
      </g>
    </g>
  )
}

// Kallady bridge: steel truss spans on piers across the lagoon.
function Bridge() {
  const spans = 5, x0 = 14, x1 = 86, top = 55.4, deck = 59
  const w = (x1 - x0) / spans
  let chord = ''
  let lattice = ''
  for (let i = 0; i < spans; i++) {
    const a = x0 + i * w, b = a + w
    chord += `M${a + 0.4},${deck} L${a + 1.6},${top} L${b - 1.6},${top} L${b - 0.4},${deck} `
    const n = 6
    for (let k = 0; k < n; k++) {
      const xa = a + 1.6 + ((b - a - 3.2) / n) * k
      const xb = xa + (b - a - 3.2) / n
      lattice += `M${xa},${top} L${(xa + xb) / 2},${deck} L${xb},${top} `
    }
  }
  const piers = []
  for (let i = 0; i <= spans; i++) piers.push(<rect key={i} x={x0 + i * w - 0.7} y={deck} width={1.4} height={4} />)
  return (
    <g className="bridge" filter="url(#paper)">
      {piers}
      <rect x={x0} y={deck - 0.6} width={x1 - x0} height={1.2} />
      <path d={chord} fill="none" strokeWidth={0.7} strokeLinejoin="round" />
      <path d={lattice} fill="none" strokeWidth={0.32} />
    </g>
  )
}

function Lighthouse() {
  return (
    <g className="lighthouse" filter="url(#paper)">
      <path className="lh-body" d="M30.6,63 L31.9,28.8 L35.1,28.8 L36.4,63 Z" />
      <rect className="lh-band" x={31.2} y={44} width={4.6} height={0.7} />
      <rect className="lh-band" x={31.55} y={36} width={3.9} height={0.6} />
      <rect className="lh-gallery" x={31.1} y={27.7} width={4.8} height={1.2} />
      <rect className="lh-lantern" x={32.2} y={24.8} width={2.6} height={2.9} />
      <path className="lh-gallery" d="M31.9,24.9 Q33.5,21.8 35.1,24.9 Z" />
      <circle className="lh-light" cx={33.5} cy={26.2} r={0.75} />
    </g>
  )
}

function ClockTower() {
  const steps = []
  for (let y = 40; y < 58; y += 1.6) {
    const t = (y - 37) / 23
    const half = 2.1 + t * 0.9
    steps.push(<line key={y} x1={64.5 - half} x2={64.5 + half} y1={y} y2={y} />)
  }
  return (
    <g className="clocktower" filter="url(#paper)">
      <rect className="ct-body" x={60.6} y={59.2} width={7.8} height={3.8} />
      <path className="ct-body" d="M61.5,59.4 L62.4,37 L66.6,37 L67.5,59.4 Z" />
      <g className="ct-steps">{steps}</g>
      <rect className="ct-body" x={61.9} y={32.8} width={5.2} height={4.4} />
      <circle className="ct-face" cx={64.5} cy={35} r={1.55} />
      <path className="ct-hands" d="M64.5,35 L64.5,33.9 M64.5,35 L65.3,35.4" />
      <path className="ct-roof" d="M60.4,33 L62.6,30.6 L64.5,28.6 L66.4,30.6 L68.6,33 Z" />
      <line className="ct-finial" x1={64.5} y1={28.7} x2={64.5} y2={26.4} />
    </g>
  )
}

function Boat() {
  return (
    <g className="boat">
      <path className="boat-hull" d="M44,69.2 Q50,72.4 57,69.2 L55.6,71.4 Q50,72.8 45.2,71.4 Z" />
      <line className="boat-mast" x1={50.4} y1={69.6} x2={50.4} y2={63.2} />
      <path className="boat-sail" d="M50.8,63.4 L54.6,68.6 L50.8,68.8 Z" />
    </g>
  )
}


// A small fish silhouette pointing right, centred on (0,0).
const FISH = 'M-3,0 Q-1,-1.6 1.6,-0.9 Q3,-0.4 3.4,0 Q3,0.4 1.6,0.9 Q-1,1.6 -3,0 L-4.4,-1.1 L-4,0 L-4.4,1.1 Z'
function Fish({ cls, y, s = 1, flip = false }: { cls: string; y: number; s?: number; flip?: boolean }) {
  return (
    <g className={`fish ${cls}`}>
      <g transform={`translate(0,${y}) scale(${flip ? -s : s},${s})`}>
        <path className="fish-body" d={FISH} />
        <circle className="fish-eye" cx={2.1} cy={-0.25} r={0.28} />
      </g>
    </g>
  )
}


// Puffy paper-cut tree: a trunk under a cluster of overlapping circles.
function Tree({ x, base, h, r }: { x: number; base: number; h: number; r: number }) {
  const cy = base - h
  return (
    <g>
      <path className="tree-trunk" d={`M${x - r * 0.12},${base} L${x - r * 0.06},${cy} L${x + r * 0.06},${cy} L${x + r * 0.12},${base} Z`} />
      <circle cx={x} cy={cy - r * 0.35} r={r * 0.62} />
      <circle cx={x - r * 0.55} cy={cy + r * 0.05} r={r * 0.5} />
      <circle cx={x + r * 0.55} cy={cy + r * 0.02} r={r * 0.52} />
      <circle cx={x - r * 0.2} cy={cy + r * 0.25} r={r * 0.45} />
      <circle cx={x + r * 0.25} cy={cy + r * 0.28} r={r * 0.42} />
    </g>
  )
}

const BACK_TREES = [
  [12, 60, 5, 5], [19, 60, 6.5, 6], [27, 60, 4.5, 4.2], [41, 60, 5.5, 5], [48, 60, 4, 3.8],
  [57, 60, 6, 5.5], [73, 60, 5, 4.6], [81, 60, 7, 6.2], [89, 60, 5, 4.8],
]
const MID_TREES = [[15, 61, 3.4, 3.6], [24, 61, 2.6, 2.8], [45, 61, 3, 3], [55, 61, 2.4, 2.6], [77, 61, 3.2, 3.4], [86, 61, 2.6, 2.8]]

// A sprig of long lanceolate leaves, for framing the window and for ground plants.
const LONG_LEAF = 'M0,0 C3,-1.9 9,-2 14,0 C9,2 3,1.9 0,0 Z'
function LeafCluster({ x, y, rot, s = 1, cls }: { x: number; y: number; rot: number; s?: number; cls: string }) {
  const leaves = []
  for (let i = 0; i < 7; i++) {
    const t = i / 6
    const px = t * 16
    const py = -Math.sin(t * 1.4) * 2.5
    const side = i % 2 === 0 ? -1 : 1
    const ang = side * (38 - t * 14)
    const sc = 0.55 + (1 - Math.abs(t - 0.45)) * 0.45
    leaves.push(<path key={i} d={LONG_LEAF} transform={`translate(${px},${py}) rotate(${ang}) scale(${sc})`} />)
  }
  return (
    <g className={`cluster ${cls}`} transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <g className="cluster-sway">
        <path className="cluster-stem" d="M0,0 Q8,-3 17,-2.4" />
        {leaves}
        <path d={LONG_LEAF} transform="translate(16.5,-2.4) rotate(-6) scale(0.8)" />
      </g>
    </g>
  )
}

export function Scene() {
  return (
    <svg className="scene" viewBox="0 0 100 100" role="img" aria-label="Paper-cut Batticaloa: the Kallady bridge, the lighthouse, the clock tower and palmyra palms by the lagoon">
      <defs>
        <clipPath id="window"><path d={WINDOW} /></clipPath>
        <filter id="paper" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0.3" dy="0.7" stdDeviation="0.6" floodColor="#072519" floodOpacity="0.35" />
        </filter>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cdead4" />
          <stop offset="1" stopColor="#a2d7af" />
        </linearGradient>
      </defs>
      <g clipPath="url(#window)">
        <rect width="100" height="100" fill="url(#sky)" />
        <g transform="translate(50 54) scale(0.8) translate(-50 -50)">
        <circle className="sun" cx={52} cy={50} r={10} />
        <g className="birds">
          <path d="M40,33 q1.2,-1 2.4,0 q1.2,-1 2.4,0" />
          <path d="M45,30 q0.9,-0.8 1.8,0 q0.9,-0.8 1.8,0" />
          <path d="M49,34.5 q0.8,-0.7 1.6,0 q0.8,-0.7 1.6,0" />
        </g>
        <g className="trees-back" filter="url(#paper)">
          {BACK_TREES.map(([x, b, h, r]) => <Tree key={x} x={x} base={b} h={h} r={r} />)}
        </g>
        <g className="trees-mid" filter="url(#paper)">
          {MID_TREES.map(([x, b, h, r]) => <Tree key={x} x={x} base={b} h={h} r={r} />)}
        </g>
        <Lighthouse />
        <ClockTower />
        <Bridge />
        <g className="water w-back" filter="url(#paper)"><path d={waterPath(62.5, 0.9, 12)} /></g>
        <Boat />
        <g className="water w-mid" filter="url(#paper)"><path d={waterPath(70.5, 1.2, 15)} /></g>
        <g className="water w-front" filter="url(#paper)"><path d={waterPath(78, 1.5, 18)} /></g>
        <g className="weeds">
          <path className="weed" d="M30,85 C28,80 31,77 29,72 C31,75 32,80 31.5,85 Z" />
          <path className="weed" d="M33,85 C34,81 31.5,78 33.5,74 C34.5,78 35,81 34.5,85 Z" />
          <path className="weed" d="M66,85 C64,81 67,78 65,73 C67,76 68,81 67.5,85 Z" />
          <path className="weed" d="M69,85 C70,82 68,79 70,75 C71,79 71.5,82 70.8,85 Z" />
        </g>
        <g className="bubbles">
          <circle className="bubble" cx={38} cy={82} r={0.7} />
          <circle className="bubble" cx={46} cy={84} r={0.5} />
          <circle className="bubble" cx={61} cy={83} r={0.8} />
          <circle className="bubble" cx={54} cy={85} r={0.45} />
        </g>
        <Fish cls="f-1" y={81} />
        <Fish cls="f-2" y={83.5} s={0.8} flip />
        <Fish cls="f-3" y={86} s={1.1} />
        <g className="leaper"><Fish cls="f-leap" y={0} s={0.9} /></g>
        <g filter="url(#paper)">
          <Palm x={21} base={86} top={41} lean={2.5} />
          <Palm x={82} base={88} top={45} lean={-2.2} scale={0.9} />
          <Palm x={74} base={90} top={53} lean={-1} scale={0.7} />
        </g>
        <g filter="url(#paper)">
          <LeafCluster x={14} y={92} rot={-70} s={0.75} cls="c-ground" />
          <LeafCluster x={17} y={93} rot={-110} s={0.6} cls="c-ground c-alt" />
          <LeafCluster x={88} y={92} rot={-112} s={0.75} cls="c-ground" />
          <LeafCluster x={85} y={93} rot={-72} s={0.55} cls="c-ground c-alt" />
        </g>
        </g>
      </g>
    </svg>
  )
}

export function Portal() {
  return (
    <div className="portal">
      <Scene />
      <svg className="rings" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <clipPath id="disc"><path d={DISC} /></clipPath>
          <filter id="sheet" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.7" dy="1.4" stdDeviation="1.7" floodColor="#03170c" floodOpacity="0.55" />
          </filter>
          <filter id="leaf" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0.4" dy="0.9" stdDeviation="0.7" floodColor="#03170c" floodOpacity="0.45" />
          </filter>
        </defs>
        <g clipPath="url(#disc)">
          {LEVELS.map((lv, i) => (
            <g key={lv.hole}>
              <path d={`${i === LEVELS.length - 1 ? DISC_TOP : DISC_INNER} ${blob(lv.hole, lv.seed)}`} fillRule="evenodd" fill={lv.color} filter="url(#sheet)" />
              {TUCKED.filter((t) => t.under === i).map((t) => {
                const a = (t.angle * Math.PI) / 180
                // stem base sits just under the next sheet's cut edge
                const r = LEVELS[i + 1].hole + 2.2
                const x = 50 + Math.cos(a) * r
                const y = 50 + Math.sin(a) * r
                return (
                  <g key={t.angle} filter="url(#leaf)" style={{ color: t.tone }}>
                    <LeafCluster x={x} y={y} rot={t.angle + 180 + t.curl} s={t.s} cls="c-tucked" />
                  </g>
                )
              })}
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}
