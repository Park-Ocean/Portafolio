import { useEffect, useRef, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Camera,
  Check,
  Copy,
  Cpu,
  Database,
  Layers,
  Mail,
  Menu,
  Sparkles,
  X,
} from 'lucide-react'
import './App.css'
import { BackgroundVideo } from './components/BackgroundVideo'
import { GitHubIcon, LinkedInIcon } from './components/BrandIcons'
import { ProjectsSection } from './components/ProjectsSection'
import { RevealSection } from './components/RevealSection'
import {
  ABOUT,
  NAV_ITEMS,
  PROFILE,
  TECHNOLOGIES,
} from './data/portfolioData'

const TECH_ICONS = [Sparkles, Cpu, Layers, Database]

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const copyTimerRef = useRef(null)

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter(Boolean)

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id)
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email)
      setCopiedEmail(true)
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false)
      }, 2400)
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`
    }
  }

  return (
    <div className="page-shell">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      {/* GPU-isolated looping video backdrop for Apple-glass refraction */}
      <BackgroundVideo src="/bg-loop.mp4" />

      {/* Floating Apple-Glass Navigation Header */}
      <header className="site-header">
        <nav className="nav-bar" aria-label="Navegación principal">
          <a
            href="#inicio"
            className="brand-mark"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="brand-name">{PROFILE.name}</span>
            <span className="brand-tag">AI &amp; Software</span>
          </a>

          <ul className="nav-links">
            {NAV_ITEMS.filter((item) => item.id !== 'inicio').map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="nav-link"
                  data-active={activeSection === item.id ? 'true' : 'false'}
                  aria-current={
                    activeSection === item.id ? 'location' : undefined
                  }
                >
                  <span className="nav-link-num">{item.numeral}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <a href="#contacto" className="nav-cta">
            <span>Hablemos</span>
            <ArrowUpRight size={14} strokeWidth={1.8} />
          </a>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? (
              <X size={18} strokeWidth={1.8} />
            ) : (
              <Menu size={18} strokeWidth={1.8} />
            )}
          </button>
        </nav>

        <div
          className="glass-window mobile-nav-drawer"
          data-open={mobileMenuOpen ? 'true' : 'false'}
          aria-hidden={!mobileMenuOpen}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-link"
              data-active={activeSection === item.id ? 'true' : 'false'}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="nav-link-num">{item.numeral}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </header>

      <main id="contenido" className="editorial-main">
        {/* ================================================================
            PORTADA / HERO
            ================================================================ */}
        <section
          id="inicio"
          className="editorial-section editorial-section--hero"
          aria-label="Portada"
        >
          <div className="hero-masthead hero-anim-masthead">
            <span>{PROFILE.edition}</span>
            <span>{PROFILE.coordinates}</span>
          </div>

          <div className="hero-grid">
            <div className="glass-window hero-cover-card">
              <p className="hero-eyebrow hero-anim-masthead">
                {PROFILE.role} · {PROFILE.institution}
              </p>

              <h1 className="hero-display hero-anim-lead">
                {PROFILE.headlineLead} <em>{PROFILE.headlineItalic}</em>
              </h1>

              <p className="hero-summary hero-anim-summary">
                {PROFILE.heroSummary}
              </p>

              <div className="hero-actions hero-anim-actions">
                <a href="#proyectos" className="btn-primary">
                  <span>Explorar proyectos</span>
                  <ArrowDownRight size={16} strokeWidth={1.8} />
                </a>

                <a href="#contacto" className="btn-glass">
                  <span>Iniciar conversación</span>
                </a>

                <div className="hero-social-row">
                  <a
                    href={PROFILE.contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-chip"
                    aria-label="GitHub de Bastian Apablaza"
                  >
                    <GitHubIcon size={18} />
                  </a>
                  <a
                    href={PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-chip"
                    aria-label="LinkedIn de Bastian Apablaza"
                  >
                    <LinkedInIcon size={18} />
                  </a>
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="icon-chip"
                    aria-label="Enviar correo a Bastian Apablaza"
                  >
                    <Mail size={18} strokeWidth={1.7} />
                  </a>
                </div>
              </div>
            </div>

            <aside
              className="glass-surface hero-colophon hero-anim-colophon"
              aria-label="Ficha de perfil"
            >
              <div className="colophon-top">
                <span className="colophon-kicker">Ficha editorial</span>
                <span className="colophon-monogram">B.A.</span>
              </div>

              <dl className="colophon-list">
                {PROFILE.colophonSpecs.map((spec) => (
                  <div key={spec.label} className="colophon-row">
                    <dt className="colophon-label">{spec.label}</dt>
                    <dd className="colophon-value">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        {/* ================================================================
            CAPÍTULO 01 — SOBRE MÍ (Descripción propia separada)
            ================================================================ */}
        <section
          id="perfil"
          className="editorial-section"
          aria-labelledby="perfil-title"
        >
          <div className="chapter-header">
            <span className="chapter-folio">{ABOUT.chapter}</span>
            <div className="chapter-heading-wrap">
              <h2 id="perfil-title" className="chapter-title">
                {ABOUT.title}
              </h2>
              <p className="chapter-subtitle">{ABOUT.subtitle}</p>
            </div>
          </div>

          <RevealSection>
            <div className="about-layout">
              <div className="about-spread">
                <article className="glass-surface about-narrative">
                  <blockquote className="editorial-pullquote">
                    “{ABOUT.leadQuote}”
                  </blockquote>

                  <div className="about-paragraphs">
                    {ABOUT.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                    ))}
                  </div>
                </article>

                <figure className="glass-surface about-portrait-card">
                  <div
                    className={`portrait-frame ${ABOUT.portrait.imageUrl ? 'portrait-frame--has-image' : ''}`.trim()}
                  >
                    {ABOUT.portrait.imageUrl ? (
                      <img
                        src={ABOUT.portrait.imageUrl}
                        alt={ABOUT.portrait.alt}
                        className="portrait-img"
                      />
                    ) : (
                      <div className="portrait-placeholder">
                        <span
                          className="portrait-placeholder-badge"
                          aria-hidden="true"
                        >
                          <Camera size={22} strokeWidth={1.6} />
                        </span>
                        <span className="portrait-placeholder-title">
                          Retrato editorial
                        </span>
                        <span className="portrait-placeholder-hint">
                          {ABOUT.portrait.placeholderHint}
                        </span>
                      </div>
                    )}
                  </div>

                  <figcaption className="portrait-caption-bar">
                    <span className="portrait-folio">
                      {ABOUT.portrait.folio}
                    </span>
                    <span className="portrait-caption">
                      {ABOUT.portrait.caption}
                    </span>
                  </figcaption>
                </figure>
              </div>

              <div className="about-pillars-grid">
                {ABOUT.pillars.map((pillar) => (
                  <article
                    key={pillar.index}
                    className="glass-surface pillar-card"
                  >
                    <span className="pillar-numeral">{pillar.index}</span>
                    <div>
                      <h3 className="pillar-title">{pillar.title}</h3>
                      <p className="pillar-desc">{pillar.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </RevealSection>
        </section>

        {/* ================================================================
            CAPÍTULO 02 — TECNOLOGÍAS & ENFOQUE IA (Separada)
            ================================================================ */}
        <section
          id="tecnologias"
          className="editorial-section"
          aria-labelledby="tecnologias-title"
        >
          <div className="chapter-header">
            <span className="chapter-folio">{TECHNOLOGIES.chapter}</span>
            <div className="chapter-heading-wrap">
              <h2 id="tecnologias-title" className="chapter-title">
                {TECHNOLOGIES.title}
              </h2>
              <p className="chapter-subtitle">{TECHNOLOGIES.subtitle}</p>
            </div>
          </div>

          <RevealSection>
            <div className="tech-grid">
              {TECHNOLOGIES.groups.map((group, idx) => {
                const Icon = TECH_ICONS[idx % TECH_ICONS.length]
                return (
                  <article key={group.index} className="glass-surface tech-card">
                    <div className="tech-card-head">
                      <div>
                        <span className="tech-index">ÁREA {group.index}</span>
                        <h3 className="tech-name">{group.name}</h3>
                      </div>
                      <span className="tech-icon-wrap" aria-hidden="true">
                        <Icon size={18} strokeWidth={1.7} />
                      </span>
                    </div>

                    <p className="tech-summary">{group.summary}</p>

                    <ul className="tech-pill-list">
                      {group.items.map((tech) => (
                        <li key={tech} className="spec-pill">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </article>
                )
              })}
            </div>
          </RevealSection>
        </section>

        {/* ================================================================
            CAPÍTULO 03 — PROYECTOS (Master-Detail Glass + 3 Tabs)
            ================================================================ */}
        <ProjectsSection />

        {/* ================================================================
            CAPÍTULO 04 — CONTACTO
            ================================================================ */}
        <section
          id="contacto"
          className="editorial-section"
          aria-labelledby="contacto-title"
        >
          <div className="chapter-header">
            <span className="chapter-folio">CAPÍTULO 04</span>
            <div className="chapter-heading-wrap">
              <h2 id="contacto-title" className="chapter-title">
                Contacto
              </h2>
              <p className="chapter-subtitle">
                Abierto a conversar sobre proyectos de desarrollo web, productos
                con IA y colaboraciones técnicas.
              </p>
            </div>
          </div>

          <RevealSection>
            <div className="glass-window contact-card">
              <div>
                <h3 className="contact-lead">
                  Construyamos software que se sienta{' '}
                  <em>claro, rápido y duradero.</em>
                </h3>
                <p className="contact-copy">
                  Disponible para proyectos desde {PROFILE.location} (modalidad
                  remota o híbrida). Escríbeme directamente por correo o revisa
                  mi trabajo reciente en GitHub y LinkedIn.
                </p>
              </div>

              <div className="contact-channels">
                <div className="channel-row">
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="channel-left"
                  >
                    <span className="channel-icon" aria-hidden="true">
                      <Mail size={17} strokeWidth={1.7} />
                    </span>
                    <div>
                      <span className="channel-label">Correo electrónico</span>
                      <span className="channel-value">
                        {PROFILE.contact.email}
                      </span>
                    </div>
                  </a>

                  <button
                    type="button"
                    className="copy-inline-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copiar dirección de correo"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={13} strokeWidth={2} />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} strokeWidth={1.8} />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="channel-row"
                >
                  <span className="channel-left">
                    <span className="channel-icon" aria-hidden="true">
                      <GitHubIcon size={17} />
                    </span>
                    <span>
                      <span className="channel-label">GitHub</span>
                      <span className="channel-value">
                        {PROFILE.contact.githubHandle}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight size={16} strokeWidth={1.7} />
                </a>

                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="channel-row"
                >
                  <span className="channel-left">
                    <span className="channel-icon" aria-hidden="true">
                      <LinkedInIcon size={17} />
                    </span>
                    <span>
                      <span className="channel-label">LinkedIn</span>
                      <span className="channel-value">
                        {PROFILE.contact.linkedinHandle}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight size={16} strokeWidth={1.7} />
                </a>
              </div>
            </div>
          </RevealSection>
        </section>
      </main>

      {/* Fast copy confirmation toast */}
      <div
        className="copy-toast"
        role="status"
        aria-live="polite"
        data-visible={copiedEmail ? 'true' : 'false'}
      >
        <Check size={15} strokeWidth={2.2} />
        <span>Correo copiado al portapapeles</span>
      </div>
    </div>
  )
}
