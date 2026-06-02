// Thin wrapper around react-hot-toast that caps the visible stack at 4.

import toast, { type Toast } from 'react-hot-toast'

const MAX_VISIBLE = 4
const queue: string[] = [] // toast ids in age order

function track(id: string) {
  queue.push(id)
  if (queue.length > MAX_VISIBLE) {
    const oldest = queue.shift()
    if (oldest) toast.dismiss(oldest)
  }
}

export const cappedToast = {
  success(message: string, opts?: Partial<Toast>) {
    const id = toast.success(message, opts)
    track(id)
    return id
  },
  error(message: string, opts?: Partial<Toast>) {
    const id = toast.error(message, opts)
    track(id)
    return id
  },
  info(message: string, opts?: Partial<Toast>) {
    const id = toast(message, opts)
    track(id)
    return id
  },
  custom(message: string, opts?: Partial<Toast>) {
    const id = toast(message, opts)
    track(id)
    return id
  },
  dismiss(id?: string) {
    toast.dismiss(id)
    if (id) {
      const idx = queue.indexOf(id)
      if (idx >= 0) queue.splice(idx, 1)
    } else {
      queue.length = 0
    }
  },
}
