import React from 'react'
import { cn } from '@/lib/cn'

type Variant = 'neutral' | 'primary' | 'success' | 'warn' | 'error' | 'dark'
type Size = 'sm' | 'md'

const VARIANT: Record<Variant, string> = {
  neutral: 'bg-mist-200 text-mist-500',
  primary: 'bg-jade-50 text-forest-500',
  success: 'bg-success-100 text-success-600',
  warn: 'bg-warn-100 text-warn-600',
  error: 'bg-error-100 text-error-600',
  dark: 'bg-forest-500 text-mist-50',
}

const SIZE: Record<Size, string> = {
  sm: 'text-[0.6875rem] tracking-[0.04em] px-2 py-0.5',
  md: 'text-xs px-2.5 py-1',
}

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: Variant
  size?: Size
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  size = 'sm',
  className,
  children,
  ...rest
}) => (
  <span
    className={cn(
      'inline-flex items-center gap-1 rounded-full font-medium leading-none',
      VARIANT[variant],
      SIZE[size],
      className,
    )}
    {...rest}
  >
    {children}
  </span>
)

interface StatusPillProps {
  status: 'live' | 'draft' | 'complete' | 'setup' | 'active'
  className?: string
}

export const StatusPill: React.FC<StatusPillProps> = ({ status, className }) => {
  const map = {
    live: { v: 'primary' as const, label: 'Live' },
    draft: { v: 'neutral' as const, label: 'Draft' },
    complete: { v: 'success' as const, label: 'Complete' },
    setup: { v: 'warn' as const, label: 'Setup' },
    active: { v: 'success' as const, label: 'Active' },
  }[status]
  return (
    <Badge variant={map.v} size="sm" className={cn('uppercase', className)}>
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          status === 'live' && 'bg-jade-500 animate-pulse',
          status === 'draft' && 'bg-mist-400',
          status === 'complete' && 'bg-success-600',
          status === 'setup' && 'bg-warn-600',
          status === 'active' && 'bg-success-600',
        )}
      />
      {map.label}
    </Badge>
  )
}

interface ConfidenceBadgeProps {
  score: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({
  score,
  size = 'sm',
  className,
}) => {
  const tone = score >= 0.85 ? 'success' : score >= 0.7 ? 'warn' : 'error'
  const letter = tone === 'success' ? 'H' : tone === 'warn' ? 'M' : 'L'
  const srLabel = tone === 'success' ? 'High confidence' : tone === 'warn' ? 'Medium confidence' : 'Low confidence'
  const dot =
    tone === 'success' ? 'bg-success-600' : tone === 'warn' ? 'bg-warn-600' : 'bg-error-600'
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-mono tabular-nums',
        tone === 'success' && 'bg-success-100 text-success-600',
        tone === 'warn' && 'bg-warn-100 text-warn-600',
        tone === 'error' && 'bg-error-100 text-error-600',
        size === 'sm' && 'text-xs px-2 py-0.5',
        size === 'md' && 'text-xs px-2.5 py-1',
        size === 'lg' && 'text-sm px-3 py-1.5',
        className,
      )}
      title={`${srLabel} · ${score.toFixed(2)}`}
    >
      <span className={cn('h-2 w-2 rounded-full', dot)} aria-hidden />
      <span aria-hidden className="font-semibold">{letter}</span>
      <span aria-hidden>·</span>
      {score.toFixed(2)}
      <span className="sr-only">{srLabel}, score {score.toFixed(2)}</span>
    </span>
  )
}
