'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { Day } from '@/data/types'
import { DAYS, WEEKS } from '@/data/exercises'
import { useProgress } from '@/hooks/useProgress'
import PhaseBadge from '@/components/PhaseBadge'
import SegmentBlock from '@/components/SegmentBlock'

function totalMinutes(day: Day): number {
  return day.segments.reduce((sum, s) => sum + (parseInt(s.duration, 10) || 0), 0)
}

function weekLabel(day: Day): string {
  return WEEKS.find((w) => w.days.includes(day.id))?.label ?? `Week ${day.week}`
}

export default function DayClient({ day }: { day: Day }) {
  const router = useRouter()
  const { hydrated, isCompleted, markComplete, markIncomplete } = useProgress()
  const done = isCompleted(day.id)

  const hasPrev = day.id > 1
  const hasNext = day.id < DAYS.length

  function handleComplete() {
    markComplete(day.id)
    router.push('/')
  }

  return (
    <main className="mx-auto max-w-2xl px-5 pb-16 pt-6">
      <Link href="/" className="inline-flex items-center gap-1 text-sm font-medium text-teal hover:underline">
        <span aria-hidden="true">←</span> Dashboard
      </Link>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <PhaseBadge phase={day.phase} />
        <span className="text-sm font-medium text-muted">{weekLabel(day)}</span>
        {hydrated && done && (
          <span className="ml-auto inline-flex items-center gap-1 rounded-md bg-[#E1F5EE] px-2.5 py-1 text-xs font-semibold text-teal">
            ✓ Completed
          </span>
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-4">
        <h1 className="text-2xl font-bold leading-tight text-ink">
          <span className="text-muted">Day {day.id}</span> · {day.title}
        </h1>
      </div>

      <span className="mt-3 inline-block rounded-md bg-sand px-3 py-1 text-sm font-medium text-body">
        {totalMinutes(day)} min
      </span>

      <div className="mt-4">
        {day.segments.map((segment, i) => (
          <SegmentBlock key={i} segment={segment} />
        ))}
      </div>

      {/* Mark complete / incomplete */}
      <div className="mt-8">
        {!hydrated ? (
          <div className="h-[52px] w-full rounded-lg bg-sand" aria-hidden="true" />
        ) : done ? (
          <button
            onClick={() => markIncomplete(day.id)}
            className="w-full rounded-lg border-2 border-teal px-5 py-3 text-center text-base font-semibold text-teal transition-colors hover:bg-[#E1F5EE]"
          >
            Mark incomplete
          </button>
        ) : (
          <button
            onClick={handleComplete}
            className="w-full rounded-lg bg-teal px-5 py-3.5 text-center text-base font-semibold text-white transition-opacity hover:opacity-90"
          >
            Mark complete
          </button>
        )}
      </div>

      {/* Prev / Next nav */}
      <nav className="mt-6 flex items-center justify-between text-sm">
        {hasPrev ? (
          <Link href={`/day/${day.id - 1}`} className="font-medium text-teal hover:underline">
            ← Day {day.id - 1}
          </Link>
        ) : (
          <span className="text-muted">← Previous</span>
        )}
        {hasNext ? (
          <Link href={`/day/${day.id + 1}`} className="font-medium text-teal hover:underline">
            Day {day.id + 1} →
          </Link>
        ) : (
          <span className="text-muted">Next →</span>
        )}
      </nav>
    </main>
  )
}
