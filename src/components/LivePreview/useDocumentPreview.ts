'use client'

import { isLivePreviewEvent, mergeData, ready } from '@payloadcms/live-preview'
import { useEffect, useRef, useState } from 'react'

import { relayRequest } from '@/lib/livePreviewRelay'

/**
 * Follows the admin form of one document in the live preview. Unlike `useLivePreview`, it ignores
 * messages of other collections: the same screen holds the page, the header and the footer, and the
 * admin edits one of them at a time.
 */
export function useDocumentPreview<T extends { id: number | string }>(
  collection: 'footer' | 'header' | 'pages' | 'posts',
  initialData: T,
  serverURL: string,
): T {
  const [data, setData] = useState(initialData)
  // Changes compound over the last merged document; only the answer to the latest one is applied.
  const latest = useRef(initialData)
  const sequence = useRef(0)

  useEffect(() => {
    latest.current = initialData

    const onMessage = async (event: MessageEvent) => {
      if (!isLivePreviewEvent(event, serverURL) || event.data.collectionSlug !== collection) return
      const current = ++sequence.current
      const merged = await mergeData<T>({
        collectionSlug: collection,
        depth: 2,
        incomingData: event.data.data,
        initialData: latest.current,
        locale: event.data.locale,
        requestHandler: relayRequest,
        serverURL,
      }).catch(() => null)
      // An error answer has no id: keep what is on screen.
      if (current !== sequence.current || !merged?.id) return
      latest.current = merged
      setData(merged)
    }

    window.addEventListener('message', onMessage)
    ready({ serverURL })
    return () => window.removeEventListener('message', onMessage)
  }, [collection, initialData, serverURL])

  return data
}
