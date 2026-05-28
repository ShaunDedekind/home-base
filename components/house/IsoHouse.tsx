'use client'

import { DOMAINS } from '@/lib/domains'
import type { TaskDomain } from '@/lib/supabase/types'

type Zone = {
  id: TaskDomain
  label: string
  paths: string[]       // SVG path d strings that form the zone
  badgeX: number
  badgeY: number
}

// Isometric house — viewBox 340 × 320, origin top-centre
// Axes: right = (1, 0.5), left = (-1, 0.5), up = (0, -1) scaled.
const ZONES: Zone[] = [
  {
    id: 'house',
    label: 'Main',
    // Main roof (top face) + front wall + right wall
    paths: [
      'M170,60 L260,110 L170,160 L80,110 Z',     // roof top
      'M80,110 L170,160 L170,230 L80,180 Z',      // left wall
      'M170,160 L260,110 L260,180 L170,230 Z',    // right wall
    ],
    badgeX: 250,
    badgeY: 68,
  },
  {
    id: 'finances',
    // Foundation / base slab
    label: 'Base',
    paths: [
      'M60,180 L80,180 L170,230 L260,180 L280,180 L280,200 L170,250 L60,200 Z',
    ],
    badgeX: 272,
    badgeY: 182,
  },
  {
    id: 'garden',
    // Left annex — lower left
    label: 'Left',
    paths: [
      'M40,155 L80,130 L80,180 L60,180 L60,200 L20,175 Z',   // annex body
      'M40,130 L80,105 L80,130 L40,155 Z',                    // annex roof
    ],
    badgeX: 28,
    badgeY: 128,
  },
  {
    id: 'vehicle',
    // Right annex — lower right
    label: 'Right',
    paths: [
      'M260,130 L300,155 L300,175 L320,175 L320,155 L260,120 Z', // annex roof
      'M260,130 L260,180 L280,180 L280,200 L320,175 L300,175 L300,155 Z', // annex body
    ],
    badgeX: 308,
    badgeY: 128,
  },
  {
    id: 'admin',
    // Chimney — top right of roof
    label: 'Top',
    paths: [
      'M220,70 L235,78 L235,100 L220,92 Z',   // right face
      'M205,62 L220,70 L220,92 L205,84 Z',    // left face
      'M205,58 L220,66 L235,58 L220,50 Z',    // top
    ],
    badgeX: 233,
    badgeY: 52,
  },
  {
    id: 'family',
    // Dormer window — centre of roof
    label: 'Dormer',
    paths: [
      'M155,100 L170,92 L185,100 L185,120 L170,128 L155,120 Z', // window body
      'M155,100 L170,92 L185,100 L170,108 Z',                    // dormer roof
    ],
    badgeX: 183,
    badgeY: 88,
  },
]

const DOMAIN_COLOR: Record<TaskDomain, string> = {
  house: '#C4A882',
  finances: '#8FA89C',
  garden: '#7A9E7E',
  vehicle: '#7B8FA6',
  admin: '#A68FA8',
  family: '#C48B7A',
}

const BASE_FILL: Record<TaskDomain, string> = {
  house: '#D6C4A8',
  finances: '#B0C4BC',
  garden: '#A8C4A8',
  vehicle: '#A8B8CC',
  admin: '#C4B0C8',
  family: '#D4A898',
}

type Props = {
  selectedDomain: TaskDomain | null
  onSelect: (domain: TaskDomain | null) => void
  overdueByDomain: (domain: TaskDomain) => number
}

export function IsoHouse({ selectedDomain, onSelect, overdueByDomain }: Props) {
  return (
    <svg
      viewBox="0 0 340 320"
      className="w-full max-w-sm mx-auto select-none"
      aria-label="Isometric house map"
    >
      {/* Ground shadow */}
      <ellipse cx="170" cy="255" rx="120" ry="14" fill="#2C2416" opacity="0.08" />

      {ZONES.map((zone) => {
        const isSelected = selectedDomain === zone.id
        const overdue = overdueByDomain(zone.id)
        const domainColor = DOMAIN_COLOR[zone.id]
        const baseFill = BASE_FILL[zone.id]

        return (
          <g
            key={zone.id}
            onClick={() => onSelect(isSelected ? null : zone.id)}
            className="cursor-pointer"
            style={{
              transform: isSelected ? 'translateY(-4px)' : 'translateY(0)',
              transition: 'transform 0.2s ease',
            }}
            role="button"
            aria-label={`${DOMAINS.find((d) => d.id === zone.id)?.label} zone`}
            aria-pressed={isSelected}
          >
            {/* Glow ring when selected */}
            {isSelected &&
              zone.paths.map((d, i) => (
                <path
                  key={`glow-${i}`}
                  d={d}
                  fill="none"
                  stroke={domainColor}
                  strokeWidth="3"
                  opacity="0.6"
                  strokeLinejoin="round"
                />
              ))}

            {/* Zone fill paths */}
            {zone.paths.map((d, i) => (
              <path
                key={i}
                d={d}
                fill={isSelected ? domainColor : baseFill}
                stroke="#2C2416"
                strokeWidth="1"
                strokeLinejoin="round"
                opacity={isSelected ? 0.95 : 0.85}
                style={{ transition: 'fill 0.2s ease, opacity 0.2s ease' }}
              />
            ))}

            {/* Overdue badge */}
            {overdue > 0 && (
              <g>
                <circle cx={zone.badgeX} cy={zone.badgeY} r="9" fill="#E05252" />
                <text
                  x={zone.badgeX}
                  y={zone.badgeY + 4}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#fff"
                  style={{ fontFamily: 'system-ui' }}
                >
                  {overdue > 9 ? '9+' : overdue}
                </text>
              </g>
            )}
          </g>
        )
      })}

      {/* Door */}
      <path
        d="M155,200 L155,230 L185,230 L185,200 Q170,190 155,200 Z"
        fill="#2C2416"
        opacity="0.35"
      />

      {/* Windows — left wall */}
      <rect x="92" y="158" width="22" height="18" rx="2" fill="#C4A882" opacity="0.5" />
      {/* Windows — right wall */}
      <rect x="220" y="138" width="22" height="18" rx="2" fill="#C4A882" opacity="0.5" />
    </svg>
  )
}
