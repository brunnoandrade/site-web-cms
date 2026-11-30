import { useTenantSelection } from '@payloadcms/plugin-multi-tenant/client'
import { useRouteTransition } from '@payloadcms/ui'
import { useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'

/**
 * Keeps the open design system and the property selector of the sidebar together: opening one
 * selects its property there, and choosing another property there opens that one (clearing the
 * selector goes back to the list).
 *
 * Returns whether the selector points to another property, which is about to be opened.
 */
export const useFollowTenantSelector = (tenantID: number | string, listURL: `/${string}`) => {
  const { options, selectedTenantID, setTenant } = useTenantSelection()
  const router = useRouter()
  const { startRouteTransition } = useRouteTransition()
  // Until the selector shows this page's property, a different value is not a choice of the user.
  const inSync = useRef(false)

  useEffect(() => {
    const same = String(selectedTenantID) === String(tenantID)

    if (!inSync.current) {
      if (same) {
        inSync.current = true
        return
      }
      // The selector only accepts the value of one of its options, with the same type.
      const option = options.find((item) => String(item.value) === String(tenantID))
      if (option) setTenant({ id: option.value, refresh: false })
      return
    }

    if (same) return
    const url = selectedTenantID ? `${listURL}?propriedade=${selectedTenantID}` : listURL
    startRouteTransition(() => router.replace(url))
  }, [listURL, options, router, selectedTenantID, setTenant, startRouteTransition, tenantID])

  return Boolean(selectedTenantID) && String(selectedTenantID) !== String(tenantID)
}
