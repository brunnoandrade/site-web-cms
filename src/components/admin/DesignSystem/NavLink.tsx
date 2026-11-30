'use client'

import { usePathname } from 'next/navigation'
import { Link, useConfig } from '@payloadcms/ui'
import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

/**
 * "Design System" right after "Propriedades" in the admin navigation. Payload only lists
 * collections and globals in its groups, so the link is rendered after the last navigation links
 * and moved there; without that item (hidden from the user) it stays where it is.
 */
export const DesignSystemNavLink: React.FC = () => {
  const { config } = useConfig()
  const href = `${config.routes.admin}/design-system`
  const pathname = usePathname()
  const active = pathname === href
  // undefined until the navigation is looked up, so the link does not jump on screen.
  const [host, setHost] = useState<HTMLElement | null>()

  // Again on every page: Payload swaps the "Propriedades" element when it becomes the current one.
  useEffect(() => {
    let element: HTMLElement | null = null
    const frame = requestAnimationFrame(() => {
      const sibling = document.getElementById('nav-tenants')
      if (sibling) {
        element = document.createElement('div')
        element.style.display = 'contents'
        sibling.after(element)
      }
      setHost(element)
    })
    return () => {
      cancelAnimationFrame(frame)
      element?.remove()
    }
  }, [pathname])

  if (host === undefined) return null

  const link = (
    <Link
      aria-current={active ? 'page' : undefined}
      className="nav__link"
      href={href}
      id="nav-design-system"
      prefetch={false}
    >
      {active && <div className="nav__link-indicator" />}
      <span className="nav__link-label">Design System</span>
    </Link>
  )

  return host ? createPortal(link, host) : link
}
