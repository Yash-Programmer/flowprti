import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, ArrowRight, Pencil, Trash2, Lock } from 'lucide-react'
import { Card } from '@/components/primitives/Card'
import { Button } from '@/components/primitives/Button'
import { Badge } from '@/components/primitives/Badge'
import { PageTransition } from '@/components/motion/PageTransition'
import { TEMPLATES } from '@/lib/mock/data/templates'
import { formatRelative } from '@/lib/format'
import toast from 'react-hot-toast'

export const Templates: React.FC = () => {
  const navigate = useNavigate()
  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-app mx-auto">
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Library</div>
            <h1 className="mt-2 font-display text-3xl font-semibold text-forest-500">
              Templates · {TEMPLATES.length} saved
            </h1>
            <p className="mt-2 text-sm text-mist-500">
              Reusable campaign shapes — prompt, ICP, locks, default tone. Run a new campaign from any template.
            </p>
          </div>
          <Button
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => toast.success('New template draft created.')}
          >
            New template
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {TEMPLATES.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i, 8) * 0.04, duration: 0.32 }}
            >
              <Card className="h-full flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-forest-500 leading-snug">
                    {t.title}
                  </h3>
                  {t.sharedWith === 'workspace' ? (
                    <Badge variant="primary" size="sm">workspace</Badge>
                  ) : (
                    <Badge variant="neutral" size="sm">private</Badge>
                  )}
                </div>
                <p className="mt-2 text-sm text-mist-500 leading-relaxed flex-1">{t.summary}</p>
                <div className="mt-4 grid grid-cols-3 gap-2 text-[0.6875rem]">
                  <div>
                    <div className="text-mist-400">Used</div>
                    <div className="font-mono tabular-nums text-forest-500 text-sm">{t.usageCount}×</div>
                  </div>
                  <div>
                    <div className="text-mist-400">Locks</div>
                    <div className="flex items-center gap-1 text-forest-500 text-sm">
                      {t.lockedSections.length > 0 ? (
                        <>
                          <Lock className="h-3 w-3" />
                          {t.lockedSections.length}
                        </>
                      ) : (
                        '—'
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="text-mist-400">Edited</div>
                    <div className="text-forest-500 text-sm">{formatRelative(t.lastEditedAt)}</div>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-mist-100 flex gap-1.5">
                  <Button
                    size="sm"
                    fullWidth
                    onClick={() => navigate('/app/new')}
                    rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                  >
                    Run new campaign
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toast('Template editor — coming online.')}
                    title="Edit template"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toast.error('Templates are protected — confirm via Settings.')}
                    title="Delete template"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  )
}
