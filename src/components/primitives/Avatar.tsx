import React from 'react'
import { cn } from '@/lib/cn'

interface AvatarProps {
  name: string
  size?: 24 | 32 | 40 | 56
  className?: string
}

const SIZE: Record<24 | 32 | 40 | 56, string> = {
  24: 'h-6 w-6 text-[0.6875rem]',
  32: 'h-8 w-8 text-xs',
  40: 'h-10 w-10 text-sm',
  56: 'h-14 w-14 text-base',
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() ?? '')
    .join('')
}

export const Avatar: React.FC<AvatarProps> = ({ name, size = 32, className }) => (
  <span
    className={cn(
      'inline-flex items-center justify-center rounded-full bg-mist-300 font-display font-semibold text-forest-500 select-none',
      SIZE[size],
      className,
    )}
    title={name}
  >
    {initials(name)}
  </span>
)
