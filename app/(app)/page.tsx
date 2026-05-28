'use client'

import { useState } from 'react'
import { IsoHouse } from '@/components/house/IsoHouse'
import { DomainPanel } from '@/components/house/DomainPanel'
import { SummaryBar } from '@/components/house/SummaryBar'
import { QuickAdd } from '@/components/tasks/QuickAdd'
import { DOMAINS } from '@/lib/domains'
import { useTasks } from '@/hooks/useTasks'
import type { TaskDomain } from '@/lib/supabase/types'

// TODO: replace with session-derived household ID
const DEV_HOUSEHOLD_ID = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'

export default function HousePage() {
  const [selectedDomain, setSelectedDomain] = useState<TaskDomain | null>(null)
  const [view, setView] = useState<'house' | 'tasks'>('house')

  const { tasks, overdue, thisWeek, tasksByDomain, overdueByDomain, addTask, completeTask } =
    useTasks(DEV_HOUSEHOLD_ID)

  return (
    <>
      <div className="mx-auto flex max-w-[430px] flex-col">
        {/* ── Header ─────────────────────────────────────────── */}
        <header className="flex items-center justify-between px-5 pt-5 pb-2">
          <div>
            <h1
              className="text-2xl font-semibold text-stone-800"
              style={{ fontFamily: 'Crimson Pro, serif' }}
            >
              Hearth
            </h1>
            <p className="text-xs text-stone-400">209a Eskdale</p>
          </div>
          <button className="h-9 w-9 rounded-full bg-stone-200 text-stone-500 text-sm flex items-center justify-center">
            👤
          </button>
        </header>

        {/* ── View toggle ────────────────────────────────────── */}
        <div className="mx-5 mb-2 flex rounded-xl bg-stone-200 p-1">
          {(['house', 'tasks'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`flex-1 rounded-lg py-1.5 text-xs font-medium transition-all capitalize ${
                view === v ? 'bg-white text-stone-800 shadow-sm' : 'text-stone-500'
              }`}
            >
              {v === 'house' ? '🏠 House' : '✅ All Tasks'}
            </button>
          ))}
        </div>

        {/* ── Summary bar ────────────────────────────────────── */}
        <SummaryBar
          overdueCount={overdue.length}
          thisWeekCount={thisWeek.length}
          totalOpen={tasks.length}
        />

        {view === 'house' ? (
          <>
            {/* ── Isometric house ──────────────────────────────── */}
            <div className="px-4 py-2">
              <IsoHouse
                selectedDomain={selectedDomain}
                onSelect={setSelectedDomain}
                overdueByDomain={overdueByDomain}
              />
            </div>

            {/* ── Domain chip row ──────────────────────────────── */}
            <div className="flex gap-2 overflow-x-auto px-4 pb-2 scrollbar-none">
              {DOMAINS.map((d) => {
                const isSelected = selectedDomain === d.id
                const overdueCt = overdueByDomain(d.id)
                return (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDomain(isSelected ? null : d.id)}
                    className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                      isSelected
                        ? 'border-stone-800 bg-stone-800 text-white'
                        : 'border-stone-200 bg-white/60 text-stone-600'
                    }`}
                  >
                    <span>{d.emoji}</span>
                    <span>{d.label}</span>
                    {overdueCt > 0 && (
                      <span className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                        {overdueCt}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            {/* ── QuickAdd (no domain selected) ────────────────── */}
            {!selectedDomain && (
              <div className="px-0 py-2">
                <QuickAdd onAdd={addTask} />
              </div>
            )}
          </>
        ) : (
          /* ── All tasks flat list ─────────────────────────────── */
          <div className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
            {tasks.length === 0 ? (
              <p className="py-12 text-center text-sm text-stone-400">All clear ✨</p>
            ) : (
              tasks.map((task) => {
                const today = new Date().toISOString().slice(0, 10)
                const isOverdue = task.due_date && task.due_date < today
                return (
                  <div
                    key={task.id}
                    className="flex items-start gap-3 rounded-xl bg-white/60 px-4 py-3"
                  >
                    <button
                      onClick={() => completeTask(task.id)}
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-stone-300 hover:border-stone-600 transition-colors"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-stone-800 truncate">{task.title}</p>
                      <div className="mt-0.5 flex items-center gap-2">
                        {task.domain && (
                          <span className="text-[10px] text-stone-400">
                            {DOMAINS.find((d) => d.id === task.domain)?.emoji} {task.domain}
                          </span>
                        )}
                        {task.due_date && (
                          <span
                            className={`text-[10px] font-medium ${isOverdue ? 'text-red-600' : 'text-stone-400'}`}
                          >
                            {task.due_date}
                          </span>
                        )}
                      </div>
                    </div>
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                        task.priority === 'high'
                          ? 'bg-red-400'
                          : task.priority === 'low'
                          ? 'bg-stone-300'
                          : 'bg-amber-400'
                      }`}
                    />
                  </div>
                )
              })
            )}
            <div className="py-2">
              <QuickAdd onAdd={addTask} />
            </div>
          </div>
        )}
      </div>

      {/* ── Domain panel slide-up ──────────────────────────────── */}
      {selectedDomain && (
        <DomainPanel
          domain={selectedDomain}
          tasks={tasksByDomain(selectedDomain)}
          onClose={() => setSelectedDomain(null)}
          onComplete={completeTask}
          onAdd={addTask}
        />
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;600&display=swap');
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to   { transform: translateY(0); }
        }
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
        .pb-safe { padding-bottom: env(safe-area-inset-bottom, 1rem); }
      `}</style>
    </>
  )
}
