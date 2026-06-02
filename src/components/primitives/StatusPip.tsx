import React from 'react'
import { cn } from '@/lib/cn'

type Tone = 'live' | 'success' | 'warn' | 'error' | 'idle' | 'info'

const COLOR: Record<Tone, string> = {
  live: 'bg-jade-500',
  success: 'bg-success-600',
  warn: 'bg-warn-600',
  error: 'bg-error-600',
  idle: 'bg-mist-500',
  info: 'bg-mist-400',
}

interface Props {
  tone: Tone
  pulse?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
}

const SIZE: Record<NonNullable<Props['size']>, string> = {
  xs: 'h-1.5 w-1.5',
  sm: 'h-2 w-2',
  md: 'h-2.5 w-2.5',
  lg: 'h-3 w-3',
}

export const StatusPip: React.FC<Props> = ({ tone, pulse, size = 'sm', className }) => (
  <span
    className={cn(
      'inline-block rounded-full flex-shrink-0',
      SIZE[size],
      COLOR[tone],
      pulse && 'animate-pulse',
      className,
    )}
  />
)
