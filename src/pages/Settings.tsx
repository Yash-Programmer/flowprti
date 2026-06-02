import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/primitives/Card'
import { Button } from '@/components/primitives/Button'
import { Input } from '@/components/primitives/Input'
import { Badge } from '@/components/primitives/Badge'
import { PageTransition } from '@/components/motion/PageTransition'
import { cn } from '@/lib/cn'
import toast from 'react-hot-toast'

type Section = 'workspace' | 'account' | 'billing' | 'compliance' | 'api' | 'notifications' | 'security'

const SECTIONS: { id: Section; label: string }[] = [
  { id: 'workspace', label: 'Workspace' },
  { id: 'account', label: 'Account' },
  { id: 'billing', label: 'Billing' },
  { id: 'compliance', label: 'Compliance' },
  { id: 'api', label: 'API & Webhooks' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'security', label: 'Security' },
]

export const Settings: React.FC = () => {
  const [section, setSection] = React.useState<Section>('workspace')
  const [revealKey, setRevealKey] = React.useState(false)

  return (
    <PageTransition>
      <div className="px-6 lg:px-10 py-8 max-w-container-app mx-auto">
        <h1 className="font-display text-3xl font-semibold text-forest-500">Settings</h1>

        <div className="mt-7 grid lg:grid-cols-[200px_1fr] gap-6">
          {/* Left nav */}
          <nav className="space-y-1">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => setSection(s.id)}
                className={cn(
                  'block w-full text-left text-sm px-3 py-2 rounded-sm transition-colors',
                  section === s.id
                    ? 'bg-jade-50 text-jade-500 font-medium'
                    : 'text-mist-500 hover:bg-mist-50',
                )}
              >
                {s.label}
              </button>
            ))}
          </nav>

          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={section}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                {section === 'workspace' && (
                  <Card padding="lg">
                    <h2 className="font-display text-xl font-semibold text-forest-500">Workspace</h2>
                    <div className="mt-5 grid sm:grid-cols-2 gap-4">
                      <Input label="Workspace name" defaultValue="Studio 31 — Maya Iyer" />
                      <Input label="Region" defaultValue="India · DPDP" />
                      <Input label="Owner" defaultValue="maya@studio31.in" />
                      <Input label="Plan tier" defaultValue="Enterprise" />
                    </div>
                    <div className="mt-6 flex justify-end gap-2">
                      <Button variant="ghost">Cancel</Button>
                      <Button onClick={() => toast.success('Workspace settings saved.')}>Save</Button>
                    </div>
                  </Card>
                )}
                {section === 'account' && (
                  <Card padding="lg">
                    <h2 className="font-display text-xl font-semibold text-forest-500">Account</h2>
                    <div className="mt-5 grid sm:grid-cols-2 gap-4">
                      <Input label="Display name" defaultValue="Maya Iyer" />
                      <Input label="Email" defaultValue="maya@studio31.in" />
                      <Input label="Timezone" defaultValue="Asia/Kolkata" />
                      <Input label="Language" defaultValue="English (India)" />
                    </div>
                  </Card>
                )}
                {section === 'billing' && (
                  <Card padding="lg">
                    <h2 className="font-display text-xl font-semibold text-forest-500">Billing</h2>
                    <div className="mt-5 flex items-center gap-4">
                      <Badge variant="primary" size="md">Enterprise</Badge>
                      <span className="text-sm text-mist-500">Studio 31 · Annual</span>
                    </div>
                    <div className="mt-5 grid sm:grid-cols-3 gap-3">
                      <div className="rounded-md border border-mist-200 p-4">
                        <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Current spend</div>
                        <div className="mt-2 font-display tabular-nums text-3xl text-forest-500">$1,240</div>
                        <div className="text-xs text-mist-400 mt-1">of $2,000 monthly</div>
                      </div>
                      <div className="rounded-md border border-mist-200 p-4">
                        <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Renewal</div>
                        <div className="mt-2 font-display tabular-nums text-3xl text-forest-500">Jun 14</div>
                        <div className="text-xs text-mist-400 mt-1">22 days from now</div>
                      </div>
                      <div className="rounded-md border border-mist-200 p-4">
                        <div className="text-micro uppercase tracking-[0.08em] text-mist-400">Workspaces</div>
                        <div className="mt-2 font-display tabular-nums text-3xl text-forest-500">18</div>
                        <div className="text-xs text-mist-400 mt-1">3 included + 15 add-on</div>
                      </div>
                    </div>
                    <div className="mt-6 text-sm font-medium text-forest-500">Invoices</div>
                    <ul className="mt-2 space-y-2">
                      {['May 14, 2026', 'Apr 14, 2026', 'Mar 14, 2026', 'Feb 14, 2026', 'Jan 14, 2026'].map((m) => (
                        <li key={m} className="flex items-center justify-between text-sm border-b border-mist-100 py-2">
                          <span>{m} · Enterprise · $2,500</span>
                          <Button size="sm" variant="ghost" onClick={() => toast.success(`Invoice ${m} downloaded.`)}>
                            Download PDF
                          </Button>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}
                {section === 'compliance' && (
                  <Card padding="lg">
                    <h2 className="font-display text-xl font-semibold text-forest-500">Compliance</h2>
                    <div className="mt-5 grid sm:grid-cols-2 gap-4">
                      <Input label="Data residency" defaultValue="India" />
                      <Input label="Audit log retention" defaultValue="365 days" />
                    </div>
                    <div className="mt-6">
                      <div className="text-sm font-medium text-forest-500">Sub-processors</div>
                      <ul className="mt-2 text-xs text-mist-500 space-y-1.5">
                        <li>· Amazon Web Services (compute, ap-south-1)</li>
                        <li>· Cloudflare (CDN + WAF)</li>
                        <li>· Anthropic (LLM compute, sub-pooled)</li>
                        <li>· Postmark (email delivery)</li>
                        <li>· Datadog (telemetry)</li>
                      </ul>
                    </div>
                    <div className="mt-6">
                      <Button onClick={() => toast.success('DPDP compliance report downloaded.')}>
                        Download DPDP compliance report
                      </Button>
                    </div>
                  </Card>
                )}
                {section === 'api' && (
                  <Card padding="lg">
                    <h2 className="font-display text-xl font-semibold text-forest-500">API & Webhooks</h2>
                    <div className="mt-5">
                      <div className="text-sm font-medium text-forest-500">API key</div>
                      <div className="mt-2 flex items-center gap-2">
                        <code className="flex-1 font-mono text-xs bg-mist-50 border border-mist-200 rounded-sm px-3 py-2">
                          {revealKey ? 'sk_live_demo_redacted_key_7a3f' : 'sk_live_••••••••••••••••••••7a3f'}
                        </code>
                        <Button size="sm" variant="ghost" onClick={() => setRevealKey((r) => !r)}>
                          {revealKey ? 'Hide' : 'Reveal'}
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => toast.success('New key generated.')}>
                          Regenerate
                        </Button>
                      </div>
                    </div>
                    <div className="mt-7">
                      <div className="text-sm font-medium text-forest-500">Webhooks</div>
                      <ul className="mt-2 space-y-2">
                        {[
                          ['on-reply', 'https://studio31.in/hooks/on-reply', 'success'],
                          ['on-meeting-booked', 'https://studio31.in/hooks/meeting', 'success'],
                          ['on-dispatch-complete', 'https://studio31.in/hooks/dispatch', 'success'],
                        ].map(([k, v, _]) => (
                          <li key={k} className="flex items-center gap-3 text-xs border-b border-mist-100 py-2">
                            <span className="font-mono text-forest-500 w-44">{k}</span>
                            <span className="font-mono text-mist-400 flex-1 truncate">{v}</span>
                            <Badge variant="success" size="sm">active</Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                )}
                {section === 'notifications' && (
                  <Card padding="lg">
                    <h2 className="font-display text-xl font-semibold text-forest-500">Notification preferences</h2>
                    <div className="mt-5 grid sm:grid-cols-2 gap-3">
                      {['agent', 'system', 'reply', 'team', 'billing'].map((t) => (
                        <div key={t} className="rounded-md border border-mist-200 p-4">
                          <div className="font-medium text-forest-500 capitalize">{t}</div>
                          <div className="mt-3 space-y-1.5 text-sm text-mist-500">
                            <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-jade-500" /> Toast</label>
                            <label className="flex items-center gap-2"><input type="checkbox" defaultChecked className="accent-jade-500" /> Bell</label>
                            <label className="flex items-center gap-2"><input type="checkbox" className="accent-jade-500" /> Email</label>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}
                {section === 'security' && (
                  <Card padding="lg">
                    <h2 className="font-display text-xl font-semibold text-forest-500">Security</h2>
                    <div className="mt-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium text-forest-500">Two-factor authentication</div>
                          <div className="text-xs text-mist-400">Required for Owner role</div>
                        </div>
                        <Badge variant="success" size="md">Enabled</Badge>
                      </div>
                      <div className="flex items-center justify-between border-t border-mist-100 pt-4">
                        <div>
                          <div className="text-sm font-medium text-forest-500">Active sessions</div>
                          <div className="text-xs text-mist-400">2 devices · Bengaluru, Mumbai</div>
                        </div>
                        <Button size="sm" variant="ghost" onClick={() => toast.success('Other sessions signed out.')}>
                          Sign out others
                        </Button>
                      </div>
                    </div>
                  </Card>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
