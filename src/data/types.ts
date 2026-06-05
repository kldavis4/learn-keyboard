export type InstructionType = 'text' | 'key' | 'keys'

export interface Instruction {
  type: InstructionType
  content: string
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
