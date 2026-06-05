import Instruction from './Instruction'
import type { Segment } from '@/data/types'

export default function SegmentBlock({ segment }: { segment: Segment }) {
  // Group consecutive `text` instructions into a single <ul> so the bullets
  // render as a proper list, while `key`/`keys` callouts sit as block elements.
  const groups: { kind: 'list' | 'block'; items: Segment['instructions'] }[] = []
  for (const ins of segment.instructions) {
    const kind = ins.type === 'text' ? 'list' : 'block'
    const last = groups[groups.length - 1]
    if (last && last.kind === kind) last.items.push(ins)
    else groups.push({ kind, items: [ins] })
  }

  return (
    <section className="border-t border-sand py-5 first:border-t-0">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="text-base font-bold text-teal">{segment.label}</h3>
        <span className="shrink-0 text-sm text-muted">{segment.duration}</span>
      </div>

      <div className="space-y-3">
        {groups.map((group, gi) =>
          group.kind === 'list' ? (
            <ul key={gi} className="space-y-2">
              {group.items.map((ins, i) => (
                <Instruction key={i} instruction={ins} />
              ))}
            </ul>
          ) : (
            <div key={gi} className="space-y-3">
              {group.items.map((ins, i) => (
                <Instruction key={i} instruction={ins} />
              ))}
            </div>
          )
        )}
      </div>
    </section>
  )
}
