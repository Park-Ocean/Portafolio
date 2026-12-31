import { useEffect, useRef, useState } from 'react'

/**
 * Hardware-accelerated looping background video optimized for glassmorphic UI:
 * - Isolated on its own compositor layer (`contain: strict` + `translateZ(0)`)
 * - Pauses automatically when the tab is hidden to save GPU/battery
 * - Respects `prefers-reduced-motion: reduce` by holding a static first frame
 * - Fades in smoothly on `canplay` to avoid an abrupt black frame flash
 */
export function BackgroundVideo({ src }) {
  const videoRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncPlayback = () => {
      if (document.hidden || mediaQuery.matches) {
        video.pause()
        return
      }
      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {})
      }
    }

    if (video.readyState >= 2) {
      setReady(true)
    }

    syncPlayback()

    document.addEventListener('visibilitychange', syncPlayback)
    mediaQuery.addEventListener('change', syncPlayback)

    return () => {
      document.removeEventListener('visibilitychange', syncPlayback)
      mediaQuery.removeEventListener('change', syncPlayback)
    }
  }, [])

  return (
    <div className="editorial-backdrop" aria-hidden="true">
      <video
        ref={videoRef}
        className="backdrop-video"
        data-ready={ready ? 'true' : 'false'}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        onCanPlay={() => setReady(true)}
      />
      <div className="backdrop-veil" />
      <div className="backdrop-grain" />
    </div>
  )
}
