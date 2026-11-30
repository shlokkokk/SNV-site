'use client'

import { useEffect, useState } from 'react'
import { ADMISSIONS, evaluate, msToNextISTMidnight, formatLongDate } from '@/lib/admissions'
import type { AdmState } from '@/lib/admissions'

/**
 * Server-safe default: only the parts that never change over time.
 * The relative label ("Opens tomorrow") is filled in after mount, so there is no hydration mismatch.
 */
const longDate = formatLongDate(ADMISSIONS.openDate)
const STATIC: AdmState & { ready: boolean } = {
  status: 'open',
  visible: true,
  daysToOpen: 0,
  relative: '',
  longDate,
  line1: ADMISSIONS.title,
  line2: `from ${longDate}`,
  phoneDisplay: ADMISSIONS.phoneDisplay,
  telHref: `tel:${ADMISSIONS.phoneE164}`,
  a11y: `Admissions open from ${longDate}. Call ${ADMISSIONS.phoneDisplay}.`,
  ready: false,
}

export function useAdmissions() {
  const [state, setState] = useState(STATIC)

  useEffect(() => {
    let timer = 0
    const refresh = () => {
      setState({ ...evaluate(), ready: true })
      window.clearTimeout(timer)
      timer = window.setTimeout(refresh, msToNextISTMidnight())
    }
    refresh()
    const onVis = () => {
      if (!document.hidden) refresh()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return state
}
