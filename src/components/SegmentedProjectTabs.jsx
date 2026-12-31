import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PROJECT_TABS } from '../data/portfolioData'

/**
 * Segmented tab bar using Emil Kowalski's duplicated-layer clip-path indicator.
 * Text color and ink pill transition in exact frame lockstep without layout shift.
 */
export function SegmentedProjectTabs({
  activeTab,
  onSelectTab,
  idPrefix = 'project',
  measureKey = null,
}) {
  const listRef = useRef(null)
  const buttonRefs = useRef({})
  const [clipInset, setClipInset] = useState('inset(0 66% 0 0 round 999px)')

  const measureActiveTab = useCallback(() => {
    const listEl = listRef.current
    const activeEl = buttonRefs.current[activeTab]
    if (!listEl || !activeEl) return

    const totalWidth = listEl.offsetWidth
    if (totalWidth === 0) return

    const left = activeEl.offsetLeft
    const right = Math.max(0, totalWidth - (left + activeEl.offsetWidth))
    setClipInset(`inset(0 ${right}px 0 ${left}px round 999px)`)
  }, [activeTab])

  useLayoutEffect(() => {
    measureActiveTab()
  }, [measureActiveTab, measureKey])

  useEffect(() => {
    const listEl = listRef.current
    if (!listEl) return undefined

    let ro
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => measureActiveTab())
      ro.observe(listEl)
    }

    window.addEventListener('resize', measureActiveTab)

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureActiveTab).catch(() => {})
    }

    return () => {
      if (ro) ro.disconnect()
      window.removeEventListener('resize', measureActiveTab)
    }
  }, [measureActiveTab])

  const handleKeyDown = (event, currentIndex) => {
    let nextIndex = null
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % PROJECT_TABS.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex =
        (currentIndex - 1 + PROJECT_TABS.length) % PROJECT_TABS.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = PROJECT_TABS.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const nextTab = PROJECT_TABS[nextIndex]
      onSelectTab(nextTab.id)
      buttonRefs.current[nextTab.id]?.focus()
    }
  }

  return (
    <div className="tabs-track">
      <div
        ref={listRef}
        className="tabs-list"
        role="tablist"
        aria-label="Secciones del proyecto"
      >
        {PROJECT_TABS.map((tab, index) => {
          const isSelected = tab.id === activeTab
          return (
            <button
              key={tab.id}
              ref={(node) => {
                buttonRefs.current[tab.id] = node
              }}
              id={`${idPrefix}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${idPrefix}-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              className="tab-btn"
              onClick={() => onSelectTab(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span className="tab-btn-index">{tab.index}</span>
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Synchronized ink-filled active layer clipped to the active tab bounds */}
      <div
        className="tabs-active-overlay"
        aria-hidden="true"
        style={{ clipPath: clipInset }}
      >
        {PROJECT_TABS.map((tab) => (
          <span key={tab.id} className="tab-btn-clone">
            <span className="tab-btn-index">{tab.index}</span>
            <span>{tab.label}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
