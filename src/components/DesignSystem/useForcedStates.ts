import { useEffect } from 'react'

import { mirrorRule } from '@/lib/designSystem/forcedStates'

/** Adds to the page the copies of the hover, pressed and focus rules (see forcedStates.ts). */
export const useForcedStates = () => {
  useEffect(() => {
    const copies = Array.from(document.styleSheets).flatMap((sheet) => {
      try {
        return Array.from(sheet.cssRules, (rule) => mirrorRule(rule as never)).filter(Boolean)
      } catch {
        // A stylesheet of another origin cannot be read.
        return []
      }
    })
    const style = document.createElement('style')
    style.textContent = copies.join('\n')
    document.head.appendChild(style)
    return () => style.remove()
  }, [])
}
