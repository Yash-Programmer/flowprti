// Tiny background-task scheduler. Periodic + delayed + key-framed.
// Auto-pauses periodic tasks when the document tab is hidden.

type Cancel = () => void

interface Periodic {
  intervalMs: number
  jitterMs: number
  taskFn: () => void
  timerId?: number
  active: boolean
}

class Scheduler {
  private periodics = new Set<Periodic>()
  private oneshots = new Set<number>()
  private keyframes = new Set<{ cancel: () => void }>()
  private hidden = false

  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.onVisibility)
      this.hidden = document.hidden
    }
  }

  private onVisibility = () => {
    const wasHidden = this.hidden
    this.hidden = document.hidden
    if (wasHidden && !this.hidden) {
      // Resume periodics
      for (const p of this.periodics) {
        if (p.active && p.timerId === undefined) {
          this.queuePeriodic(p)
        }
      }
    }
    if (!wasHidden && this.hidden) {
      // Pause periodics — cancel pending timers
      for (const p of this.periodics) {
        if (p.timerId !== undefined) {
          window.clearTimeout(p.timerId)
          p.timerId = undefined
        }
      }
    }
  }

  private queuePeriodic(p: Periodic) {
    const jitter = p.jitterMs ? (Math.random() - 0.5) * 2 * p.jitterMs : 0
    const delay = Math.max(120, p.intervalMs + jitter)
    p.timerId = window.setTimeout(() => {
      p.timerId = undefined
      if (!p.active) return
      try {
        p.taskFn()
      } catch (e) {
        console.warn('[scheduler] periodic task threw', e)
      }
      if (p.active && !this.hidden) {
        this.queuePeriodic(p)
      }
    }, delay)
  }

  schedulePeriodic(intervalMs: number, taskFn: () => void, jitterMs = 0): Cancel {
    const p: Periodic = { intervalMs, jitterMs, taskFn, active: true }
    this.periodics.add(p)
    if (!this.hidden) this.queuePeriodic(p)
    return () => {
      p.active = false
      if (p.timerId !== undefined) {
        window.clearTimeout(p.timerId)
        p.timerId = undefined
      }
      this.periodics.delete(p)
    }
  }

  scheduleOnce(delayMs: number, taskFn: () => void): Cancel {
    const t = window.setTimeout(() => {
      this.oneshots.delete(t)
      try {
        taskFn()
      } catch (e) {
        console.warn('[scheduler] one-shot task threw', e)
      }
    }, delayMs)
    this.oneshots.add(t)
    return () => {
      window.clearTimeout(t)
      this.oneshots.delete(t)
    }
  }

  runKeyframed(events: { delayMs: number; fn: () => void }[]): Cancel {
    const timers: number[] = []
    for (const e of events) {
      const t = window.setTimeout(() => {
        try {
          e.fn()
        } catch (err) {
          console.warn('[scheduler] keyframe threw', err)
        }
      }, e.delayMs)
      timers.push(t)
    }
    const entry = {
      cancel: () => {
        timers.forEach((t) => window.clearTimeout(t))
      },
    }
    this.keyframes.add(entry)
    return () => {
      entry.cancel()
      this.keyframes.delete(entry)
    }
  }

  cancelAll(): void {
    for (const p of this.periodics) {
      p.active = false
      if (p.timerId !== undefined) {
        window.clearTimeout(p.timerId)
      }
    }
    this.periodics.clear()
    this.oneshots.forEach((t) => window.clearTimeout(t))
    this.oneshots.clear()
    this.keyframes.forEach((k) => k.cancel())
    this.keyframes.clear()
  }
}

export const scheduler = new Scheduler()
