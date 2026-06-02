import React from 'react'
import { cn } from '@/lib/cn'

export const Skeleton: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...rest
}) => (
  <div
    className={cn(
      'rounded-sm bg-gradient-to-r from-mist-200 via-mist-100 to-mist-200 bg-[length:200%_100%] animate-shimmer',
      className,
    )}
    {...rest}
  />
)
