import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check } from 'lucide-react'
import { useUiStore } from '@/store/uiStore'
import { useDemoStore } from '@/store/demoStore'
import { Avatar } from '@/components/primitives/Avatar'
import type { Persona } from '@/types'
import { cn } from '@/lib/cn'
import toast from 'react-hot-toast'

const PERSONAS: { id: Persona; name: string; role: string; plan: string }[] = [
  { id: 'maya', name: 'Maya Iyer', role: 'Agency founder', plan: 'Enterprise · Studio 31' },
  { id: 'aarav', name: 'Aarav Mehta', role: 'Solo founder', plan: 'Enthusiast · Seed-stage' },
  { id: 'diya', name: 'Diya Krishnan', role: 'CSR director', plan: 'Enterprise · Mid-market' },
]

export const PersonaPicker: React.FC = () => {
  const open = useUiStore((s) => s.personaPickerOpen)
  const setOpen = useUiStore((s) => s.setPersonaPicker)
  const persona = useDemoStore((s) => s.persona)
  const setPersona = useDemoStore((s) => s.setPersona)

  const pick = (p: Persona) => {
    if (p === persona) {
      setOpen(false)
      return
    }
    setPersona(p)
    setOpen(false)
    toast.success(`Switched to ${PERSONAS.find((x) => x.id === p)?.name}`)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[60] bg-forest-900/45 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[480px] rounded-xl bg-white shadow-xl border border-mist-300 overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-mist-200 flex items-center justify-between">
              <div>
                <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Persona</div>
                <h3 className="mt-0.5 font-display text-lg font-semibold text-forest-500">
                  Switch persona
                </h3>
              </div>
              <button onClick={() => setOpen(false)} className="text-mist-400 hover:text-forest-500 p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5 grid grid-cols-1 gap-2">
              {PERSONAS.map((p) => {
                const active = p.id === persona
                return (
                  <button
                    key={p.id}
                    onClick={() => pick(p.id)}
                    className={cn(
                      'flex items-center gap-3 p-3 rounded-md border transition-all duration-fast text-left',
                      active
                        ? 'border-jade-500 bg-jade-50 shadow-ring-jade'
                        : 'border-mist-300 hover:border-mist-300 hover:bg-mist-50',
                    )}
                  >
                    <Avatar name={p.name} size={40} />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-forest-500">{p.name}</div>
                      <div className="text-xs text-mist-400">{p.role} · {p.plan}</div>
                    </div>
                    {active && <Check className="h-4 w-4 text-jade-500" />}
                  </button>
                )
              })}
            </div>
            <div className="border-t border-mist-200 px-5 py-3 text-xs text-mist-400">
              Demo only · Persona switching is cosmetic. Reset will return to Maya.
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
