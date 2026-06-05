import Link from 'next/link'

type State = 'completed' | 'current' | 'future'

export default function DayChip({ id, state }: { id: number; state: State }) {
  const base =
    'flex h-11 w-11 items-center justify-center rounded-md text-sm font-semibold transition-colors'

  const styles: Record<State, string> = {
    completed: 'bg-teal text-white hover:opacity-90',
    current: 'border-2 border-teal text-teal bg-white hover:bg-[#E1F5EE]',
    future: 'bg-sand text-muted hover:bg-[#E7E5DD]',
  }

  return (
    <Link
      href={`/day/${id}`}
      aria-label={`Day ${id}${state === 'completed' ? ', completed' : state === 'current' ? ', current' : ''}`}
      className={`${base} ${styles[state]}`}
    >
      {state === 'completed' ? (
        <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
          <path
            d="M5 10.5l3.2 3.2L15 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        id
      )}
    </Link>
  )
}
