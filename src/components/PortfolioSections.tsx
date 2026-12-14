import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import {
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Download,
  FolderGit2,
  Github,
  Globe,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  Send,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  ARCHITECTURE_DOMAINS,
  ARCHIVE_REPOS,
  CONTACT_LINKS,
  FLAGSHIP_PROJECTS,
  SECURITY_MODULES,
  type ProjectDossier,
} from '../data/portfolioData';
import { TraceLine } from './TraceLine';
import { TechMarquee } from './TechMarquee';
import { ConvergenceDiagram } from './ConvergenceDiagram';
import { MagneticWrap } from './MagneticButton';

interface PortfolioSectionsProps {
  activeSystem: string | null;
  onSelectSystem: (id: string) => void;
  onNavigate: (targetId: string, navKey?: 'work' | 'architecture' | 'security' | 'contact') => void;
}

type FilterOption = 'All' | 'Full-Stack' | 'Mobile' | 'Web' | 'Security';

export function PortfolioSections({
  activeSystem,
  onSelectSystem,
  onNavigate,
}: PortfolioSectionsProps) {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [showArchive, setShowArchive] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const allItems: ProjectDossier[] = showArchive
    ? [...FLAGSHIP_PROJECTS, ...ARCHIVE_REPOS]
    : FLAGSHIP_PROJECTS;

  const visibleProjects =
    filter === 'All'
      ? allItems
      : allItems.filter((item) => item.category === filter);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setFeedback({
        type: 'error',
        text: 'Please complete Name, Email, and Message before sending.',
      });
      return;
    }

    setSending(true);
    setFeedback(null);

    try {
      await emailjs.send(
        'service_stk0ztj',
        'template_e5wrwnb',
        {
          name,
          from_name: name,
          email,
          from_email: email,
          reply_to: email,
          address: formData.address.trim(),
          phone: formData.phone.trim(),
          message,
        },
        'YcJwrN5YTckjZ55kt'
      );
      setFeedback({
        type: 'success',
        text: 'Transmission delivered. Thank you for reaching out.',
      });
      setFormData({ name: '', email: '', address: '', phone: '', message: '' });
    } catch (err) {
      const msg =
        err && typeof err === 'object' && 'text' in err
          ? String((err as { text: string }).text)
          : 'Unable to send right now. You can email mhdnihadv@gmail.com directly.';
      setFeedback({ type: 'error', text: msg });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="portfolio-content">
      {/* SECTION 1: FLAGSHIP ENGINEERING DOSSIERS */}
      <section className="section-band" id="work" aria-labelledby="work-heading">
        <div className="section-header">
          <div>
            <span className="section-code">01 / FLAGSHIP SYSTEMS</span>
            <h2 className="section-heading" id="work-heading">
              Production &amp; Open-Source Dossiers
            </h2>
          </div>
          <p className="section-lead">
            Shipping cross-platform software, multi-tenant ERP &amp; fleet platforms, and
            security-hardened web systems at Fedaration Technologies and in open source.
          </p>
        </div>

        <div className="dossier-toolbar">
          <div className="filter-group" role="tablist" aria-label="Filter projects by domain">
            {(['All', 'Full-Stack', 'Mobile', 'Web', 'Security'] as FilterOption[]).map(
              (opt) => (
                <button
                  key={opt}
                  type="button"
                  role="tab"
                  aria-selected={filter === opt}
                  className={`filter-tab${filter === opt ? ' is-active' : ''}`}
                  onClick={() => {
                    setFilter(opt);
                    if (opt === 'Security') setShowArchive(true);
                  }}
                >
                  {opt}
                </button>
              )
            )}
          </div>

          <button
            type="button"
            className={`archive-toggle-btn${showArchive ? ' is-active' : ''}`}
            onClick={() => setShowArchive((prev) => !prev)}
          >
            <FolderGit2 size={14} />
            <span>{showArchive ? 'Showing Archive + Labs' : '+ Include Security & Web Archive'}</span>
          </button>
        </div>

        <div className="dossier-grid">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              id={`dossier-${project.id}`}
              className={`dossier-card${activeSystem === project.id ? ' is-selected' : ''}`}
              onMouseEnter={() => onSelectSystem(project.id)}
            >
              <div>
                <div className="dossier-top">
                  <span className="dossier-code">{project.code}</span>
                  <span className="dossier-status">● {project.status}</span>
                </div>

                {project.image && (
                  <div className="dossier-thumb" style={{ marginTop: 12 }}>
                    <img src={project.image} alt={`${project.title} preview`} />
                  </div>
                )}

                <h3 className="dossier-title" style={{ marginTop: 14 }}>
                  {project.title}
                </h3>
                <div className="dossier-stack-label">{project.stackTag}</div>

                <p className="dossier-summary" style={{ marginTop: 12 }}>
                  {project.summary}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <p className="dossier-arch-note">{project.architectureNote}</p>

                <div className="dossier-chips">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="dossier-actions" style={{ gap: 14, flexWrap: 'wrap' }}>
                  {project.liveUrl && (
                    <a
                      className="dossier-link"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      className="dossier-link"
                      style={{ color: project.liveUrl ? 'var(--text-muted)' : undefined }}
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>{project.liveUrl ? 'GitHub' : 'View Repository'}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <TraceLine label="02 / ARCHITECTURE" />

      {/* SECTION 2: SYSTEMS ARCHITECTURE */}
      <section className="section-band" id="architecture" aria-labelledby="arch-heading">
        <div className="section-header">
          <div>
            <span className="section-code">02 / ENGINEERING ARCHITECTURE</span>
            <h2 className="section-heading" id="arch-heading">
              Systems Built Beyond the Demo Stage
            </h2>
          </div>
          <p className="section-lead">
            Clean data models, deterministic state, and security boundaries woven from database
            migrations up to native UI layers.
          </p>
        </div>

        <div className="arch-grid">
          {ARCHITECTURE_DOMAINS.map((domain) => (
            <article key={domain.code} className="arch-card">
              <div className="arch-card-head">
                <span>{domain.code}</span>
                <Layers size={15} />
              </div>
              <div>
                <h3 className="arch-title">{domain.title}</h3>
                <p className="arch-subtitle" style={{ marginTop: 6 }}>
                  {domain.subtitle}
                </p>
              </div>
              <p className="arch-desc">{domain.description}</p>
              <ul className="arch-list">
                {domain.capabilities.map((cap) => (
                  <li key={cap}>
                    <CheckCircle2 size={14} className="arch-list-icon" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <TechMarquee />
      </section>

      <TraceLine label="03 / SECURITY" />

      {/* SECTION 3: CYBERSECURITY PRACTICE */}
      <section className="section-band" id="security" aria-labelledby="security-heading">
        <div className="section-header">
          <div>
            <span className="section-code">03 / SECURITY POSTURE &amp; RESEARCH</span>
            <h2 className="section-heading" id="security-heading">
              Breaking Systems to Harden Them
            </h2>
          </div>
          <p className="section-lead">
            Defensive-first product engineering backed by VAPT assessments, SOC log analysis, and
            automated code &amp; secret protection workflows.
          </p>
        </div>

        <div className="security-grid">
          <div className="security-cards">
            {SECURITY_MODULES.map((mod) => (
              <article key={mod.code} className="security-card">
                <div className="security-card-head">
                  <span className="dossier-code">{mod.code}</span>
                  <ShieldCheck size={16} style={{ color: 'var(--beacon-bright)' }} />
                </div>
                <h3 className="arch-title">{mod.title}</h3>
                <p className="arch-subtitle" style={{ margin: '6px 0 12px' }}>
                  {mod.scope}
                </p>
                <ul className="arch-list">
                  {mod.controls.map((ctrl) => (
                    <li key={ctrl}>
                      <CheckCircle2 size={14} className="arch-list-icon" />
                      <span>{ctrl}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <aside className="security-terminal" aria-label="Security verification checklist">
            <div className="terminal-bar">
              <div className="terminal-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>SECURITY_AUDIT_PROTOCOL</span>
              <Terminal size={13} />
            </div>
            <div className="terminal-body">
              <div className="term-line">
                <span className="term-prompt">$</span>
                <span>audit --scope "owasp,rbac,secrets,supply-chain"</span>
              </div>
              <div className="term-line">
                <span className="term-ok">[PASS]</span>
                <span>URL &amp; DOM sink sanitization enforced across render paths</span>
              </div>
              <div className="term-line">
                <span className="term-ok">[PASS]</span>
                <span>Multi-tenant PostgreSQL &amp; JWT role-boundary isolation</span>
              </div>
              <div className="term-line">
                <span className="term-ok">[PASS]</span>
                <span>Automated secret scanning &amp; dependency advisory audits</span>
              </div>
              <div className="term-line">
                <span className="term-ok">[PASS]</span>
                <span>Strict CSP, HSTS &amp; CORS origin allowlists configured</span>
              </div>
              <div className="term-line" style={{ marginTop: 6, color: '#a99ec7' }}>
                <span className="term-prompt">&gt;</span>
                <span>Build better. Break smarter. Secure deeper.</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <TraceLine label="04 / FEDARATION" />

      {/* SECTION 4: ABOUT & FOUNDER PROFILE */}
      <section className="section-band" id="about" aria-labelledby="about-heading">
        <div className="about-grid">
          <div className="about-frame">
            <img src="./images/about_profile.png" alt="MHD NIHAD" />
          </div>

          <div className="about-body">
            <div>
              <span className="section-code">04 / OPERATOR DOSSIER</span>
              <h2 className="section-heading" id="about-heading">
                MHD NIHAD — Founder, Fedaration Technologies
              </h2>
            </div>

            <p className="about-copy">
              I am a cybersecurity researcher, full-stack software engineer, and Flutter developer
              driven by building resilient software that works beyond the demo stage. As Founder of{' '}
              <strong>Fedaration Technologies</strong>, I architect business-critical retail ERP,
              transit fleet telemetry, and hospitality platforms while researching offensive and
              defensive security practices.
            </p>

            <ConvergenceDiagram />

            <div className="about-meta-row">
              <div className="about-stat">
                <span className="about-stat-label">Primary Stack</span>
                <span className="about-stat-value">TS · NestJS · Flutter · Django</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-label">Security Focus</span>
                <span className="about-stat-value">VAPT · OWASP · SOC</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-label">Venture</span>
                <span className="about-stat-value">Fedaration Technologies</span>
              </div>
            </div>

            <div className="about-cta-row">
              <a
                className="submit-btn"
                style={{ textDecoration: 'none' }}
                href={CONTACT_LINKS.cvPath}
                download={CONTACT_LINKS.cvDownloadName}
              >
                <Download size={15} />
                <span>Download CV</span>
              </a>
              <a
                className="archive-toggle-btn"
                style={{ textDecoration: 'none', padding: '10px 16px' }}
                href={CONTACT_LINKS.fedaration}
                target="_blank"
                rel="noreferrer"
              >
                <Globe size={14} />
                <span>fedaration.in</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <TraceLine label="05 / CONNECT" />

      {/* SECTION 5: CONTACT TRANSMISSION */}
      <section className="section-band" id="contact" aria-labelledby="contact-heading">
        <div className="section-header">
          <div>
            <span className="section-code">05 / DIRECT CHANNEL</span>
            <h2 className="section-heading" id="contact-heading">
              Initiate a Conversation
            </h2>
          </div>
          <p className="section-lead">
            Available for full-stack product engineering, security assessments, and architectural
            collaborations.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-channels">
            <a className="channel-card" href={`mailto:${CONTACT_LINKS.email}`}>
              <div className="channel-meta">
                <span className="channel-icon">
                  <Mail size={16} />
                </span>
                <div>
                  <span className="channel-label">Direct Email</span>
                  <span className="channel-value">{CONTACT_LINKS.email}</span>
                </div>
              </div>
              <ArrowUpRight size={16} style={{ color: 'var(--text-dim)' }} />
            </a>

            <a
              className="channel-card"
              href={CONTACT_LINKS.github}
              target="_blank"
              rel="noreferrer"
            >
              <div className="channel-meta">
                <span className="channel-icon">
                  <Github size={16} />
                </span>
                <div>
                  <span className="channel-label">GitHub</span>
                  <span className="channel-value">@MohammedNihadv</span>
                </div>
              </div>
              <ArrowUpRight size={16} style={{ color: 'var(--text-dim)' }} />
            </a>

            <a
              className="channel-card"
              href={CONTACT_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <div className="channel-meta">
                <span className="channel-icon">
                  <Linkedin size={16} />
                </span>
                <div>
                  <span className="channel-label">LinkedIn</span>
                  <span className="channel-value">MHD NIHAD V</span>
                </div>
              </div>
              <ArrowUpRight size={16} style={{ color: 'var(--text-dim)' }} />
            </a>

            <a
              className="channel-card"
              href={CONTACT_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <div className="channel-meta">
                <span className="channel-icon">
                  <Instagram size={16} />
                </span>
                <div>
                  <span className="channel-label">Instagram</span>
                  <span className="channel-value">@_nihaaaaad</span>
                </div>
              </div>
              <ArrowUpRight size={16} style={{ color: 'var(--text-dim)' }} />
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-grid-2">
              <div className="field-group">
                <label htmlFor="contact-name">Your Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="field-group">
                <label htmlFor="contact-email">Your Email *</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="field-group">
                <label htmlFor="contact-address">Organization / Location</label>
                <input
                  id="contact-address"
                  type="text"
                  placeholder="Company or City"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
              <div className="field-group">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="Optional"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="contact-message">Message *</label>
              <textarea
                id="contact-message"
                rows={5}
                required
                placeholder="Share project scope, security inquiry, or collaboration details..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`form-feedback ${feedback.type === 'success' ? 'is-success' : 'is-error'}`}
              >
                <span>{feedback.text}</span>
              </div>
            )}

            <MagneticWrap>
              <button type="submit" className="submit-btn" disabled={sending}>
                <Send size={14} />
                <span>{sending ? 'Sending...' : 'Send Message'}</span>
              </button>
            </MagneticWrap>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <img src="./assets/plates/brand-mark.png" alt="" />
            <span>© 2026 MHD NIHAD · Fedaration Technologies. Built with React &amp; Three.js.</span>
          </div>
          <div className="footer-links">
            <a
              href="./"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('work', 'work');
              }}
            >
              Work
            </a>
            <a
              href="./"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('architecture', 'architecture');
              }}
            >
              Architecture
            </a>
            <a
              href="./"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('security', 'security');
              }}
            >
              Security
            </a>
            <a
              href="./"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact', 'contact');
              }}
            >
              Contact
            </a>
            <a
              className="back-top-btn"
              href="./"
              aria-label="Scroll back to top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
            >
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
