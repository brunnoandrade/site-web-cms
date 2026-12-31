'use client'

import React, { useEffect, useRef, useState } from 'react'

import { cn } from '@/utilities/ui'

/**
 * Video of the section over its last frame: on its screen size (`phone` below 1024px), without
 * "reduce motion", it loops muted while in view; out of view it goes back to the start. The file is
 * only requested the first time it is seen. Otherwise the image stays.
 */
export const VideoStepsMedia: React.FC<{
  video: string | null
  className?: string
  poster: React.ReactNode
  phone?: boolean
}> = ({ video, className, poster, phone = false }) => {
  const stage = useRef<HTMLDivElement>(null)
  const player = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const [armed, setArmed] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const node = stage.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.35) setVisible(true)
        else if (!entry.isIntersecting) setVisible(false)
      },
      { threshold: [0, 0.35] },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const screen = window.matchMedia(phone ? '(max-width: 1023.98px)' : '(min-width: 1024px)')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      const element = player.current
      if (visible && screen.matches && !motion.matches) {
        setArmed(true)
        element?.play().catch(() => undefined)
      } else if (element) {
        element.pause()
        element.currentTime = 0
        setPlaying(false)
      }
    }
    update()
    screen.addEventListener('change', update)
    motion.addEventListener('change', update)
    return () => {
      screen.removeEventListener('change', update)
      motion.removeEventListener('change', update)
    }
  }, [visible, armed, phone])

  return (
    <div className={className} ref={stage}>
      <div className={cn('absolute inset-0', playing && 'invisible')}>{poster}</div>
      {video && (
        <video
          aria-hidden
          className={cn(
            'absolute inset-0 size-full object-cover',
            phone ? 'lg:hidden' : 'max-lg:hidden',
            !playing && 'opacity-0',
          )}
          loop
          muted
          onPlaying={() => setPlaying(true)}
          playsInline
          preload="none"
          ref={player}
          src={armed ? video : undefined}
          tabIndex={-1}
        />
      )}
    </div>
  )
}
