import { ArrowUpRight, Globe, Lock } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV']

export function ProjectDetailContent({
  project,
  totalCount,
  activeTab,
  motionKind,
  idPrefix = 'project',
}) {
  const tabContent = project.tabs[activeTab]

  return (
    <>
      <div className="detail-header">
        <div className="detail-meta-strip">
          <span className="detail-folio">
            PROYECTO {project.numeral} / 0{totalCount} · {project.year} ·{' '}
            {project.status}
          </span>

          <div className="detail-links">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="detail-link-pill detail-link-pill--primary"
              >
                <Globe size={13} strokeWidth={1.7} />
                <span>Ver demo</span>
                <ArrowUpRight size={13} strokeWidth={1.7} />
              </a>
            )}

            {project.repoPrivate ? (
              <span
                className="detail-link-pill detail-link-pill--private"
                title="Repositorio privado en GitHub"
              >
                <Lock size={12} strokeWidth={1.7} />
                <span>Repo privado · {project.domainNote}</span>
              </span>
            ) : (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="detail-link-pill"
              >
                <GitHubIcon size={13} />
                <span>GitHub</span>
                <ArrowUpRight size={13} strokeWidth={1.7} />
              </a>
            )}
          </div>
        </div>

        <div className="detail-title-group">
          <h3 className="detail-project-title">{project.title}</h3>
          <span className="detail-role">{project.role}</span>
        </div>
      </div>

      <div className="detail-panel-viewport">
        <div
          key={`${project.id}-${activeTab}`}
          id={`${idPrefix}-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`${idPrefix}-tab-${activeTab}`}
          className="tab-panel-content"
          data-motion={motionKind}
        >
          <span className="panel-eyebrow">{tabContent.eyebrow}</span>
          <h4 className="panel-heading">{tabContent.heading}</h4>
          <p className="panel-copy">{tabContent.intro}</p>

          {activeTab === 'resumen' && (
            <>
              <p className="panel-copy">{tabContent.body}</p>

              <div className="highlights-table">
                {tabContent.highlights.map((item) => (
                  <div key={item.label} className="highlight-row">
                    <span className="highlight-label">{item.label}</span>
                    <span className="highlight-value">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="panel-stack-section">
                <span className="panel-stack-label">
                  Stack utilizado en el proyecto
                </span>
                <ul className="tech-pill-list">
                  {project.stack.map((tech) => (
                    <li key={tech} className="spec-pill">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {activeTab === 'problematica' && (
            <ol className="problem-list">
              {tabContent.points.map((point, index) => (
                <li key={point.title} className="problem-item">
                  <span className="problem-roman">
                    {ROMAN_NUMERALS[index] ?? index + 1}
                  </span>
                  <div>
                    <p className="problem-title">{point.title}</p>
                    <p className="problem-detail">{point.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}

          {activeTab === 'decisiones' && (
            <div className="decisions-grid">
              {tabContent.decisions.map((item, index) => (
                <article key={item.title} className="decision-card">
                  <span className="decision-num">
                    DECISIÓN 0{index + 1}
                  </span>
                  <h5 className="decision-title">{item.title}</h5>
                  <p className="decision-rationale">{item.rationale}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
