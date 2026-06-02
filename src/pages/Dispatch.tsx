import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, Check } from 'lucide-react'
import { Button } from '@/components/primitives/Button'
import { EnvelopeFlight } from '@/components/motion/EnvelopeFlight'
import { PageTransition } from '@/components/motion/PageTransition'
import { useCampaignStore } from '@/store/campaignStore'
import { useTrayStore } from '@/store/trayStore'
import { useNotificationStore } from '@/store/notificationStore'
import { nanoid } from 'nanoid'

export const Dispatch: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const setStep = useCampaignStore((s) => s.setStep)
  const setStatus = useCampaignStore((s) => s.setStatus)
  const addTray = useTrayStore((s) => s.add)
  const updateTray = useTrayStore((s) => s.update)
  const completeTray = useTrayStore((s) => s.complete)
  const addNotif = useNotificationStore((s) => s.add)
  const [done, setDone] = React.useState(false)
  const trayIdRef = React.useRef<string | null>(null)

  React.useEffect(() => {
    const t1 = setTimeout(() => setDone(true), 4000)
    const t2 = setTimeout(() => {
      setStep(id ?? 'c1', 'inbox')
      setStatus(id ?? 'c1', 'live')
      navigate(`/app/campaign/${id ?? 'c1'}/inbox`)
    }, 6500)

    // Dock persistent dispatch tray
    const trayId = `disp-${nanoid(6)}`
    trayIdRef.current = trayId
    addTray({
      id: trayId,
      kind: 'dispatch',
      title: 'Dispatching · Kerala FSSAI',
      subText: 'Sent 142 of 511 · ETA 3m 14s · 0 errors',
      progress: 0.1,
      createdAt: new Date().toISOString(),
      completed: false,
    })
    const ups = [
      window.setTimeout(() => updateTray(trayId, { progress: 0.28, subText: 'Sent 142 of 511 · ETA 3m 14s · 0 errors' }), 1200),
      window.setTimeout(() => updateTray(trayId, { progress: 0.45, subText: 'Sent 228 of 511 · ETA 2m 30s · 0 errors' }), 2400),
      window.setTimeout(() => updateTray(trayId, { progress: 0.65, subText: 'Sent 332 of 511 · ETA 1m 52s · 0 errors' }), 4000),
      window.setTimeout(() => updateTray(trayId, { progress: 0.85, subText: 'Sent 434 of 511 · ETA 38s · 0 errors' }), 6000),
      window.setTimeout(() => {
        completeTray(trayId)
      }, 8000),
    ]

    // First reply pre-roll: arrives during dispatch
    const r1 = window.setTimeout(() => {
      addNotif({
        id: 'n-disp-reply-1',
        type: 'reply',
        severity: 'success',
        title: 'Reply · Kuttanad Agri Collective',
        body: 'Anita George — positive intent · 0.94',
        deepLink: `/app/campaign/${id ?? 'c1'}/inbox`,
        createdAt: new Date().toISOString(),
        read: false,
        archived: false,
      })
    }, 5200)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      ups.forEach((t) => window.clearTimeout(t))
      window.clearTimeout(r1)
    }
  }, [id, navigate, setStatus, setStep, addTray, updateTray, completeTray, addNotif])

  const onGoInbox = () => {
    setStep(id ?? 'c1', 'inbox')
    navigate(`/app/campaign/${id ?? 'c1'}/inbox`)
  }

  return (
    <PageTransition>
      <div className="min-h-[calc(100vh-150px)] bg-forest-500 -mx-6 lg:-mx-10 -mt-6 px-6 lg:px-10 py-20 text-mist-100 flex items-center justify-center">
        <div className="max-w-2xl text-center w-full">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-display-xl lg:text-display-2xl font-semibold leading-[1.04]"
          >
            {done ? 'Sent.' : 'Dispatching.'}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-lg text-mist-100/85 max-w-[44ch] mx-auto"
          >
            {done
              ? "We'll classify replies as they arrive."
              : '511 personalised packages departing your authenticated domain.'}
          </motion.p>

          <div className="mt-10">
            {done ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="mx-auto h-20 w-20 rounded-full bg-success-600 flex items-center justify-center shadow-xl"
              >
                <Check className="h-9 w-9 text-mist-100 stroke-[3]" strokeLinecap="round" strokeLinejoin="round" />
              </motion.div>
            ) : (
              <EnvelopeFlight />
            )}
          </div>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {['SPF aligned', 'DKIM signed', 'DMARC enforced', 'Spam-rate < 0.1%'].map((m, i) => (
              <motion.div
                key={m}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.18, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-md bg-forest-900/60 border border-forest-700/50 px-3 py-2.5 text-xs flex items-center gap-2"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-success-600" />
                {m}
              </motion.div>
            ))}
          </div>

          {done && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-10"
            >
              <Button onClick={onGoInbox} rightIcon={<ArrowRight className="h-4 w-4" />}>
                Go to inbox
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </PageTransition>
  )
}
