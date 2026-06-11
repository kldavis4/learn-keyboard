import type { Instruction as InstructionData } from '@/data/types'
import { getChordShape } from '@/data/chords'
import Keyboard from './Keyboard'

export default function Instruction({ instruction }: { instruction: InstructionData }) {
  const { type, content, chords } = instruction

  if (type === 'chord') {
    const shapes = (chords ?? [])
      .map((key) => getChordShape(key))
      .filter((s): s is NonNullable<typeof s> => s != null)
    if (shapes.length === 0) return null
    return (
      <figure className="rounded-md bg-sand px-4 py-3">
        {content && <figcaption className="mb-2 text-sm font-medium text-body">{content}</figcaption>}
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          {shapes.map((shape, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <Keyboard notes={shape.notes} label={shape.label} />
              <span className="text-xs font-semibold text-ink">{shape.label}</span>
            </div>
          ))}
        </div>
      </figure>
    )
  }

  if (type === 'key') {
    return (
      <p
        className="rounded-md px-4 py-3 text-[0.95rem] italic leading-[1.7]"
        style={{
          backgroundColor: '#FAEEDA',
          color: '#633806',
          borderLeft: '3px solid #FAC775',
        }}
      >
        {content}
      </p>
    )
  }

  if (type === 'keys') {
    return (
      <p
        className="rounded-md px-4 py-3 font-mono text-[0.9rem] leading-[1.7]"
        style={{
          backgroundColor: '#EEEDFE',
          color: '#3C3489',
          borderLeft: '3px solid #AFA9EC',
        }}
      >
        {content}
      </p>
    )
  }

  return (
    <li className="ml-5 list-disc text-[1rem] leading-[1.7] text-body marker:text-muted">
      {content}
    </li>
  )
}
