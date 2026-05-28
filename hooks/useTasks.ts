'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { Task, TaskDomain, TaskStatus, TaskPriority } from '@/lib/supabase/types'

export type { Task }

export function useTasks(householdId: string | null) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchTasks = useCallback(async () => {
    if (!householdId) return
    const { data } = await supabase
      .from('tasks')
      .select('*')
      .eq('household_id', householdId)
      .neq('status', 'done')
      .order('due_date', { ascending: true, nullsFirst: false })
    if (data) setTasks(data)
    setLoading(false)
  }, [householdId, supabase])

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  // Realtime subscription
  useEffect(() => {
    if (!householdId) return
    const channel = supabase
      .channel(`tasks:${householdId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks', filter: `household_id=eq.${householdId}` },
        () => fetchTasks()
      )
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [householdId, supabase, fetchTasks])

  const addTask = useCallback(
    async (input: {
      title: string
      domain: TaskDomain
      due_date?: string | null
      priority?: TaskPriority
    }) => {
      if (!householdId) return
      // Optimistic insert
      const optimistic: Task = {
        id: `opt-${Date.now()}`,
        household_id: householdId,
        title: input.title,
        domain: input.domain,
        due_date: input.due_date ?? null,
        priority: input.priority ?? 'med',
        status: 'open',
        notes: null,
        recurrence: null,
        assigned_to: null,
        source: 'manual',
        source_ref: null,
        amount: null,
        currency: 'NZD',
        created_at: new Date().toISOString(),
        completed_at: null,
        snoozed_until: null,
      }
      setTasks((prev) => [optimistic, ...prev])

      const { data, error } = await supabase
        .from('tasks')
        .insert({ ...input, household_id: householdId })
        .select()
        .single()

      if (error) {
        // Roll back optimistic row
        setTasks((prev) => prev.filter((t) => t.id !== optimistic.id))
      } else if (data) {
        setTasks((prev) => prev.map((t) => (t.id === optimistic.id ? data : t)))
      }
    },
    [householdId, supabase]
  )

  const completeTask = useCallback(
    async (taskId: string) => {
      // Optimistic remove from open list
      setTasks((prev) => prev.filter((t) => t.id !== taskId))
      await supabase
        .from('tasks')
        .update({ status: 'done' as TaskStatus, completed_at: new Date().toISOString() })
        .eq('id', taskId)
    },
    [supabase]
  )

  const today = new Date().toISOString().slice(0, 10)
  const weekEnd = new Date(Date.now() + 7 * 86_400_000).toISOString().slice(0, 10)

  const overdue = tasks.filter((t) => t.due_date && t.due_date < today)
  const thisWeek = tasks.filter((t) => t.due_date && t.due_date >= today && t.due_date <= weekEnd)

  const tasksByDomain = (domain: TaskDomain) =>
    tasks
      .filter((t) => t.domain === domain)
      .sort((a, b) => {
        const aOver = a.due_date && a.due_date < today ? 0 : 1
        const bOver = b.due_date && b.due_date < today ? 0 : 1
        return aOver - bOver || (a.due_date ?? '9').localeCompare(b.due_date ?? '9')
      })

  const overdueByDomain = (domain: TaskDomain) =>
    tasks.filter((t) => t.domain === domain && t.due_date && t.due_date < today).length

  return { tasks, loading, overdue, thisWeek, tasksByDomain, overdueByDomain, addTask, completeTask }
}
