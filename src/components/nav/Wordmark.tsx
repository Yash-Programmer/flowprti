import React from 'react'
import { cn } from '@/lib/cn'

interface Props {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  tone?: 'oxblood' | 'cream'
}

export const Wordmark: React.FC<Props> = ({ className, size = 'md', tone = 'oxblood' }) => (
  <span
    className={cn(
      'font-display font-semibold tracking-tight inline-flex items-center gap-1.5 select-none',
      tone === 'oxblood' ? 'text-forest-500' : 'text-mist-100',
      size === 'sm' && 'text-sm',
      size === 'md' && 'text-base',
      size === 'lg' && 'text-lg',
      className,
    )}
  >
    <span
      className={cn(
        'inline-block h-2.5 w-2.5 rounded-[2px] rotate-45',
        tone === 'oxblood' ? 'bg-jade-500' : 'bg-jade-500',
      )}
      aria-hidden
    />
    <span>Agentic Relationship OS</span>
  </span>
)
