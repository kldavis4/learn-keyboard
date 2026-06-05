import type { Instruction as InstructionData } from '@/data/types'

export default function Instruction({ instruction }: { instruction: InstructionData }) {
  const { type, content } = instruction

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
