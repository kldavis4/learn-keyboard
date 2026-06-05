import { notFound } from 'next/navigation'
import { DAYS } from '@/data/exercises'
import DayClient from './DayClient'

export function generateStaticParams() {
  return DAYS.map((d) => ({ id: String(d.id) }))
}

export default async function DayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const day = DAYS.find((d) => d.id === Number(id))
  if (!day) notFound()
  return <DayClient day={day} />
}
