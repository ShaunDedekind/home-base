'use client'

import { useState, useRef } from 'react'
import { DOMAINS } from '@/lib/domains'
import type { TaskDomain, TaskPriority } from '@/lib/supabase/types'

type Props = {
  defaultDomain?: TaskDomain
  onAdd: (input: { title: string; domain: TaskDomain; due_date?: string; priority?: TaskPriority }) => Promise<void>
}

const PRIORITY_OPTS: { value: TaskPriority; label: string; color: string }[] = [
  { value: 'high', label: 'High', color: 'bg-red-400' },
  { value: 'med', label: 'Med', color: 'bg-amber-400' },
  { value: 'low', label: 'Low', color: 'bg-stone-400' },
]

export function QuickAdd({ defaultDomain, onAdd }: Props) {
  const [expanded, setExpanded] = useState(false)
  const [title, setTitle] = useState('')
  const [domain, setDomain] = useState<TaskDomain>(defaultDomain ?? 'house')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState<TaskPriority>('med')
  const [saving, setSaving] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setSaving(true)
    await onAdd({ title: title.trim(), domain, due_date: dueDate || undefined, priority })
    setTitle('')
    setDueDate('')
    setSaving(false)
    setExpanded(false)
  }

  return (
    <div className="mx-4 rounded-2xl border border-stone-200 bg-white/60 backdrop-blur-sm">
      {!expanded ? (
        <button
          onClick={() => { setExpanded(true); setTimeout(() => inputRef.current?.focus(), 50) }}
          className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-stone-400"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-stone-300 text-stone-300 text-lg leading-none">+</span>
          Add a task…
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 p-4">
          <input
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs doing?"
            className="w-full bg-transparent text-sm text-stone-800 placeholder:text-stone-400 outline-none"
            disabled={saving}
          />

          <div className="flex flex-wrap gap-2">
            {/* Domain selector */}
            <select
              value={domain}
              onChange={(e) => setDomain(e.target.value as TaskDomain)}
              className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-xs text-stone-700"
            >
              {DOMAINS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.emoji} {d.label}
                </option>
              ))}
            </select>

            {/* Due date */}
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-xs text-stone-700"
            />

            {/* Priority */}
            <div className="flex gap-1">
              {PRIORITY_OPTS.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value)}
                  className={`flex items-center gap-1 rounded-lg px-2 py-1 text-xs transition-all ${
                    priority === p.value
                      ? 'bg-stone-800 text-white'
                      : 'border border-stone-200 text-stone-500'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${p.color}`} />
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="px-3 py-1.5 text-xs text-stone-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim() || saving}
              className="rounded-lg bg-stone-800 px-4 py-1.5 text-xs font-medium text-white disabled:opacity-40"
            >
              {saving ? 'Adding…' : 'Add'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
