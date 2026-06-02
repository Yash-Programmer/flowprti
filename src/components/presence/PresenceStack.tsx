import React from 'react'
import type { TeamMember, PresenceSection } from '@/types/v2'
import { Avatar } from '@/components/primitives/Avatar'
import { cn } from '@/lib/cn'
import { formatRelative } from '@/lib/format'

const RING_COLOR: Record<PresenceSection, string> = {
  rewrite: 'ring-jade-500',
  compose: 'ring-jade-500',
  targets: 'ring-mist-300',
  inbox: 'ring-success-600',
  plan: 'ring-warn-600',
  discovery: 'ring-warn-600',
  approval: 'ring-warn-600',
  other: 'ring-mist-300',
}

const SECTION_LABEL: Record<PresenceSection, string> = {
  rewrite: 'Rewrite',
  compose: 'Compose',
  targets: 'Targets',
  inbox: 'Inbox',
  plan: 'Plan',
  discovery: 'Discovery',
  approval: 'Review',
  other: 'Workspace',
}

interface Props {
  members: TeamMember[]
  max?: number
  size?: 24 | 32 | 40
}

export const PresenceStack: React.FC<Props> = ({ members, max = 3, size = 32 }) => {
  const visible = members.slice(0, max)
  const overflow = members.length - visible.length
  return (
    <div className="flex items-center -space-x-2">
      {visible.map((m) => (
        <div
          key={m.id}
          className="group relative"
          title={`${m.name} · ${SECTION_LABEL[m.currentSection]} · ${formatRelative(m.lastActiveAt)}`}
        >
          <span
            className={cn(
              'inline-block rounded-full ring-2',
              RING_COLOR[m.currentSection],
              'ring-offset-1 ring-offset-mist-100',
            )}
          >
            <Avatar name={m.name} size={size} />
          </span>
          <div className="invisible group-hover:visible absolute top-full mt-2 right-0 z-50 whitespace-nowrap text-xs bg-white border border-mist-300 rounded-md shadow-lg px-3 py-2">
            <div className="font-medium text-forest-500">{m.name}</div>
            <div className="text-mist-400 mt-0.5">
              {SECTION_LABEL[m.currentSection]} · {formatRelative(m.lastActiveAt)}
            </div>
          </div>
        </div>
      ))}
      {overflow > 0 && (
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-mist-100 border border-mist-300 text-xs text-mist-400 font-medium">
          +{overflow}
        </span>
      )}
    </div>
  )
}
