'use client'

import { useCallback, useEffect, useState } from 'react'
import { DAYS } from '@/data/exercises'

const COMPLETED_KEY = 'kb_completed'
const LAST_DATE_KEY = 'kb_last_date'
const DATES_KEY = 'kb_dates' // unique calendar days practiced (ISO yyyy-mm-dd)

const TOTAL_DAYS = DAYS.length

function todayISO(): string {
  return new Date().toISOString().split('T')[0]
}

function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function getCompleted(): number[] {
  return readJSON<number[]>(COMPLETED_KEY, [])
}

function getDates(): string[] {
  return readJSON<string[]>(DATES_KEY, [])
}

/**
 * Count consecutive calendar days practiced, ending today or yesterday.
 * If the most recent practice day is older than yesterday, the streak is 0.
 */
function computeStreak(dates: string[]): number {
  if (dates.length === 0) return 0

  const dayMs = 24 * 60 * 60 * 1000
  const unique = Array.from(new Set(dates)).sort() // ascending ISO sorts chronologically
  const practiced = new Set(unique)

  const startOfToday = new Date(todayISO()).getTime()
  const latest = new Date(unique[unique.length - 1]).getTime()

  // Streak is only "active" if the last practice was today or yesterday.
  const diffFromToday = Math.round((startOfToday - latest) / dayMs)
  if (diffFromToday > 1) return 0

  let streak = 0
  let cursor = latest
  while (practiced.has(new Date(cursor).toISOString().split('T')[0])) {
    streak += 1
    cursor -= dayMs
  }
  return streak
}

export interface Progress {
  hydrated: boolean
  completed: number[]
  /** Next uncompleted day, clamped to [1, TOTAL_DAYS]. */
  current: number
  streak: number
  total: number
  isCompleted: (id: number) => boolean
  markComplete: (id: number) => void
  markIncomplete: (id: number) => void
}

function nextDay(completed: number[]): number {
  if (completed.length === 0) return 1
  return Math.min(TOTAL_DAYS, Math.max(...completed) + 1)
}

export function useProgress(): Progress {
  const [hydrated, setHydrated] = useState(false)
  const [completed, setCompleted] = useState<number[]>([])
  const [dates, setDates] = useState<string[]>([])

  useEffect(() => {
    setCompleted(getCompleted())
    setDates(getDates())
    setHydrated(true)
  }, [])

  const markComplete = useCallback((id: number) => {
    setCompleted((prev) => {
      if (prev.includes(id)) return prev
      const next = [...prev, id]
      const today = todayISO()
      window.localStorage.setItem(COMPLETED_KEY, JSON.stringify(next))
      window.localStorage.setItem(LAST_DATE_KEY, today)
      setDates((prevDates) => {
        const nextDates = prevDates.includes(today) ? prevDates : [...prevDates, today]
        window.localStorage.setItem(DATES_KEY, JSON.stringify(nextDates))
        return nextDates
      })
      return next
    })
  }, [])

  const markIncomplete = useCallback((id: number) => {
    setCompleted((prev) => {
      const next = prev.filter((d) => d !== id)
      window.localStorage.setItem(COMPLETED_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  const isCompleted = useCallback((id: number) => completed.includes(id), [completed])

  return {
    hydrated,
    completed,
    current: nextDay(completed),
    streak: computeStreak(dates),
    total: TOTAL_DAYS,
    isCompleted,
    markComplete,
    markIncomplete,
  }
}
