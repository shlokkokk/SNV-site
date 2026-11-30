/**
 * Single source of truth for the admissions notice.
 * Every surface (hero morph, call tag, edge tab, marquee, aria labels) reads from here.
 * To run a new campaign, change openDate (and optionally endDate). Nothing else.
 */
export const ADMISSIONS = {
  school: 'Shree Narayan Vidhyalay',
  title: 'ADMISSIONS OPEN',
  openDate: '2026-12-01', // YYYY-MM-DD, India time, inclusive
  endDate: null as string | null, // e.g. '2027-03-31'. The notice disappears the day after. null = never
  phoneDisplay: '95375 75959',
  phoneE164: '+919537575959',
} as const

export type AdmStatus = 'upcoming' | 'open' | 'ended'

export type AdmState = {
  status: AdmStatus
  visible: boolean
  daysToOpen: number // negative once open
  relative: string // 'Opens tomorrow' | 'Opens in 12 days' | 'Open from today' | 'Now open'
  longDate: string // '1st December 2026'
  line1: string // 'ADMISSIONS OPEN'
  line2: string // 'from 1st December 2026'
  phoneDisplay: string
  telHref: string // 'tel:+919537575959'
  a11y: string // one sentence for screen readers
}

const TZ = 'Asia/Kolkata'

/** 'YYYY-MM-DD' for the given instant, as seen in India. */
export function ymdIST(d: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d)
}

function dayNumber(ymd: string): number {
  const [y, m, d] = ymd.split('-').map(Number)
  return Math.round(Date.UTC(y, m - 1, d) / 86400000)
}

export function ordinal(n: number): string {
  const v = n % 100
  if (v >= 11 && v <= 13) return `${n}th`
  switch (n % 10) {
    case 1:
      return `${n}st`
    case 2:
      return `${n}nd`
    case 3:
      return `${n}rd`
    default:
      return `${n}th`
  }
}

/** '2026-12-01' -> '1st December 2026' */
export function formatLongDate(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number)
  const month = new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, d))
  )
  return `${ordinal(d)} ${month} ${y}`
}

/** Dev-only time travel: add ?admNow=2026-12-01 to the URL. Never active in production builds. */
export function getNow(): Date {
  if (process.env.NODE_ENV !== 'production' && typeof window !== 'undefined') {
    const q = new URLSearchParams(window.location.search).get('admNow')
    if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return new Date(`${q}T12:00:00+05:30`)
  }
  return new Date()
}

export function evaluate(now: Date = getNow()): AdmState {
  const today = dayNumber(ymdIST(now))
  const open = dayNumber(ADMISSIONS.openDate)
  const end = ADMISSIONS.endDate ? dayNumber(ADMISSIONS.endDate) : null
  const daysToOpen = open - today

  let status: AdmStatus = 'open'
  if (end !== null && today > end) status = 'ended'
  else if (daysToOpen > 0) status = 'upcoming'

  let relative = 'Now open'
  let line2 = 'Academic Year 2027–28'

  if (status === 'upcoming') {
    if (daysToOpen === 1) {
      relative = 'Opens tomorrow'
      line2 = 'Opens Tomorrow'
    } else {
      relative = `Opens in ${daysToOpen} days`
      line2 = `Opens in ${daysToOpen} Days`
    }
  } else if (daysToOpen === 0) {
    relative = 'Open from today'
    line2 = 'Open From Today'
  } else {
    relative = 'Now open'
    line2 = 'Academic Year 2027–28'
  }

  const longDate = formatLongDate(ADMISSIONS.openDate)
  return {
    status,
    visible: status !== 'ended',
    daysToOpen,
    relative,
    longDate,
    line1: ADMISSIONS.title,
    line2,
    phoneDisplay: ADMISSIONS.phoneDisplay,
    telHref: `tel:${ADMISSIONS.phoneE164}`,
    a11y: `Admissions open. Call ${ADMISSIONS.phoneDisplay}.`,
  }
}

/** Milliseconds until 00:00:01 India time, so the page can refresh its labels at midnight. */
export function msToNextISTMidnight(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0)
  const secs = get('hour') * 3600 + get('minute') * 60 + get('second')
  return (86400 - secs) * 1000 + 1000
}
