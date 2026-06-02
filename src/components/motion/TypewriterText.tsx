import React from 'react'
import { useReducedMotion } from 'framer-motion'

interface Props {
  text: string
  charsPerSecond?: number
  delay?: number
  onDone?: () => void
  cursor?: boolean
  className?: string
}

export const TypewriterText: React.FC<Props> = ({
  text,
  charsPerSecond = 36,
  delay = 0,
  onDone,
  cursor = false,
  className,
}) => {
  const [shown, setShown] = React.useState('')
  const reduce = useReducedMotion()
  const doneRef = React.useRef(false)

  React.useEffect(() => {
    setShown('')
    doneRef.current = false
    if (reduce) {
      setShown(text)
      onDone?.()
      doneRef.current = true
      return
    }
    let i = 0
    let cancelled = false
    const start = () => {
      const tick = () => {
        if (cancelled) return
        i += Math.max(1, Math.round(charsPerSecond / 60))
        if (i >= text.length) {
          setShown(text)
          if (!doneRef.current) {
            doneRef.current = true
            onDone?.()
          }
          return
        }
        setShown(text.slice(0, i))
        rafId = requestAnimationFrame(tick)
      }
      let rafId = requestAnimationFrame(tick)
    }
    const to = setTimeout(start, delay)
    return () => {
      cancelled = true
      clearTimeout(to)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, charsPerSecond, delay, reduce])

  return (
    <span className={className}>
      {shown}
      {cursor && shown.length < text.length && (
        <span className="inline-block w-px h-[1em] -mb-[2px] bg-jade-500 align-middle animate-caret-blink ml-px" />
      )}
    </span>
  )
}
