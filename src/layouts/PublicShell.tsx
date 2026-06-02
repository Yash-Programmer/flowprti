import React from 'react'
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Wordmark } from '@/components/nav/Wordmark'
import { Button } from '@/components/primitives/Button'
import { cn } from '@/lib/cn'

export const PublicShell: React.FC = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  // All public pages use the green editorial shell
  const isPublic = pathname === '/' || pathname === '/manifesto' || pathname === '/pricing' || pathname === '/trust' || pathname === '/investors' || pathname === '/onboard'

  if (isPublic) {
    // Light editorial shell · grey · green · teal · forest
    return (
      <div className="min-h-screen bg-mist-100 text-mist-600 flex flex-col">
        <header className="sticky top-0 z-40 h-14 border-b border-mist-200 bg-mist-100/85 backdrop-blur-md">
          <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6">
            <NavLink to="/" className="flex items-center group">
              <span className="font-display font-semibold tracking-tight text-forest-500 inline-flex items-center gap-2 select-none">
                <span
                  className="inline-block h-2 w-2 rounded-[1px] rotate-45 bg-jade-500"
                  aria-hidden
                />
                <span>Agentic Relationship OS</span>
              </span>
            </NavLink>
            <nav className="hidden md:flex items-center gap-8 text-sm">
              {[
                ['Manifesto', '/manifesto'],
                ['Pricing', '/pricing'],
                ['Trust', '/trust'],
                ['Investors', '/investors'],
              ].map(([label, href]) => (
                <NavLink
                  key={href}
                  to={href}
                  className="text-mist-500 hover:text-forest-500 transition-colors"
                >
                  {label}
                </NavLink>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => navigate('/onboard')}
              className="inline-flex items-center gap-1.5 rounded-full bg-jade-500 hover:bg-forest-500 text-white px-4 h-9 text-sm transition-colors"
            >
              Launch demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        <main className="flex-1">
          <Outlet />
        </main>

        <footer className="bg-forest-500 text-mint-50 mt-0">
          <div className="mx-auto max-w-[1280px] px-6 py-16">
            <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-end mb-16">
              <div>
                <span className="font-display font-semibold tracking-tight text-mist-50 inline-flex items-center gap-2 text-lg">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-[2px] rotate-45 bg-mint-500"
                    aria-hidden
                  />
                  <span>Agentic Relationship OS</span>
                </span>
                <p className="mt-4 font-display text-3xl lg:text-4xl text-mist-50 leading-tight max-w-[26ch] tracking-tight">
                  The System of Execution for relationship-driven B2B.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/onboard')}
                className="inline-flex items-center gap-2 rounded-full bg-mint-500 text-forest-900 px-6 h-12 text-sm font-medium hover:bg-mint-300 transition-colors"
              >
                Launch the demo
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-10 gap-y-8 border-t border-jade-700/50 pt-12">
              {[
                {
                  h: 'Product',
                  l: [
                    ['Landing', '/'],
                    ['Manifesto', '/manifesto'],
                    ['Pricing', '/pricing'],
                  ] as [string, string][],
                },
                {
                  h: 'Company',
                  l: [
                    ['About', '#'],
                    ['Investors', '/investors'],
                    ['Careers', '#'],
                  ] as [string, string][],
                },
                {
                  h: 'Trust',
                  l: [
                    ['Trust & compliance', '/trust'],
                    ['DPDP · GDPR · CAN-SPAM', '/trust'],
                    ['Source policy', '/app/sources'],
                  ] as [string, string][],
                },
                {
                  h: 'Contact',
                  l: [
                    ['hello@agentic-relationship-os.com', '#'],
                    ['security@agentic-relationship-os.com', '#'],
                    ['investors@agentic-relationship-os.com', '#'],
                  ] as [string, string][],
                },
              ].map((col) => (
                <div key={col.h}>
                  <div className="text-[0.6875rem] uppercase tracking-[0.12em] text-mint-300 mb-3 font-medium">
                    {col.h}
                  </div>
                  <ul className="space-y-2 text-sm text-mint-50/80">
                    {col.l.map(([label, href]) => (
                      <li key={label}>
                        {href === '#' ? (
                          <span className="text-mint-300/70">{label}</span>
                        ) : (
                          <NavLink
                            to={href}
                            className="hover:text-mint-50 transition-colors"
                          >
                            {label}
                          </NavLink>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-12 pt-6 border-t border-jade-700/50 flex flex-wrap items-center justify-between text-xs text-mint-300 gap-4">
              <span>© 2026 Agentic Relationship OS · All rights reserved.</span>
              <span className="font-mono">v3.0 · made in India</span>
            </div>
          </div>
        </footer>
      </div>
    )
  }

  // Default light shell for other public pages
  return (
    <div className="min-h-screen bg-mist-100 text-forest-500 flex flex-col">
      <header className="sticky top-0 z-40 h-14 border-b border-mist-200 bg-mist-100/95 backdrop-blur">
        <div className="mx-auto flex h-full max-w-container-default items-center justify-between px-6">
          <NavLink to="/" className="flex items-center">
            <Wordmark />
          </NavLink>
          <nav className="hidden md:flex items-center gap-7 text-sm">
            <NavLink
              to="/manifesto"
              className={({ isActive }) =>
                cn(
                  'text-mist-500 hover:text-forest-500 transition-colors',
                  isActive && 'text-forest-500 font-medium',
                )
              }
            >
              Manifesto
            </NavLink>
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                cn(
                  'text-mist-500 hover:text-forest-500 transition-colors',
                  isActive && 'text-forest-500 font-medium',
                )
              }
            >
              Pricing
            </NavLink>
          </nav>
          <Button size="sm" onClick={() => navigate('/onboard')}>
            Launch the demo
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-mist-200 bg-mist-100 mt-24">
        <div className="mx-auto grid max-w-container-default grid-cols-2 gap-10 px-6 py-12 md:grid-cols-4">
          {[
            {
              h: 'Product',
              l: [['Landing', '/'], ['Manifesto', '/manifesto'], ['Pricing', '/pricing']] as [string, string][],
            },
            {
              h: 'Company',
              l: [['About', '#'], ['Investors', '/investors'], ['Careers', '#']] as [string, string][],
            },
            {
              h: 'Trust',
              l: [['Trust & compliance', '/trust'], ['DPDP', '/trust'], ['GDPR', '/trust'], ['Source policy', '/app/sources']] as [string, string][],
            },
            {
              h: 'Contact',
              l: [['hello@agentic-relationship-os.com', '#']] as [string, string][],
            },
          ].map((col) => (
            <div key={col.h}>
              <div className="text-micro uppercase tracking-[0.08em] text-mist-400 mb-3">
                {col.h}
              </div>
              <ul className="space-y-2 text-sm text-mist-500">
                {col.l.map(([label, href]) => (
                  <li key={label}>
                    {href === '#' ? (
                      <span className="text-mist-400">{label}</span>
                    ) : (
                      <NavLink to={href} className="hover:text-forest-500 transition-colors">
                        {label}
                      </NavLink>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-mist-100 px-6 py-5">
          <div className="mx-auto max-w-container-default text-xs text-mist-400 flex items-center justify-between">
            <span>© 2026 Agentic Relationship OS · System of Execution</span>
            <span>Made in India</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
