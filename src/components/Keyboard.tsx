import { isWhite, whiteIndex, type Note } from '@/data/chords'

// Pure presentational SVG — no hooks, no client state — so it renders fine in
// the static export. Auto-sizes to the span of the given notes.

const WHITE_W = 22
const WHITE_H = 96
const BLACK_W = 13
const BLACK_H = 60
const MARGIN = 1 // keeps key strokes from clipping at the SVG edge

const PC_BY_ORDINAL = [0, 2, 4, 5, 7, 9, 11] // C D E F G A B
/** White ordinals (C, D, F, G, A) that have a black key immediately to their right. */
const HAS_BLACK_AFTER = new Set([0, 1, 3, 4, 5])
const NOTE_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B']

const C_NORMAL_WHITE = '#ffffff'
const C_BORDER = '#CFCCC3'
const C_NORMAL_BLACK = '#2C2C2A'
const C_HIGHLIGHT = '#0F6E56' // teal
const C_FINGER = '#ffffff'
const C_LABEL = '#9A9892' // note-letter on un-highlighted white keys

export default function Keyboard({ notes, label }: { notes: Note[]; label?: string }) {
  // Highlight lookup + finger numbers, keyed by "pitchClass:octave".
  const fingers = new Map<string, number | undefined>()
  for (const n of notes) fingers.set(`${n.pitchClass}:${n.octave}`, n.finger)
  const isOn = (pc: number, octave: number) => fingers.has(`${pc}:${octave}`)

  // Range: pad one white key on each side so edge black keys stay fully visible.
  const whites = notes.map((n) => whiteIndex(n.pitchClass, n.octave))
  const startWhite = Math.min(...whites) - 1
  const endWhite = Math.max(...whites) + 1
  const whiteCount = endWhite - startWhite + 1

  const width = whiteCount * WHITE_W + MARGIN * 2
  const height = WHITE_H + MARGIN * 2

  const whiteKeys = []
  const blackKeys = []

  for (let w = startWhite; w <= endWhite; w++) {
    const octave = Math.floor(w / 7)
    const ordinal = ((w % 7) + 7) % 7
    const pc = PC_BY_ORDINAL[ordinal]
    const x = MARGIN + (w - startWhite) * WHITE_W
    const cx = x + WHITE_W / 2
    const on = isOn(pc, octave)
    const finger = fingers.get(`${pc}:${octave}`)

    whiteKeys.push(
      <g key={`w-${w}`}>
        <rect
          x={x}
          y={MARGIN}
          width={WHITE_W}
          height={WHITE_H}
          rx={2}
          fill={on ? C_HIGHLIGHT : C_NORMAL_WHITE}
          stroke={C_BORDER}
          strokeWidth={1}
        />
        {on && finger != null && (
          <text
            x={cx}
            y={MARGIN + WHITE_H - 20}
            textAnchor="middle"
            fontSize={10}
            fontWeight={700}
            fill={C_FINGER}
          >
            {finger}
          </text>
        )}
        {/* Note letter at the bottom of every white key for orientation. */}
        <text
          x={cx}
          y={MARGIN + WHITE_H - 6}
          textAnchor="middle"
          fontSize={8}
          fontWeight={600}
          fill={on ? C_NORMAL_WHITE : C_LABEL}
          fillOpacity={on ? 0.85 : 1}
        >
          {NOTE_NAMES[pc]}
        </text>
      </g>
    )

    // Black key sits over the gap between this white key and the next one.
    if (w < endWhite && HAS_BLACK_AFTER.has(ordinal)) {
      const blackPc = pc + 1
      const bx = x + WHITE_W - BLACK_W / 2
      const bon = isOn(blackPc, octave)
      blackKeys.push(
        <g key={`b-${w}`}>
          <rect
            x={bx}
            y={MARGIN}
            width={BLACK_W}
            height={BLACK_H}
            rx={1.5}
            fill={bon ? C_HIGHLIGHT : C_NORMAL_BLACK}
          />
          {bon && fingers.get(`${blackPc}:${octave}`) != null && (
            <text
              x={bx + BLACK_W / 2}
              y={MARGIN + BLACK_H - 6}
              textAnchor="middle"
              fontSize={9}
              fontWeight={700}
              fill={C_FINGER}
            >
              {fingers.get(`${blackPc}:${octave}`)}
            </text>
          )}
        </g>
      )
    }
  }

  const ariaNotes = notes
    .map((n) => `${NOTE_NAMES[n.pitchClass]}${n.octave}`)
    .join(', ')

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={`${label ? label + ': ' : ''}keys ${ariaNotes}`}
      className="block"
    >
      {whiteKeys}
      {blackKeys}
    </svg>
  )
}
