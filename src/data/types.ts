export type InstructionType = 'text' | 'key' | 'keys' | 'chord'

export interface Instruction {
  type: InstructionType
  content: string
  /** For `chord` instructions: keys into CHORD_SHAPES, rendered as a row of diagrams. */
  chords?: string[]
}

export interface Segment {
  label: string
  duration: string
  instructions: Instruction[]
}

export interface Day {
  id: number
  week: number
  phase: 'Foundation' | 'Technique' | 'Application' | 'Expand'
  title: string
  segments: Segment[]
}
