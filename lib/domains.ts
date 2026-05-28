import type { TaskDomain } from '@/lib/supabase/types'

export type DomainConfig = {
  id: TaskDomain
  label: string
  emoji: string
  description: string
  color: string       // fill for SVG zone
  glowColor: string   // ring / glow color
}

export const DOMAINS: DomainConfig[] = [
  {
    id: 'house',
    label: 'House',
    emoji: '🏠',
    description: 'Maintenance, repairs, and home projects',
    color: '#C4A882',
    glowColor: '#C4A882',
  },
  {
    id: 'finances',
    label: 'Finances',
    emoji: '💳',
    description: 'Bills, budgets, and banking',
    color: '#8FA89C',
    glowColor: '#8FA89C',
  },
  {
    id: 'garden',
    label: 'Garden',
    emoji: '🌿',
    description: 'Lawn, plants, and outdoor spaces',
    color: '#7A9E7E',
    glowColor: '#7A9E7E',
  },
  {
    id: 'vehicle',
    label: 'Vehicle',
    emoji: '🚗',
    description: 'WOF, rego, servicing, and fuel',
    color: '#7B8FA6',
    glowColor: '#7B8FA6',
  },
  {
    id: 'admin',
    label: 'Admin',
    emoji: '📋',
    description: 'Documents, renewals, and paperwork',
    color: '#A68FA8',
    glowColor: '#A68FA8',
  },
  {
    id: 'family',
    label: 'Family',
    emoji: '👨‍👩‍👧',
    description: 'School, health, and family life',
    color: '#C48B7A',
    glowColor: '#C48B7A',
  },
]

export const DOMAIN_MAP = Object.fromEntries(DOMAINS.map((d) => [d.id, d])) as Record<
  TaskDomain,
  DomainConfig
>
