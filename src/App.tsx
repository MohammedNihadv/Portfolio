import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Download, Moon, Sun } from 'lucide-react';
import { VaultDomeCanvas } from './components/VaultDomeCanvas';
import { PortfolioSections } from './components/PortfolioSections';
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

  usePortfolioMotion(rootRef);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const handleSelectSystem = (id: string, scroll = false) => {
    setActiveSystem(id);
    if (scroll) {
      const el = document.getElementById(`dossier-${id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  return (
    <div ref={rootRef}>
      <header className="hero-stage" id="home" data-phase="full">
        <div className="hero-topbar-bg" aria-hidden="true" />

        <figure className="region-vault-dome" data-region="vault-dome">
          <img
            className="vault-dome-plate"
            src="./assets/plates/vault-dome.png"
            alt="Topological violet crystalline wireframe dome horizon"
          />
          <VaultDomeCanvas theme={theme} activeSystem={activeSystem} />
        </figure>

        <figure className="region-brand-mark" data-region="brand-mark">
          <img
            className="brand-mark-plate"
            src="./assets/plates/brand-mark.png"
            alt="MHD NIHAD isometric geometric monogram"
          />
        </figure>

        <a className="region-brand-wordmark" data-region="brand-wordmark" href="#home">
          MHD NIHAD
        </a>

        <nav className="region-nav-links" data-region="nav-links" aria-label="Primary navigation">
          <a className="nav-item-link is-active" href="#work">
            Work
          </a>
          <a className="nav-item-link" href="#architecture">
            Architecture
          </a>
          <a className="nav-item-link" href="#security">
            Security
          </a>
          <a className="nav-item-link" href="#contact">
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
            <a className="cta-btn cta-btn-primary" href="#work">
              <span>Explore Systems</span>
              <ChevronRight size={14} strokeWidth={2.4} />
            </a>
          </div>

          <div className="region-cta-cv" data-region="cta-cv">
            <a className="cta-btn cta-btn-secondary" href="./images/cv.jpg" download="Mohammed_Nihad_CV.jpg">
              <Download size={14} strokeWidth={2} />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        <a className="dossier-peek-card region-dossier-peek-1" data-region="dossier-peek-1" href="#dossier-euphony">
          <span>PROJECT DOSSIER</span>
          <span className="peek-badge">EUPHONY</span>
        </a>
        <a className="dossier-peek-card region-dossier-peek-2" data-region="dossier-peek-2" href="#dossier-fedaration-erp">
          <span>PROJECT DOSSIER</span>
          <span className="peek-badge">FEDARATION ERP</span>
        </a>
        <a className="dossier-peek-card region-dossier-peek-3" data-region="dossier-peek-3" href="#dossier-dotbus">
          <span>PROJECT DOSSIER</span>
          <span className="peek-badge">DOTBUS</span>
        </a>
      </header>

      <main>
        <PortfolioSections
          activeSystem={activeSystem}
          onSelectSystem={(id) => setActiveSystem(id)}
        />
      </main>
    </div>
  );
}
