import React from 'react'
import { motion } from 'framer-motion'
import { UserPlus, Settings } from 'lucide-react'
import { Card } from '@/components/primitives/Card'
import { Avatar } from '@/components/primitives/Avatar'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { PageTransition } from '@/components/motion/PageTransition'
import { TEAM, ROLE_PERMISSIONS } from '@/lib/mock/data/team'
import { formatRelative } from '@/lib/format'
import toast from 'react-hot-toast'
import { cn } from '@/lib/cn'

const SECTION_LABEL: Record<string, string> = {
  rewrite: 'Rewrite',
  compose: 'Compose',
  targets: 'Targets',
  inbox: 'Inbox',
  plan: 'Plan',
  discovery: 'Discovery',
  approval: 'Review',
  other: 'Workspace',
}

export const Team: React.FC = () => {
  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-app mx-auto">
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Library</div>
            <h1 className="mt-2 font-display text-3xl font-semibold text-forest-500">
              Studio 31 · 5 members
            </h1>
          </div>
          <Button
            leftIcon={<UserPlus className="h-4 w-4" />}
            onClick={() => toast.success('Invite sent to invitee@studio31.in')}
          >
            Invite member
          </Button>
        </div>

        <Card padding="none">
          <table className="w-full text-sm">
            <thead className="bg-mist-100 border-b border-mist-200">
              <tr className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400">
                <th className="text-left px-5 py-3 font-semibold">Member</th>
                <th className="text-left px-3 py-3 font-semibold">Role</th>
                <th className="text-left px-3 py-3 font-semibold">Currently on</th>
                <th className="text-left px-3 py-3 font-semibold">Last active</th>
                <th className="text-right px-5 py-3 font-semibold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-mist-100">
              {TEAM.map((m, i) => (
                <motion.tr
                  key={m.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.32 }}
                  className="hover:bg-mist-50/40"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={m.name} size={32} />
                      <div>
                        <div className="font-medium text-forest-500">
                          {m.name}
                          {m.id === 'u-maya' && (
                            <span className="ml-2 text-[0.6875rem] uppercase tracking-[0.08em] text-jade-500">
                              you
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-4 group relative">
                    <Badge variant={m.role === 'Owner' ? 'primary' : 'neutral'} size="sm">
                      {m.role}
                    </Badge>
                    <div className="invisible group-hover:visible absolute left-0 top-full mt-1 z-30 bg-white border border-mist-300 rounded-md shadow-lg p-3 text-xs w-64">
                      <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-mist-400 mb-1.5">
                        Permissions
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {ROLE_PERMISSIONS[m.role]?.map((p) => (
                          <span key={p} className="text-[0.6875rem] bg-mist-50 border border-mist-200 rounded-sm px-1.5 py-0.5">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-4 text-xs text-mist-500">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5',
                        m.currentSection !== 'other' && 'text-forest-500',
                      )}
                    >
                      {m.currentSection !== 'other' && (
                        <span className="h-1.5 w-1.5 rounded-full bg-success-600" />
                      )}
                      {SECTION_LABEL[m.currentSection]}
                    </span>
                  </td>
                  <td className="px-3 py-4 text-xs text-mist-400 font-mono">
                    {formatRelative(m.lastActiveAt)}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toast(`${m.name} · role settings`, { icon: '⚙' })}
                      leftIcon={<Settings className="h-3 w-3" />}
                    >
                      Manage
                    </Button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </PageTransition>
  )
}
