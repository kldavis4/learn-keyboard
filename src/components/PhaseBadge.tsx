import { PHASE_COLORS } from '@/data/exercises'
import type { Day } from '@/data/types'

export default function PhaseBadge({ phase }: { phase: Day['phase'] }) {
  const c = PHASE_COLORS[phase]
  return (
    <span
      className="inline-block rounded-md px-2.5 py-1 text-xs font-semibold uppercase tracking-wide"
      style={{ backgroundColor: c.bg, color: c.text, border: `1px solid ${c.border}` }}
    >
      {phase}
    </span>
  )
}
