'use client'

type Props = {
  overdueCount: number
  thisWeekCount: number
  totalOpen: number
}

export function SummaryBar({ overdueCount, thisWeekCount, totalOpen }: Props) {
  return (
    <div className="flex gap-2 px-4 py-2">
      <Pill
        label="Overdue"
        count={overdueCount}
        bg="bg-red-100"
        text="text-red-700"
        dot="bg-red-500"
      />
      <Pill
        label="This week"
        count={thisWeekCount}
        bg="bg-amber-100"
        text="text-amber-700"
        dot="bg-amber-500"
      />
      <Pill
        label="Open"
        count={totalOpen}
        bg="bg-stone-200"
        text="text-stone-600"
        dot="bg-stone-400"
      />
    </div>
  )
}

function Pill({
  label,
  count,
  bg,
  text,
  dot,
}: {
  label: string
  count: number
  bg: string
  text: string
  dot: string
}) {
  return (
    <span className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${bg} ${text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {count} {label}
    </span>
  )
}
