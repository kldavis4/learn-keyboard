'use client'

import Link from 'next/link'
import { WEEKS } from '@/data/exercises'
import { useProgress } from '@/hooks/useProgress'
import PhaseBadge from '@/components/PhaseBadge'
import DayChip from '@/components/DayChip'

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex-1 rounded-lg bg-sand px-4 py-3 text-center">
      <div className="text-2xl font-bold text-ink">{value}</div>
      <div className="mt-0.5 text-xs font-medium uppercase tracking-wide text-muted">{label}</div>
    </div>
  )
}

export default function Dashboard() {
  const { hydrated, completed, current, streak, total } = useProgress()

  const allDone = completed.length >= total
  const done = completed.length
  const pct = Math.round((done / total) * 100)

  return (
    <main className="mx-auto max-w-2xl px-5 pb-16 pt-8">
      <header className="mb-7">
        <h1 className="text-3xl font-bold text-ink">Keyboard Practice</h1>
        <p className="mt-1 text-sm text-muted">8 weeks · 10 min/day · Yamaha EZ-220</p>
      </header>

      {/* Stats */}
      <div className="mb-5 flex gap-3">
        <StatCard label="Today" value={!hydrated ? '—' : allDone ? 'Done!' : `Day ${current}`} />
        <StatCard label="Streak" value={!hydrated ? '—' : `${streak}`} />
        <StatCard label="Progress" value={!hydrated ? '—' : `${done}/${total}`} />
      </div>

      {/* Progress bar */}
      <div className="mb-3 h-2.5 w-full overflow-hidden rounded-full bg-sand">
        <div
          className="h-full rounded-full bg-teal transition-[width] duration-500"
          style={{ width: hydrated ? `${pct}%` : '0%' }}
        />
      </div>

      {/* Start today's session */}
      {hydrated && !allDone && (
        <Link
          href={`/day/${current}`}
          className="mb-9 mt-4 block w-full rounded-lg bg-teal px-5 py-3.5 text-center text-base font-semibold text-white transition-opacity hover:opacity-90"
        >
          Start today&apos;s session — Day {current}
        </Link>
      )}
      {hydrated && allDone && (
        <p className="mb-9 mt-4 rounded-lg bg-[#E1F5EE] px-5 py-3.5 text-center text-base font-semibold text-teal">
          All 40 days complete. Keep the daily habit going!
        </p>
      )}

      {/* Week sections */}
      <div className="space-y-8">
        {WEEKS.map((week) => (
          <section key={week.number}>
            <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
              <PhaseBadge phase={week.phase} />
              <span className="text-sm font-semibold text-ink">{week.label}</span>
              <span className="w-full text-sm text-body sm:w-auto">{week.title}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {week.days.map((id) => {
                const state = !hydrated
                  ? 'future'
                  : completed.includes(id)
                    ? 'completed'
                    : id === current
                      ? 'current'
                      : 'future'
                return <DayChip key={id} id={id} state={state} />
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
