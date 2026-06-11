// Structured chord data that drives the keyboard diagrams. Lessons reference
// these shapes by key (see `chords?: string[]` on an Instruction) rather than
// parsing the free-form `keys` strings, which vary too much to parse reliably.
//
// Pitch is scientific notation: middle C = C4. The Yamaha EZ-220's lowest key
// is C2, so left-hand shapes are anchored in octave 2.

export interface Note {
  /** 0–11, where C = 0. */
  pitchClass: number
  octave: number
  /** 1 (thumb) … 5 (pinky). Omitted when the lesson doesn't specify one. */
  finger?: number
}

export interface ChordShape {
  /** Short caption shown under the diagram, e.g. "C" or "C (1st)". */
  label: string
  notes: Note[]
}

const PITCH: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }

const WHITE_PITCH_CLASSES = [0, 2, 4, 5, 7, 9, 11]
/** White-key position within an octave (C=0 … B=6). */
const WHITE_ORDINAL: Record<number, number> = { 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 }

export function isWhite(pitchClass: number): boolean {
  return WHITE_PITCH_CLASSES.includes(pitchClass)
}

/**
 * Global white-key index for positioning (only meaningful for white pitch
 * classes). A black key shares the index of the white key directly below it.
 */
export function whiteIndex(pitchClass: number, octave: number): number {
  const pc = isWhite(pitchClass) ? pitchClass : pitchClass - 1 // left white neighbour
  return octave * 7 + WHITE_ORDINAL[pc]
}

/** Parse a token like "C4:1", "F#3", or "Bb4:2" into a Note. */
function parseNote(token: string): Note {
  const [pitch, finger] = token.split(':')
  const m = /^([A-G])([#b]?)(-?\d+)$/.exec(pitch)
  if (!m) throw new Error(`Invalid note token: "${token}"`)
  const [, letter, accidental, octave] = m
  let pitchClass = PITCH[letter]
  if (accidental === '#') pitchClass += 1
  if (accidental === 'b') pitchClass -= 1
  pitchClass = (pitchClass + 12) % 12
  const note: Note = { pitchClass, octave: parseInt(octave, 10) }
  if (finger) note.finger = parseInt(finger, 10)
  return note
}

/** Build a shape from a compact spec, e.g. shape('C', 'C4:1 E4:3 G4:5'). */
function shape(label: string, spec: string): ChordShape {
  return { label, notes: spec.trim().split(/\s+/).map(parseNote) }
}

export const CHORD_SHAPES: Record<string, ChordShape> = {
  // ─── Right-hand root triads (Week 1) ──────────────────────────────────────
  C: shape('C', 'C4:1 E4:3 G4:5'),
  Am: shape('Am', 'A3:1 C4:3 E4:5'),
  F: shape('F', 'F3:1 A3:3 C4:5'),
  G: shape('G', 'G3:1 B3:2 D4:5'), // 1–2–5 fingering per Day 4

  // ─── Inversions (Week 4) ──────────────────────────────────────────────────
  C1: shape('C (1st)', 'E4:1 G4:2 C5:5'),
  C2: shape('C (2nd)', 'G4:1 C5:2 E5:5'),
  Am1: shape('Am (1st)', 'C4:1 E4:2 A4:5'),
  Am2: shape('Am (2nd)', 'E4:1 A4:3 C5:5'),
  F1: shape('F (1st)', 'A3:1 C4:2 F4:5'),
  F2: shape('F (2nd)', 'C4:1 F4:3 A4:5'),
  G1: shape('G (1st)', 'B3:1 D4:2 G4:5'),
  G2: shape('G (2nd)', 'D4:1 G4:3 B4:5'),
  // F root voiced an octave up (F4–A4–C5) so the Day 20 voice-led path keeps
  // the right hand stationary next to C1/Am2 rather than dropping an octave.
  Fvl: shape('F', 'F4:1 A4:3 C5:5'),

  // ─── Left-hand single roots (Week 3) — pinky in the low register ──────────
  'LH-C': shape('C root', 'C2:5'),
  'LH-A': shape('A root', 'A2:5'),
  'LH-F': shape('F root', 'F2:5'),
  'LH-G': shape('G root', 'G2:5'),

  // ─── Left-hand root + 5th (Week 5) — pinky on root, thumb on 5th ───────────
  'C5th': shape('C + 5th', 'C2:5 G2:1'),
  'A5th': shape('A + 5th', 'A2:5 E3:1'),
  'F5th': shape('F + 5th', 'F2:5 C3:1'),
  'G5th': shape('G + 5th', 'G2:5 D3:1'),

  // ─── Left-hand arpeggio note-sets (Week 5) — root → 5th → octave ──────────
  'C-arp': shape('C arpeggio', 'C2 G2 C3'),
  'A-arp': shape('A arpeggio', 'A2 E3 A3'),
  'F-arp': shape('F arpeggio', 'F2 C3 F3'),
  'G-arp': shape('G arpeggio', 'G2 D3 G3'),

  // ─── Song chords that may appear in Week 7 ────────────────────────────────
  Dm: shape('Dm', 'D4:1 F4:3 A4:5'),

  // ─── Week 8 new-key chords (root position) ────────────────────────────────
  Em: shape('Em', 'E4:1 G4:3 B4:5'),
  D: shape('D', 'D4:1 F#4:3 A4:5'),
  Bm: shape('Bm', 'B3:1 D4:3 F#4:5'),
  A: shape('A', 'A3:1 C#4:3 E4:5'),
}

export function getChordShape(key: string): ChordShape | undefined {
  return CHORD_SHAPES[key]
}
