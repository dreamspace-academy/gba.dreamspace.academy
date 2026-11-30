// Paper-cut Batticaloa lagoon, drawn as stacked sheets for the hero background.
// One green hue stepped in lightness: the far sheet is lightest, the front sheet
// darkest, and every sheet casts a soft shadow up onto the sheet behind it.
// Everything is generated here; no image files.

type Pt = [number, number]

// Smooth path through points (Catmull-Rom to cubic Bezier).
function smooth(points: Pt[]): string {
  const n = points.length
  const at = (i: number) => points[Math.max(0, Math.min(n - 1, i))]
  let d = `M${points[0][0].toFixed(1)},${points[0][1].toFixed(1)}`
  for (let i = 0; i < n - 1; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2)
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  return d
}

// A wide panorama: phones crop the sides, wide monitors see more of the lagoon.
const W = 2800
// The original 1600-wide composition sits in the middle.
const X = 600
const H = 600
// The sky above this line is left to the page background.
const TOP = 160

// Ramp, back to front (hue 135, saturation 40%).
const TONE = {
  far: '#3a884e',
  front: '#183921',
  base: '#15301c',
  leafLight: '#a2d7af',
  leafMid: '#69bf7e',
}

// A rolling sheet edge across the full width, then down to the bottom.
function sheet(top: number, amp: number, phase: number, wl: number, from = -200, to = W + 200): string {
  const pts: Pt[] = []
  for (let x = from; x <= to; x += wl / 2) {
    pts.push([x, top + amp * Math.sin(phase + (x / wl) * Math.PI) + amp * 0.3 * Math.sin(phase * 1.7 + (x / wl) * 2.3)])
  }
  return `${smooth(pts)} L${to},${H + 10} L${from},${H + 10} Z`
}

// Water edge with a regular wave so it can drift seamlessly by one wavelength.
function water(top: number, amp: number, wl: number): string {
  let d = `M${-2 * wl},${top}`
  for (let x = -2 * wl; x < W + 2 * wl; x += wl) d += ` q${wl / 4},${-amp} ${wl / 2},0 t${wl / 2},0`
  return `${d} V${H + 10} H${-2 * wl} Z`
}

function Tree({ x, base, h, r }: { x: number; base: number; h: number; r: number }) {
  const cy = base - h
  return (
    <g>
      <path d={`M${x - r * 0.1},${base} L${x - r * 0.05},${cy} L${x + r * 0.05},${cy} L${x + r * 0.1},${base} Z`} />
      <circle cx={x} cy={cy - r * 0.35} r={r * 0.62} />
      <circle cx={x - r * 0.55} cy={cy + r * 0.05} r={r * 0.5} />
      <circle cx={x + r * 0.55} cy={cy + r * 0.02} r={r * 0.52} />
      <circle cx={x - r * 0.2} cy={cy + r * 0.25} r={r * 0.45} />
      <circle cx={x + r * 0.25} cy={cy + r * 0.28} r={r * 0.42} />
    </g>
  )
}

const FAR_TREES: [number, number, number][] = [
  [30, 60, 52], [95, 46, 40], [160, 70, 58], [235, 40, 36], [470, 44, 38], [530, 58, 48],
  [600, 36, 32], [1060, 40, 36], [1120, 62, 50], [1185, 34, 30], [1340, 52, 44], [1410, 70, 58],
  [1480, 44, 40], [1560, 62, 52],
]

// Palmyra palm whose crown sways from its top.
function Palm({ x, base, top, lean, s }: { x: number; base: number; top: number; lean: number; s: number }) {
  const cx = x + lean
  const fronds = []
  for (let i = 0; i < 13; i++) {
    const a = (-176 + i * 14.5) * (Math.PI / 180)
    const len = (8 + (i % 2) * 1.8) * s
    const ex = cx + Math.cos(a) * len
    const ey = top + Math.sin(a) * len * 0.78
    const nx = -Math.sin(a) * 1.2 * s
    const ny = Math.cos(a) * 1.2 * s
    fronds.push(
      <path key={i} d={`M${cx},${top} Q${(cx + ex) / 2 + nx},${(top + ey) / 2 + ny} ${ex},${ey} Q${(cx + ex) / 2 - nx},${(top + ey) / 2 - ny} ${cx},${top}Z`} />,
    )
  }
  return (
    <g className="palm">
      <path d={`M${x - 0.85 * s},${base} Q${x + lean * 0.25},${(base + top) / 2} ${cx - 0.4 * s},${top} L${cx + 0.4 * s},${top} Q${x + lean * 0.25 + 1.2 * s},${(base + top) / 2} ${x + 0.85 * s},${base}Z`} />
      <g className="crown" style={{ transformOrigin: `${cx}px ${top}px` }}>
        {fronds}
        <circle cx={cx} cy={top} r={1.2 * s} />
      </g>
    </g>
  )
}

// Kallady bridge: steel truss spans on piers.
function Bridge({ x0, x1, deck, rise, spans }: { x0: number; x1: number; deck: number; rise: number; spans: number }) {
  const w = (x1 - x0) / spans
  const top = deck - rise
  let chord = ''
  let lattice = ''
  for (let i = 0; i < spans; i++) {
    const a = x0 + i * w, b = a + w
    chord += `M${a + 4},${deck} L${a + 16},${top} L${b - 16},${top} L${b - 4},${deck} `
    const n = 7
    const step = (b - a - 32) / n
    for (let k = 0; k < n; k++) {
      const xa = a + 16 + step * k
      lattice += `M${xa},${top} L${xa + step / 2},${deck} L${xa + step},${top} `
    }
  }
  const piers = []
  for (let i = 0; i <= spans; i++) piers.push(<rect key={i} x={x0 + i * w - 7} y={deck} width={14} height={30} />)
  return (
    <g className="bridge">
      {piers}
      <rect x={x0} y={deck - 4} width={x1 - x0} height={8} />
      <path d={chord} fill="none" strokeWidth={5} strokeLinejoin="round" />
      <path d={lattice} fill="none" strokeWidth={2.2} />
    </g>
  )
}

function Lighthouse({ x, base }: { x: number; base: number }) {
  return (
    <g className="lighthouse">
      <path d={`M${x - 15},${base} L${x - 9},${base - 210} L${x + 9},${base - 210} L${x + 15},${base} Z`} />
      <rect className="detail" x={x - 13} y={base - 120} width={26} height={5} />
      <rect className="detail" x={x - 11} y={base - 170} width={22} height={4} />
      <rect x={x - 17} y={base - 218} width={34} height={8} />
      <rect x={x - 10} y={base - 240} width={20} height={22} />
      <path d={`M${x - 11},${base - 240} Q${x},${base - 262} ${x + 11},${base - 240} Z`} />
      <circle className="beacon" cx={x} cy={base - 229} r={6} />
    </g>
  )
}

function ClockTower({ x, base }: { x: number; base: number }) {
  const steps = []
  for (let y = base - 150; y < base - 22; y += 10) steps.push(<line key={y} x1={x - 17} x2={x + 17} y1={y} y2={y} />)
  return (
    <g className="clocktower">
      <rect x={x - 28} y={base - 16} width={56} height={16} />
      <path d={`M${x - 21},${base - 16} L${x - 14},${base - 160} L${x + 14},${base - 160} L${x + 21},${base - 16} Z`} />
      <g className="steps">{steps}</g>
      <rect x={x - 18} y={base - 192} width={36} height={32} />
      <circle className="clock-face" cx={x} cy={base - 176} r={11} />
      <path className="clock-hands" d={`M${x},${base - 176} L${x},${base - 184} M${x},${base - 176} L${x + 6},${base - 173}`} />
      <path className="roof" d={`M${x - 32},${base - 190} L${x - 16},${base - 206} L${x},${base - 222} L${x + 16},${base - 206} L${x + 32},${base - 190} Z`} />
      <line className="finial" x1={x} y1={base - 222} x2={x} y2={base - 240} />
    </g>
  )
}

function Boat({ x, y }: { x: number; y: number }) {
  return (
    <g className="boat" style={{ transformOrigin: `${x}px ${y}px` }}>
      <path d={`M${x - 70},${y - 10} Q${x},${y + 16} ${x + 74},${y - 10} L${x + 62},${y + 8} Q${x},${y + 20} ${x - 60},${y + 8} Z`} />
      <line x1={x + 2} y1={y - 4} x2={x + 2} y2={y - 78} strokeWidth={4} />
      <path className="sail" d={`M${x + 6},${y - 76} L${x + 48},${y - 14} L${x + 6},${y - 12} Z`} />
    </g>
  )
}

// A paper-cut fish (a Batticaloa lagoon mullet), about 64 units long, facing
// right: two-tone body, forked tail that beats, dorsal and pectoral fins, gill
// line and eye, each piece its own shape so the shadows read as layers.
function FishShape() {
  return (
    <g>
      <path className="tail fin" d="M-26,0 L-40,-13 Q-35,0 -40,13 Z" />
      <path className="fin" d="M-6,-11 Q2,-22 12,-12 Z" />
      <path className="fin" d="M-4,10 Q2,17 8,10 Z" />
      <path className="body" d="M-28,0 Q-12,-14 10,-12 Q24,-10 30,0 Q24,10 10,12 Q-12,14 -28,0 Z" />
      <path className="belly" d="M-24,2 Q-8,11 10,11 Q22,9 28,2 Q10,6 -24,2 Z" />
      <path className="fin" d="M2,2 Q-6,6 -10,10 Q-2,8 6,4 Z" />
      <path className="gill" d="M14,-7 Q10,0 14,7" />
      <circle className="eye" cx={21} cy={-2} r={3.4} />
      <circle className="pupil" cx={22} cy={-2} r={1.7} />
    </g>
  )
}

function Fish({ cls, y, s, flip = false }: { cls: string; y: number; s: number; flip?: boolean }) {
  return (
    <g className={`fish ${cls}`} filter="url(#fish-shadow)">
      <g transform={`translate(0,${y}) scale(${flip ? -s : s},${s})`}>
        <FishShape />
      </g>
    </g>
  )
}

// Long-leaf cluster; placed between sheets so the stem tucks under the next one.
const LEAF = 'M0,0 C3,-1.9 9,-2 14,0 C9,2 3,1.9 0,0 Z'
function Leaves({ x, y, rot, s, tone }: { x: number; y: number; rot: number; s: number; tone: string }) {
  const items = []
  for (let i = 0; i < 7; i++) {
    const t = i / 6
    const side = i % 2 === 0 ? -1 : 1
    const sc = 0.55 + (1 - Math.abs(t - 0.45)) * 0.45
    items.push(<path key={i} d={LEAF} transform={`translate(${t * 16},${-Math.sin(t * 1.4) * 2.5}) rotate(${side * (38 - t * 14)}) scale(${sc})`} />)
  }
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} style={{ color: tone }}>
      <g className="leaves">
        <path className="leaf-stem" d="M0,0 Q8,-3 17,-2.4" />
        {items}
        <path d={LEAF} transform="translate(16.5,-2.4) rotate(-6) scale(0.8)" />
      </g>
    </g>
  )
}

const SIDE_TREES: [number, number, number][] = [
  [-560, 52, 46], [-480, 66, 56], [-400, 40, 36], [-330, 58, 50], [-250, 44, 40], [-170, 62, 54], [-90, 38, 34],
  [1690, 48, 42], [1770, 66, 56], [1850, 40, 36], [1930, 58, 50], [2010, 44, 40], [2090, 62, 52], [2170, 42, 38],
]

export function Landscape() {
  return (
    <svg className="landscape" viewBox={`0 ${TOP} ${W} ${H - TOP}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <filter id="cast" x="-5%" y="-30%" width="110%" height="160%">
          <feDropShadow dx="0" dy="-5" stdDeviation="9" floodColor="#04140a" floodOpacity="0.55" />
        </filter>
        <filter id="fish-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="2" dy="4" stdDeviation="3" floodColor="#04140a" floodOpacity="0.45" />
        </filter>
        <filter id="cast-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="3" dy="-2" stdDeviation="5" floodColor="#04140a" floodOpacity="0.45" />
        </filter>
      </defs>

      <circle className="sun" cx={X + 800} cy={348} r={78} filter="url(#cast-soft)" />
      {/* each bird flies at its own speed and height, flapping at its own rhythm */}
      <g className="bird b1"><path d="M0,236 q9,-8 18,0 q9,-8 18,0" /></g>
      <g className="bird b2"><path d="M0,218 q7,-6 14,0 q7,-6 14,0" /></g>
      <g className="bird b3"><path d="M0,252 q6,-5 12,0 q6,-5 12,0" /></g>
      <g className="bird b4"><path d="M0,228 q5,-4 10,0 q5,-4 10,0" /></g>

      {/* far sheet: tree line, then the bridge and the two landmarks */}
      <g fill={TONE.far} filter="url(#cast)">
        <path d={sheet(392, 10, 0.4, 420)} />
        <g transform={`translate(${X} 0)`}>
          {[...FAR_TREES, ...SIDE_TREES].map(([x, h, r]) => <Tree key={x} x={x} base={396} h={h} r={r} />)}
        </g>
      </g>
      <g className="landmarks" filter="url(#cast-soft)" transform={`translate(${X} 0)`}>
        <g transform="translate(480 400) scale(0.88) translate(-480 -400)"><Lighthouse x={480} base={400} /></g>
        <g transform="translate(1125 400) scale(0.64) translate(-1125 -400)"><ClockTower x={1125} base={400} /></g>
        <Bridge x0={540} x1={1060} deck={388} rise={26} spans={4} />
      </g>

      <g className="water w1" filter="url(#cast)"><path d={water(408, 7, 160)} /></g>
      <Boat x={X + 900} y={428} />
      <g className="water w2" filter="url(#cast)"><path d={water(446, 9, 200)} /></g>

      <g filter="url(#cast)" transform={`translate(${X} 0)`}>
        <Leaves x={60} y={520} rot={-62} s={6} tone={TONE.leafMid} />
        <Leaves x={1540} y={520} rot={-118} s={6} tone={TONE.leafMid} />
        <Leaves x={-420} y={522} rot={-70} s={6} tone={TONE.leafMid} />
        <Leaves x={2010} y={522} rot={-112} s={6} tone={TONE.leafMid} />
      </g>
      <g className="water w3" filter="url(#cast)"><path d={water(488, 10, 240)} /></g>
      <Fish cls="f-1" y={515} s={1.3} />
      <Fish cls="f-2" y={538} s={1.05} flip />
      <g className="leaper"><Fish cls="f-leap" y={0} s={1.1} /></g>

      <g fill={TONE.front} filter="url(#cast)" transform={`translate(${X} 0)`}>
        <Palm x={150} base={610} top={300} lean={22} s={10} />
        <Palm x={1470} base={610} top={312} lean={-20} s={9.5} />
        <Palm x={1370} base={610} top={378} lean={-8} s={7} />
        <Palm x={-300} base={610} top={318} lean={16} s={9} />
        <Palm x={-180} base={610} top={385} lean={6} s={6.5} />
        <Palm x={1980} base={610} top={305} lean={-18} s={9.5} />
        <Palm x={2120} base={610} top={372} lean={-6} s={7} />
      </g>
      <g filter="url(#cast)" transform={`translate(${X} 0)`}>
        <Leaves x={250} y={575} rot={-80} s={7} tone={TONE.leafLight} />
        <Leaves x={1290} y={575} rot={-102} s={6.5} tone={TONE.leafLight} />
        <Leaves x={-520} y={578} rot={-84} s={6.5} tone={TONE.leafLight} />
        <Leaves x={2150} y={578} rot={-98} s={6.5} tone={TONE.leafLight} />
      </g>
      <g fill={TONE.base} filter="url(#cast)">
        <path d={sheet(548, 14, 2.2, 520)} />
      </g>
    </svg>
  )
}
