import type { TeamMember } from '@/types/v2'

const minutesAgo = (m: number) => new Date(Date.now() - m * 60 * 1000).toISOString()

export const TEAM: TeamMember[] = [
  {
    id: 'u-maya',
    name: 'Maya Iyer',
    role: 'Owner',
    currentRoute: '/app',
    currentSection: 'other',
    lastActiveAt: minutesAgo(0),
  },
  {
    id: 'u-priya',
    name: 'Priya Sharma',
    role: 'Manager',
    currentRoute: '/app/campaign/c1/rewrite',
    currentSection: 'rewrite',
    lastActiveAt: minutesAgo(4),
  },
  {
    id: 'u-arjun',
    name: 'Arjun Nair',
    role: 'Strategist',
    currentRoute: '/app/campaign/c1/targets',
    currentSection: 'targets',
    lastActiveAt: minutesAgo(18),
  },
  {
    id: 'u-kavya',
    name: 'Kavya Reddy',
    role: 'Coordinator',
    currentRoute: '/app',
    currentSection: 'other',
    lastActiveAt: minutesAgo(120),
  },
  {
    id: 'u-rohan',
    name: 'Rohan Verma',
    role: 'Reviewer',
    currentRoute: '/app/campaign/c1/inbox',
    currentSection: 'inbox',
    lastActiveAt: minutesAgo(5),
  },
]

export const TEAM_OTHERS = TEAM.filter((t) => t.id !== 'u-maya')

export const ROLE_PERMISSIONS: Record<string, string[]> = {
  Owner: ['Plan', 'Discovery', 'Rewrite', 'Approval', 'Dispatch', 'Manage team'],
  Manager: ['Plan', 'Discovery', 'Rewrite', 'Approval', 'Dispatch'],
  Strategist: ['Plan', 'Discovery', 'Rewrite'],
  Coordinator: ['Discovery', 'Rewrite', 'Comment'],
  Reviewer: ['Read', 'Approve (with caveat)'],
}
