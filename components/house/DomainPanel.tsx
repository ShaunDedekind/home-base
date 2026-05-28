'use client'

import { useEffect, useRef } from 'react'
import { DOMAIN_MAP } from '@/lib/domains'
import { QuickAdd } from '@/components/tasks/QuickAdd'
import type { Task, TaskDomain, TaskPriority } from '@/lib/supabase/types'

type Props = {
  domain: TaskDomain
  tasks: Task[]
  onClose: () => void
  onComplete: (taskId: string) => void
  onAdd: (input: { title: string; domain: TaskDomain; due_date?: string; priority?: TaskPriority }) => Promise<void>
}

const PRIORITY_COLOR: Record<string, string> = {
  high: 'bg-red-400',
  med: 'bg-amber-400',
  low: 'bg-stone-300',
}

function dueBadge(due: string | null): { label: string; cls: string } | null {
  if (!due) return null
  const today = new Date().toISOString().slice(0, 10)
  if (due < today) return { label: 'Overdue', cls: 'bg-red-100 text-red-700' }
  if (due === today) return { label: 'Today', cls: 'bg-amber-100 text-amber-700' }
  const days = Math.ceil((new Date(due).getTime() - Date.now()) / 86_400_000)
  if (days <= 7) return { label: `${days}d`, cls: 'bg-stone-100 text-stone-600' }
  return { label: due, cls: 'bg-stone-100 text-stone-500' }
}

export function DomainPanel({ domain, tasks, onClose, onComplete, onAdd }: Props) {
  const cfg = DOMAIN_MAP[domain]
  const overlayRef = useRef<HTMLDivElement>(null)

  // Close on backdrop tap
  function handleOverlayClick(e: React.MouseEvent) {
    if (e.target === overlayRef.current) onClose()
  }

  // Close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-40 flex items-end justify-center"
      style={{ background: 'rgba(44,36,22,0.25)', backdropFilter: 'blur(2px)' }}
    >
      <div
        className="w-full max-w-[430px] rounded-t-3xl bg-[#F5F0E8] pb-safe"
        style={{
          animation: 'slideUp 0.25s cubic-bezier(0.32,0.72,0,1)',
          maxHeight: '80dvh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="h-1 w-10 rounded-full bg-stone-300" />
        </div>

        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-3">
          <span className="text-3xl">{cfg.emoji}</span>
          <div>
            <h2 className="font-semibold text-stone-800" style={{ fontFamily: 'Crimson Pro, serif' }}>
              {cfg.label}
            </h2>
            <p className="text-xs text-stone-500">{cfg.description}</p>
          </div>
          <button
            onClick={onClose}
            className="ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-stone-200 text-stone-500 text-sm"
          >
            ×
          </button>
        </div>

        {/* Task list */}
        <div className="flex-1 overflow-y-auto px-4 pb-2">
          {tasks.length === 0 ? (
            <p className="py-8 text-center text-sm text-stone-400">No open tasks</p>
          ) : (
            <ul className="space-y-1">
              {tasks.map((task) => {
                const badge = dueBadge(task.due_date)
                return (
                  <li
                    key={task.id}
                    className="flex items-start gap-3 rounded-xl bg-white/60 px-4 py-3"
                  >
                    {/* Complete button */}
                    <button
                      onClick={() => onComplete(task.id)}
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-stone-300 hover:border-stone-500 transition-colors"
                      aria-label="Mark complete"
                    />

                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-stone-800 leading-snug truncate">{task.title}</p>
                      <div className="mt-1 flex items-center gap-2">
                        {badge && (
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${badge.cls}`}>
                            {badge.label}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Priority dot */}
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${PRIORITY_COLOR[task.priority ?? 'med']}`}
                      title={task.priority ?? 'med'}
                    />
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Inline QuickAdd */}
        <div className="px-4 pb-4 pt-2 border-t border-stone-200">
          <QuickAdd defaultDomain={domain} onAdd={onAdd} />
        </div>
      </div>
    </div>
  )
}
