import { formatDistanceToNow } from 'date-fns'

export const formatCurrency = (n: number, decimals = 2) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n)

export const formatCompact = (n: number) =>
  new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n)

export const formatNumber = (n: number) => new Intl.NumberFormat('en-US').format(n)

export const formatPercent = (n: number, decimals = 1) =>
  `${(n * 100).toFixed(decimals)}%`

export const formatDurationMin = (min: number) => {
  if (min < 60) return `${Math.round(min)} min`
  const h = Math.floor(min / 60)
  const m = Math.round(min % 60)
  return `${h}h ${m}m`
}

// Uses date-fns for correct edge-case handling (DST, leap seconds, future dates).
export const formatRelative = (iso: string) => {
  try {
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return ''
    const distance = formatDistanceToNow(d, { addSuffix: false })
    // Shorten verbose phrases for our tight UI
    return distance
      .replace('less than a minute', '<1m')
      .replace(/about /g, '')
      .replace(/over /g, '>')
      .replace(/almost /g, '~')
      .replace(' minutes', 'm')
      .replace(' minute', 'm')
      .replace(' hours', 'h')
      .replace(' hour', 'h')
      .replace(' days', 'd')
      .replace(' day', 'd')
      .replace(' months', 'mo')
      .replace(' month', 'mo')
      .replace(' years', 'y')
      .replace(' year', 'y')
      + ' ago'
  } catch {
    return ''
  }
}
