import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Download, Moon, Sun } from 'lucide-react';
import { VaultDomeCanvas } from './components/VaultDomeCanvas';
import { PortfolioSections } from './components/PortfolioSections';
import { MagneticWrap } from './components/MagneticButton';
import { SignalWaveform } from './components/SignalWaveform';
import { HudScrollIndex } from './components/HudScrollIndex';
import { usePortfolioMotion } from './hooks/usePortfolioMotion';

interface TelemetryItem {
  id: string;
  code: string;
  name: string;
  meta: string;
}

interface DomeNodeItem {
  id: string;
  regionClass: string;
  label: string;
}

const TELEMETRY_ITEMS: TelemetryItem[] = [
  { id: 'euphony', code: 'SYS-01', name: 'EUPHONY', meta: 'FLUTTER · ACTIVE' },
  { id: 'fedaration-erp', code: 'SYS-02', name: 'FEDARATION ERP', meta: 'NESTJS · ACTIVE' },
  { id: 'dotbus', code: 'SYS-03', name: 'DOTBUS', meta: 'DJANGO · ACTIVE' },
  { id: 'retreat-hms', code: 'SYS-04', name: 'RETREAT HMS', meta: 'NODEJS · ACTIVE' },
];

const DOME_NODES: DomeNodeItem[] = [
  { id: 'euphony', regionClass: 'region-node-euphony', label: 'Euphony' },
  { id: 'fedaration-erp', regionClass: 'region-node-erp', label: 'Fedaration ERP' },
  { id: 'dotbus', regionClass: 'region-node-dotbus', label: 'DotBus' },
  { id: 'retreat-hms', regionClass: 'region-node-retreat', label: 'Retreat HMS' },
  { id: 'leafdoctor', regionClass: 'region-node-leafdoctor', label: 'LeafDoctor' },
  { id: 'brightify', regionClass: 'region-node-brightify', label: 'Brightify' },
];

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });
  const [activeSystem, setActiveSystem] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<'work' | 'architecture' | 'security' | 'contact'>('work');

  usePortfolioMotion(rootRef);

  const scrollToTarget = (targetId: string, navKey?: 'work' | 'architecture' | 'security' | 'contact') => {
    if (navKey) setActiveNav(navKey);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const handleSelectSystem = (id: string, scroll = false) => {
    setActiveSystem(id);
    if (scroll) {
      setActiveNav('work');
      const el = document.getElementById(`dossier-${id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  return (
    <div ref={rootRef}>
      <HudScrollIndex theme={theme} />
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" />
      </div>
      <header className="hero-stage" id="home" data-phase="full">
        <div className="hero-topbar-bg" aria-hidden="true" />

        <figure className="region-vault-dome" data-region="vault-dome">
          <img
            className="vault-dome-plate"
            src="./assets/plates/vault-dome.png"
            alt="Topological violet crystalline wireframe dome horizon"
            fetchPriority="high"
          />
          <VaultDomeCanvas theme={theme} activeSystem={activeSystem} />
        </figure>

        <figure className="region-brand-mark" data-region="brand-mark">
          <img
            className="brand-mark-plate"
            src="./assets/plates/brand-mark.png"
            alt="MHD NIHAD isometric geometric monogram"
            fetchPriority="high"
          />
        </figure>

        <a
          className="region-brand-wordmark"
          data-region="brand-wordmark"
          href="./"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget('home');
          }}
        >
          MHD NIHAD
        </a>

        <nav className="region-nav-links" data-region="nav-links" aria-label="Primary navigation">
          <a
            className={`nav-item-link${activeNav === 'work' ? ' is-active' : ''}`}
            href="./"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('work', 'work');
            }}
          >
            Work
          </a>
          <a
            className={`nav-item-link${activeNav === 'architecture' ? ' is-active' : ''}`}
            href="./"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('architecture', 'architecture');
            }}
          >
            Architecture
          </a>
          <a
            className={`nav-item-link${activeNav === 'security' ? ' is-active' : ''}`}
            href="./"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('security', 'security');
            }}
          >
            Security
          </a>
          <a
            className={`nav-item-link${activeNav === 'contact' ? ' is-active' : ''}`}
            href="./"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('contact', 'contact');
            }}
          >
            Contact
          </a>
        </nav>

        <div className="region-theme-toggle" data-region="theme-toggle">
          <button
            type="button"
            className="theme-pill-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <span className="theme-pill-knob" />
            <span className="theme-pill-icon">
              {theme === 'dark' ? <Moon size={12} strokeWidth={2} /> : <Sun size={12} strokeWidth={2} />}
            </span>
          </button>
        </div>

        <div className="region-hero-title" data-region="hero-title">
          <h1 className="hero-title-heading">MHD NIHAD</h1>
        </div>

        <div className="region-hero-subtitle" data-region="hero-subtitle">
          <p className="hero-subtitle-copy">Security-First Systems &amp; Product Engineering</p>
        </div>

        <div className="region-hero-bio" data-region="hero-bio">
          <p className="hero-bio-copy">
            Cybersecurity Researcher · Full-Stack Engineer · Founder, Fedaration Technologies
          </p>
        </div>

        <aside className="telemetry-rail-group" aria-label="Active systems telemetry">
          {TELEMETRY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              data-region={`sys-0${idx + 1}`}
              className={`telemetry-card region-sys-0${idx + 1}${activeSystem === item.id ? ' is-highlighted' : ''}`}
              onClick={() => handleSelectSystem(item.id, true)}
            >
              <div className="sys-top-row">
                <span>{item.code}</span>
                <span className="sys-status-pill">
                  <span className="sys-dot" /> ACTIVE
                </span>
              </div>
              <div className="sys-name">{item.name}</div>
              <div className="sys-meta">{item.meta}</div>
            </button>
          ))}
        </aside>

        <div className="hero-nodes-group" aria-label="Interactive vault topology nodes">
          {DOME_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              data-region={`node-${node.id === 'fedaration-erp' ? 'erp' : node.id === 'retreat-hms' ? 'retreat' : node.id}`}
              className={`vault-node-pill ${node.regionClass}${activeSystem === node.id ? ' is-active' : ''}`}
              onClick={() => handleSelectSystem(node.id, true)}
            >
              <span className="node-beacon" />
              <span className="node-label-badge">
                <span className="node-status-dot" />
                <span>{node.label}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="hero-cta-group">
          <div className="region-cta-explore" data-region="cta-explore">
            <MagneticWrap className="magnetic-fill">
              <a
                className="cta-btn cta-btn-primary"
                href="./"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('work', 'work');
                }}
              >
                <span>Explore Systems</span>
                <ChevronRight size={14} strokeWidth={2.4} />
              </a>
            </MagneticWrap>
          </div>

          <div className="region-cta-cv" data-region="cta-cv">
            <MagneticWrap className="magnetic-fill">
              <a className="cta-btn cta-btn-secondary" href="./images/cv.jpg" download="Mohammed_Nihad_CV.jpg">
                <Download size={14} strokeWidth={2} />
                <span>Download CV</span>
              </a>
            </MagneticWrap>
          </div>
        </div>

        <a
          className="dossier-peek-card region-dossier-peek-1"
          data-region="dossier-peek-1"
          href="./"
          onClick={(e) => {
            e.preventDefault();
            handleSelectSystem('euphony', true);
          }}
        >
          <span>PROJECT DOSSIER</span>
          <span className="peek-badge">EUPHONY</span>
        </a>
        <a
          className="dossier-peek-card region-dossier-peek-2"
          data-region="dossier-peek-2"
          href="./"
          onClick={(e) => {
            e.preventDefault();
            handleSelectSystem('fedaration-erp', true);
          }}
        >
          <span>PROJECT DOSSIER</span>
          <span className="peek-badge">FEDARATION ERP</span>
        </a>
        <a
          className="dossier-peek-card region-dossier-peek-3"
          data-region="dossier-peek-3"
          href="./"
          onClick={(e) => {
            e.preventDefault();
            handleSelectSystem('dotbus', true);
          }}
        >
          <span>PROJECT DOSSIER</span>
          <span className="peek-badge">DOTBUS</span>
        </a>
      </header>

      <main>
        <SignalWaveform />
        <PortfolioSections
          activeSystem={activeSystem}
          onSelectSystem={(id) => setActiveSystem(id)}
          onNavigate={scrollToTarget}
        />
      </main>
    </div>
  );
}
