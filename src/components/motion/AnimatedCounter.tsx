import React from 'react'
import { motion, useMotionValue, useTransform, animate, useReducedMotion } from 'framer-motion'

interface AnimatedCounterProps {
  from?: number
  to: number
  duration?: number
  format?: (n: number) => string
  className?: string
  delay?: number
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  from = 0,
  to,
  duration = 0.9,
  format = (n) => Math.round(n).toLocaleString('en-US'),
  className,
  delay = 0,
}) => {
  const reduce = useReducedMotion()
  const m = useMotionValue(reduce ? to : from)
  const display = useTransform(m, format)

  React.useEffect(() => {
    if (reduce) {
      m.set(to)
      return
    }
    const controls = animate(m, to, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
    })
    return controls.stop
  }, [to, duration, delay, m, reduce])

  return <motion.span className={className}>{display}</motion.span>
}
