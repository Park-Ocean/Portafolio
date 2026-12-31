import { useEffect, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react'
import { PROJECT_TABS, PROJECTS } from '../data/portfolioData'
import { ProjectDetailContent } from './ProjectDetailContent'
import { RevealSection } from './RevealSection'
import { SegmentedProjectTabs } from './SegmentedProjectTabs'

const TAB_ORDER = PROJECT_TABS.map((tab) => tab.id)

export function ProjectsSection() {
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id)
  const [activeTab, setActiveTab] = useState('resumen')
  const [motionKind, setMotionKind] = useState('project')
  const [expanded, setExpanded] = useState(false)

  const expandTriggerRef = useRef(null)
  const closeButtonRef = useRef(null)
  const detailWindowRef = useRef(null)

  const selectedIndex = PROJECTS.findIndex((p) => p.id === selectedId)
  const selectedProject = PROJECTS[selectedIndex] ?? PROJECTS[0]

  const handleSelectProject = (projectId, { scrollToDetail = false } = {}) => {
    if (projectId !== selectedId) {
      setSelectedId(projectId)
      setActiveTab('resumen')
      setMotionKind('project')
    }
    if (scrollToDetail && window.innerWidth <= 980) {
      detailWindowRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }

  const handleSelectTab = (nextTabId) => {
    if (nextTabId === activeTab) return
    const currentIdx = TAB_ORDER.indexOf(activeTab)
    const nextIdx = TAB_ORDER.indexOf(nextTabId)
    setMotionKind(nextIdx >= currentIdx ? 'forward' : 'backward')
    setActiveTab(nextTabId)
  }

  const handleStepProject = (delta) => {
    const nextIndex =
      (selectedIndex + delta + PROJECTS.length) % PROJECTS.length
    handleSelectProject(PROJECTS[nextIndex].id)
  }

  useEffect(() => {
    if (!expanded) return undefined

    const triggerEl = expandTriggerRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setExpanded(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      triggerEl?.focus()
    }
  }, [expanded])

  return (
    <section
      id="proyectos"
      className="editorial-section"
      aria-labelledby="proyectos-title"
    >
      <div className="chapter-header">
        <span className="chapter-folio">CAPÍTULO 03</span>
        <div className="chapter-heading-wrap">
          <h2 id="proyectos-title" className="chapter-title">
            Proyectos seleccionados
          </h2>
          <p className="chapter-subtitle">
            Selecciona una ficha del índice izquierdo para abrir su lectura
            completa a la derecha e inspeccionar el resumen, la problemática y
            las decisiones de arquitectura.
          </p>
        </div>
      </div>

      <RevealSection>
        <div className="projects-workbench">
          {/* Left column: Selectable project list */}
          <div className="project-list-column">
            <div className="project-list-caption">
              <span>Índice de casos</span>
              <span>0{PROJECTS.length} obras</span>
            </div>

            {PROJECTS.map((project) => {
              const isActive = project.id === selectedProject.id
              return (
                <button
                  key={project.id}
                  type="button"
                  aria-pressed={isActive}
                  data-active={isActive ? 'true' : 'false'}
                  className="glass-surface project-selector-card"
                  onClick={() =>
                    handleSelectProject(project.id, { scrollToDetail: true })
                  }
                >
                  <div className="selector-meta-row">
                    <span className="selector-numeral">
                      N.º {project.numeral}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <div className="selector-title-row">
                    <span className="selector-title">{project.title}</span>
                    <ChevronRight
                      size={18}
                      strokeWidth={1.6}
                      className="selector-chevron"
                    />
                  </div>

                  <p className="selector-subtitle">{project.shortTag}</p>

                  <div className="selector-mini-stack" aria-hidden="true">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="selector-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right column: Large expandable glass detail window with top 3 tabs */}
          <article
            ref={detailWindowRef}
            className="glass-window project-detail-window"
            aria-label={`Detalle de ${selectedProject.title}`}
          >
            <div className="detail-top-bar">
              <SegmentedProjectTabs
                activeTab={activeTab}
                onSelectTab={handleSelectTab}
                idPrefix="inline-project"
              />

              <button
                ref={expandTriggerRef}
                type="button"
                className="expand-btn"
                onClick={() => setExpanded(true)}
                aria-label={`Ampliar ventana del proyecto ${selectedProject.title}`}
              >
                <Maximize2 size={14} strokeWidth={1.7} />
                <span>Ampliar</span>
              </button>
            </div>

            <ProjectDetailContent
              project={selectedProject}
              totalCount={PROJECTS.length}
              activeTab={activeTab}
              motionKind={motionKind}
              idPrefix="inline-project"
            />
          </article>
        </div>
      </RevealSection>

      {/* Focused full-window Apple-glass reader modal */}
      <div
        className="modal-backdrop"
        data-open={expanded ? 'true' : 'false'}
        aria-hidden={!expanded}
        onClick={(event) => {
          if (event.target === event.currentTarget) setExpanded(false)
        }}
      >
        <div
          className="modal-reader"
          role="dialog"
          aria-modal="true"
          aria-label={`Lectura ampliada de ${selectedProject.title}`}
        >
          <div className="detail-top-bar">
            <SegmentedProjectTabs
              activeTab={activeTab}
              onSelectTab={handleSelectTab}
              idPrefix="modal-project"
              measureKey={expanded}
            />

            <button
              ref={closeButtonRef}
              type="button"
              className="expand-btn"
              onClick={() => setExpanded(false)}
              aria-label="Cerrar lectura ampliada"
            >
              <X size={15} strokeWidth={1.8} />
              <span>Cerrar</span>
            </button>
          </div>

          <div className="modal-body-scroll">
            <ProjectDetailContent
              project={selectedProject}
              totalCount={PROJECTS.length}
              activeTab={activeTab}
              motionKind={motionKind}
              idPrefix="modal-project"
            />
          </div>

          <div className="modal-footer-bar">
            <span className="colophon-kicker">
              {selectedProject.numeral} / 0{PROJECTS.length} ·{' '}
              {selectedProject.title}
            </span>

            <div className="modal-project-switcher">
              <button
                type="button"
                className="modal-switch-btn"
                onClick={() => handleStepProject(-1)}
              >
                <ChevronLeft size={14} strokeWidth={1.8} />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                className="modal-switch-btn"
                onClick={() => handleStepProject(1)}
              >
                <span>Siguiente</span>
                <ChevronRight size={14} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
