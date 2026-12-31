import { useEffect, useRef, useState } from 'react'

/**
 * Reveals a container once as it enters the viewport (marketing/editorial reveal).
 * Never re-hides on scroll-up so the interface never fights the reader.
 */
export function RevealSection({ children, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -56px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal-container ${className}`.trim()}
      data-visible={visible ? 'true' : 'false'}
    >
      {children}
    </div>
  )
}
