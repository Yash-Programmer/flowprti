import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface Props {
  children: React.ReactNode
  y?: number
  delay?: number
  className?: string
}

export const RevealOnScroll: React.FC<Props> = ({ children, y = 16, delay = 0, className }) => {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
