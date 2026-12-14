import { useEffect, useRef, useState } from 'react';
import '../styles/HudScrollIndex.css';

interface SectionMarker {
  id: string;
  label: string;
}

const PORTFOLIO_SECTIONS: SectionMarker[] = [
  { id: 'work', label: 'WORK' },
  { id: 'architecture', label: 'ARCHITECTURE' },
  { id: 'security', label: 'SECURITY' },
  { id: 'about', label: 'ABOUT' },
  { id: 'contact', label: 'CONTACT' },
];

const TICK_COUNT = 101; // 00 .. 100 inclusive

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(t: number) {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

function computeTickLayout(focusPct: number, amplitude: number, sigma: number, out: Float64Array) {
  const twoSigmaSq = 2 * sigma * sigma;
  let running = 0;
  out[0] = 0;

  for (let i = 1; i < TICK_COUNT; i++) {
    const mid = i - 0.5;
    const dist = mid - focusPct;
    const weight = 1 + amplitude * Math.exp(-(dist * dist) / twoSigmaSq);
    running += weight;
    out[i] = running;
  }

  if (running > 0) {
    for (let i = 0; i < TICK_COUNT; i++) {
      out[i] /= running;
    }
  }
}

function mapPctToRatio(pct: number, layout: Float64Array) {
  const clamped = clamp(pct, 0, 100);
  const low = Math.floor(clamped);
  const high = Math.min(100, low + 1);
  const frac = clamped - low;
  return lerp(layout[low], layout[high], frac);
}

function invertRatioToPct(ratio: number, layout: Float64Array) {
  const clamped = clamp(ratio, 0, 1);
  if (clamped <= 0) return 0;
  if (clamped >= 1) return 100;

  let lo = 0;
  let hi = 100;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (layout[mid] <= clamped) lo = mid;
    else hi = mid;
  }

  const span = layout[hi] - layout[lo];
  const frac = span > 1e-6 ? (clamped - layout[lo]) / span : 0;
  return clamp(lo + frac, 0, 100);
}

function buildCharOffsets(label: string) {
  const narrow = new Set(['I', ' ']);
  const wide = new Set(['W', 'M']);
  const widths = Array.from(label).map((ch) => {
    if (ch === ' ') return 4.2;
    if (narrow.has(ch)) return 4.8;
    if (wide.has(ch)) return 9.8;
    return 7.6;
  });
  const total = widths.reduce((a, b) => a + b, 0);
  const offsetsFromRight: number[] = [];
  let cursor = 0;
  for (let i = 0; i < widths.length; i++) {
    const centerFromLeft = cursor + widths[i] * 0.5;
    offsetsFromRight.push(centerFromLeft - total);
    cursor += widths[i];
  }
  return { offsetsFromRight, totalWidth: total };
}

const SECTION_METRICS = PORTFOLIO_SECTIONS.map((s) => buildCharOffsets(s.label));

/** Right-edge Vernier Caliper Ruler & Curved-Arc Kinetic Section HUD inspired by DotBus. */
export function HudScrollIndex({ theme }: { theme: 'dark' | 'light' }) {
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

  const railRef = useRef<HTMLDivElement>(null);
  const tickLineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tickRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tickNumberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const needleRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const purpleOrbRef = useRef<HTMLDivElement>(null);
  const crosshairRef = useRef<HTMLDivElement>(null);
  const sectionButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const sectionCharRefs = useRef<(HTMLSpanElement | null)[][]>(
    PORTFOLIO_SECTIONS.map(() => [])
  );

  const stateRef = useRef({
    targetScrollPct: 0,
    smoothScrollPct: 0,
    hoverPct: 0,
    smoothHoverPct: 0,
    isHovering: false,
    isDragging: false,
    hoverMix: 0,
    railHeight: 620,
    activeIdx: -1,
    sectionAnchors: new Float64Array([16, 40, 58, 76, 90]),
    u: new Float64Array(PORTFOLIO_SECTIONS.length),
    uVel: new Float64Array(PORTFOLIO_SECTIONS.length),
    activeY: 40,
    initialized: false,
    reducedMotion: false,
  });

  useEffect(() => {
    const s = stateRef.current;
    s.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const measureSections = () => {
      const docHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      PORTFOLIO_SECTIONS.forEach((sec, idx) => {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = window.scrollY + rect.top;
          s.sectionAnchors[idx] = clamp((top / docHeight) * 100, 5, 98);
        }
      });
    };

    const updateScrollTarget = () => {
      const docHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const currentScroll = window.scrollY;
      s.targetScrollPct = clamp((currentScroll / docHeight) * 100, 0, 100);

      const viewportTrigger = currentScroll + window.innerHeight * 0.42;
      let nextIdx = -1;
      for (let i = PORTFOLIO_SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(PORTFOLIO_SECTIONS[i].id);
        if (el) {
          const elTop = window.scrollY + el.getBoundingClientRect().top;
          if (elTop <= viewportTrigger) {
            nextIdx = i;
            break;
          }
        }
      }

      if (s.activeIdx !== nextIdx) {
        s.activeIdx = nextIdx;
        setActiveSectionId(nextIdx >= 0 ? PORTFOLIO_SECTIONS[nextIdx].id : null);
      }
    };

    const updateRailSize = () => {
      if (railRef.current) {
        s.railHeight = Math.max(260, railRef.current.clientHeight);
      }
    };

    measureSections();
    updateRailSize();
    updateScrollTarget();
    s.smoothScrollPct = s.targetScrollPct;

    const resizeObserver = new ResizeObserver(() => {
      updateRailSize();
      measureSections();
      updateScrollTarget();
    });

    if (railRef.current) resizeObserver.observe(railRef.current);
    resizeObserver.observe(document.documentElement);

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', measureSections, { passive: true });

    const tickLayout = new Float64Array(TICK_COUNT);
    const prevPctText = { value: '' };
    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      const smoothAlpha = s.reducedMotion ? 1 : 1 - Math.exp(-18 * dt);
      const lensAlpha = s.reducedMotion ? 1 : 1 - Math.exp(-14 * dt);

      s.smoothScrollPct = lerp(s.smoothScrollPct, s.targetScrollPct, smoothAlpha);

      const hoveringNow = s.isHovering || s.isDragging;
      s.hoverMix = lerp(s.hoverMix, hoveringNow ? 1 : 0, lensAlpha);

      const targetHover = hoveringNow ? s.hoverPct : s.smoothScrollPct;
      s.smoothHoverPct = lerp(s.smoothHoverPct, targetHover, lensAlpha);

      const focusPct = lerp(s.smoothScrollPct, s.smoothHoverPct, s.hoverMix);
      const amplitude = lerp(4.8, 8.6, s.hoverMix);
      const sigma = lerp(8.2, 6.8, s.hoverMix);

      computeTickLayout(focusPct, amplitude, sigma, tickLayout);

      const railH = s.railHeight;
      const scrollRatio = mapPctToRatio(s.smoothScrollPct, tickLayout);
      const scrollY = scrollRatio * railH;
      const hoverRatio = mapPctToRatio(s.smoothHoverPct, tickLayout);
      const hoverY = hoverRatio * railH;

      for (let i = 0; i < TICK_COUNT; i++) {
        const row = tickRowRefs.current[i];
        const line = tickLineRefs.current[i];
        if (!row || !line) continue;

        const y = tickLayout[i] * railH;
        const isMajor = i % 5 === 0;
        const dist = Math.abs(i - focusPct);
        const focusBoost = Math.exp(-(dist * dist) / 72);

        const prevY = i > 0 ? tickLayout[i - 1] * railH : y - 10;
        const gap = Math.abs(y - prevY);

        row.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;

        if (isMajor) {
          const w = 9 + focusBoost * 7;
          line.style.width = `${w.toFixed(1)}px`;

          const labelEl = tickNumberRefs.current[i / 5];
          if (labelEl) {
            const distFromScrollPx = Math.abs(y - scrollY);
            const hideNearNeedle =
              distFromScrollPx < 16 ? clamp((distFromScrollPx - 7) / 9, 0, 1) : 1;
            const neighborSpanPx =
              i >= 5 && i <= 95
                ? Math.min(
                    Math.abs(y - tickLayout[i - 5] * railH),
                    Math.abs(tickLayout[i + 5] * railH - y)
                  )
                : 22;
            const isTen = i % 10 === 0;
            const crowdThreshold = isTen ? 9 : 13;
            const crowdOpacity =
              neighborSpanPx < crowdThreshold
                ? clamp((neighborSpanPx - 6) / (crowdThreshold - 6), 0, 1)
                : 1;

            const baseLabelAlpha = 0.4 + focusBoost * 0.5;
            labelEl.style.opacity = (baseLabelAlpha * hideNearNeedle * crowdOpacity).toFixed(2);
          }
        } else {
          const densityOpacity = gap < 2.5 ? 0 : clamp((gap - 2.5) / 3, 0, 1);
          const w = 4.5 + focusBoost * 3.5;
          line.style.width = `${w.toFixed(1)}px`;
          line.style.opacity = (densityOpacity * (0.4 + focusBoost * 0.6)).toFixed(2);
        }
      }

      if (needleRef.current) {
        needleRef.current.style.transform = `translate3d(0, ${scrollY.toFixed(2)}px, 0)`;
      }
      if (purpleOrbRef.current) {
        purpleOrbRef.current.style.transform = `translate3d(0, ${scrollY.toFixed(2)}px, 0)`;
      }
      if (percentRef.current) {
        const rounded = Math.round(s.smoothScrollPct);
        const formatted = `${String(rounded).padStart(3, '0')}%`;
        if (prevPctText.value !== formatted) {
          prevPctText.value = formatted;
          percentRef.current.textContent = formatted;
        }
      }

      if (crosshairRef.current) {
        crosshairRef.current.style.transform = `translate3d(0, ${hoverY.toFixed(2)}px, 0)`;
        crosshairRef.current.style.opacity = s.hoverMix > 0.02 ? s.hoverMix.toFixed(2) : '0';
      }

      const n = PORTFOLIO_SECTIONS.length;
      const pct = s.smoothScrollPct;

      const passedCount = PORTFOLIO_SECTIONS.reduce((acc, _, idx) => {
        const leaveAnchor = idx < n - 1 ? s.sectionAnchors[idx + 1] - 4 : 999;
        return pct >= leaveAnchor ? acc + 1 : acc;
      }, 0);
      const topClusterBottom = 10 + passedCount * 20;
      const upcomingCount = PORTFOLIO_SECTIONS.reduce((acc, _, idx) => {
        const enterStart = idx === 0 ? 1.8 : s.sectionAnchors[idx] - 11;
        return pct <= enterStart ? acc + 1 : acc;
      }, 0);
      const bottomClusterTop = railH - 22 - upcomingCount * 20;

      const targetActiveY = clamp(
        scrollY - 12,
        Math.max(16, topClusterBottom + 16),
        Math.max(24, bottomClusterTop - 36)
      );
      s.activeY =
        !s.initialized || s.reducedMotion
          ? targetActiveY
          : lerp(s.activeY, targetActiveY, 1 - Math.exp(-16 * dt));

      const caliperYs = new Float64Array(n);
      for (let i = 0; i < n; i++) {
        caliperYs[i] = clamp(
          mapPctToRatio(s.sectionAnchors[i], tickLayout) * railH,
          14,
          railH - 24
        );
      }
      for (let i = 1; i < n; i++) {
        if (caliperYs[i] - caliperYs[i - 1] < 22) {
          caliperYs[i] = clamp(caliperYs[i - 1] + 22, 14, railH - 20);
        }
      }
      for (let i = n - 2; i >= 0; i--) {
        if (caliperYs[i + 1] - caliperYs[i] < 22) {
          caliperYs[i] = clamp(caliperYs[i + 1] - 22, 14, railH - 20);
        }
      }

      for (let i = 0; i < n; i++) {
        const anchor = s.sectionAnchors[i];
        const enterStart = i === 0 ? 1.8 : Math.max(2, anchor - 12);
        const enterEnd = i === 0 ? Math.max(10, anchor - 1) : anchor - 1;
        const nextEnterStart =
          i < n - 1 ? Math.max(enterEnd + 1, s.sectionAnchors[i + 1] - 11) : 200;
        const nextEnterEnd = i < n - 1 ? s.sectionAnchors[i + 1] - 1 : 200;

        let targetU = 0;
        if (pct <= enterStart) {
          targetU = 0;
        } else if (pct < enterEnd) {
          targetU = (pct - enterStart) / Math.max(0.5, enterEnd - enterStart);
        } else if (pct <= nextEnterStart) {
          targetU = 1;
        } else if (pct < nextEnterEnd) {
          targetU =
            1 +
            (pct - nextEnterStart) / Math.max(0.5, nextEnterEnd - nextEnterStart);
        } else {
          targetU = 2;
        }

        if (!s.initialized || s.reducedMotion) {
          s.u[i] = targetU;
          s.uVel[i] = 0;
        } else {
          const steps = Math.max(1, Math.ceil(dt / 0.008));
          const subDt = dt / steps;
          for (let step = 0; step < steps; step++) {
            const springF = (targetU - s.u[i]) * 210;
            const dampF = s.uVel[i] * 26;
            s.uVel[i] += (springF - dampF) * subDt;
            s.u[i] += s.uVel[i] * subDt;
          }
          s.u[i] = clamp(s.u[i], 0, 2);
        }

        const u = s.u[i];
        const velMag = Math.abs(s.uVel[i]);
        const label = PORTFOLIO_SECTIONS[i].label;
        const L = label.length;
        const { offsetsFromRight, totalWidth } = SECTION_METRICS[i];
        const chars = sectionCharRefs.current[i];
        const btn = sectionButtonRefs.current[i];
        if (!btn || !chars) continue;

        const botY = railH - 22 - (n - 1 - i) * 20;
        const topY = 10 + i * 20;
        const hoverYTarget = caliperYs[i];

        const riseP = clamp(u, 0, 1);
        const dockTopP = clamp(u - 1, 0, 1);

        const activeScale =
          1 +
          smoothstep(clamp((riseP - 0.55) / 0.45, 0, 1)) *
            0.9 *
            (1 - smoothstep(dockTopP));
        const fontScale = lerp(
          activeScale,
          riseP > 0.5 && dockTopP < 0.5 ? 1.18 : 1.0,
          s.hoverMix
        );

        const activeMix =
          smoothstep(clamp((riseP - 0.65) / 0.35, 0, 1)) *
          (1 - smoothstep(clamp(dockTopP * 1.4, 0, 1)));
        const isPast = dockTopP > 0.5;
        btn.className = `hud-section-btn ${
          activeMix > 0.45 ? 'is-active' : isPast ? 'is-past' : 'is-upcoming'
        }`;

        const verticalSpan = Math.min(railH * 0.46, Math.max(90, L * 11));
        const charVertStep = verticalSpan / Math.max(1, L - 1);
        const midRailY = lerp(
          botY,
          s.activeY,
          smoothstep(clamp((riseP - 0.15) / 0.72, 0, 1))
        );

        for (let k = 0; k < L; k++) {
          const chEl = chars[k];
          if (!chEl) continue;

          const idxFromRight = L - 1 - k;
          const staggerShare = L > 1 ? idxFromRight / (L - 1) : 0;
          const peelStart = staggerShare * 0.28;
          const peelEnd = peelStart + 0.36;
          const peelK = smoothstep(
            clamp((riseP - peelStart) / (peelEnd - peelStart), 0, 1)
          );

          const settleStart = 0.56 + (k / Math.max(1, L - 1)) * 0.22;
          const settleEnd = Math.min(1.0, settleStart + 0.26);
          const settleK = smoothstep(
            clamp((riseP - settleStart) / Math.max(0.05, settleEnd - settleStart), 0, 1)
          );

          const midSwingWeight = peelK * (1 - settleK);
          const browseRot = -90 * midSwingWeight;
          const rot = lerp(browseRot, 0, s.hoverMix);

          const baseHorzX = offsetsFromRight[k] * fontScale;
          const swingOutBow = Math.sin(peelK * Math.PI) * (1 - settleK) * 14;
          const railX = -2 + swingOutBow;
          const browseX = lerp(baseHorzX, railX, midSwingWeight);
          const targetX = lerp(browseX, offsetsFromRight[k] * fontScale, s.hoverMix);

          const railCharY =
            midRailY + (L - 1 - k - (L - 1) * 0.5) * charVertStep * (1 - dockTopP);
          const topHorzY = lerp(s.activeY, topY, smoothstep(dockTopP));

          let browseY: number;
          if (riseP < 0.02) {
            browseY = botY;
          } else {
            const toRail = lerp(botY, railCharY, peelK);
            browseY = lerp(toRail, topHorzY, settleK);
          }
          const targetY = lerp(browseY, hoverYTarget, s.hoverMix);

          const swingActivity =
            midSwingWeight * (0.45 + Math.min(1.5, velMag * 0.65));
          const blurPx = s.reducedMotion
            ? 0
            : clamp(swingActivity * (1 - s.hoverMix) * 2.1, 0, 2.6);
          const chOpacity = lerp(1, 0.78, midSwingWeight * (1 - s.hoverMix));

          chEl.style.transform = `translate3d(${targetX.toFixed(2)}px, ${targetY.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${fontScale.toFixed(3)})`;
          chEl.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
          chEl.style.opacity = chOpacity.toFixed(2);
        }

        const btnBoxY = u < 0.5 ? botY : u < 1.5 ? s.activeY : topY;
        const hitboxY = lerp(btnBoxY, hoverYTarget, s.hoverMix);
        btn.style.setProperty('--hud-hit-y', `${hitboxY.toFixed(2)}px`);
        btn.style.setProperty('--hud-hit-w', `${(totalWidth * fontScale + 12).toFixed(1)}px`);
      }

      s.initialized = true;
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', measureSections);
    };
  }, [theme]);

  const scrollToPct = (targetPct: number, immediate = false) => {
    const docHeight = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const targetScrollY = (clamp(targetPct, 0, 100) / 100) * docHeight;
    window.scrollTo({
      top: targetScrollY,
      behavior: immediate ? 'auto' : 'smooth',
    });
  };

  const pointerToPct = (clientY: number) => {
    const s = stateRef.current;
    if (!railRef.current) return s.smoothScrollPct;
    const rect = railRef.current.getBoundingClientRect();
    const ratio = clamp((clientY - rect.top) / Math.max(1, rect.height), 0, 1);

    const layout = new Float64Array(TICK_COUNT);
    const focusPct = lerp(s.smoothScrollPct, s.smoothHoverPct, s.hoverMix);
    const amplitude = lerp(4.8, 8.6, s.hoverMix);
    const sigma = lerp(8.2, 6.8, s.hoverMix);
    computeTickLayout(focusPct, amplitude, sigma, layout);
    return invertRatioToPct(ratio, layout);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <aside
      aria-label="Scroll Telemetry Navigation Ruler"
      className="hud-scroll-index"
      data-theme={theme}
    >
      <div ref={railRef} className="hud-rail">
        <div ref={purpleOrbRef} className="hud-purple-aura" aria-hidden="true" />

        <nav className="hud-labels-nav" aria-label="Section quick jump">
          {PORTFOLIO_SECTIONS.map((sec, sIdx) => {
            const isActive = activeSectionId === sec.id;
            return (
              <button
                key={sec.id}
                ref={(el) => {
                  sectionButtonRefs.current[sIdx] = el;
                }}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className="hud-section-btn"
                aria-current={isActive ? 'location' : undefined}
                title={`Jump to ${sec.label}`}
              >
                {Array.from(sec.label).map((ch, cIdx) => (
                  <span
                    key={cIdx}
                    ref={(el) => {
                      if (!sectionCharRefs.current[sIdx]) {
                        sectionCharRefs.current[sIdx] = [];
                      }
                      sectionCharRefs.current[sIdx][cIdx] = el;
                    }}
                    className="hud-char"
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))}
              </button>
            );
          })}
        </nav>

        <div
          onPointerEnter={(e) => {
            stateRef.current.isHovering = true;
            stateRef.current.hoverPct = pointerToPct(e.clientY);
          }}
          onPointerMove={(e) => {
            const s = stateRef.current;
            s.isHovering = true;
            const pct = pointerToPct(e.clientY);
            s.hoverPct = pct;
            if (s.isDragging) {
              s.targetScrollPct = pct;
              s.smoothScrollPct = pct;
              scrollToPct(pct, true);
            }
          }}
          onPointerDown={(e) => {
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {}
            const s = stateRef.current;
            s.isDragging = true;
            s.isHovering = true;
            const pct = pointerToPct(e.clientY);
            s.hoverPct = pct;
            s.targetScrollPct = pct;
            scrollToPct(pct, true);
          }}
          onPointerUp={(e) => {
            try {
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
            } catch {}
            stateRef.current.isDragging = false;
          }}
          onPointerCancel={() => {
            stateRef.current.isDragging = false;
          }}
          onPointerLeave={() => {
            if (!stateRef.current.isDragging) {
              stateRef.current.isHovering = false;
            }
          }}
          className="hud-scrub-track"
          title="Drag to scrub page or click to navigate"
        >
          {Array.from({ length: TICK_COUNT }, (_, i) => {
            const isMajor = i % 5 === 0;
            return (
              <div
                key={i}
                ref={(el) => {
                  tickRowRefs.current[i] = el;
                }}
                className="hud-tick-row"
              >
                {isMajor && (
                  <span
                    ref={(el) => {
                      tickNumberRefs.current[i / 5] = el;
                    }}
                    className="hud-tick-num"
                  >
                    {String(i).padStart(2, '0')}
                  </span>
                )}
                <span
                  ref={(el) => {
                    tickLineRefs.current[i] = el;
                  }}
                  className={`hud-tick-line ${isMajor ? 'is-major' : 'is-minor'}`}
                />
              </div>
            );
          })}

          <div ref={needleRef} className="hud-purple-needle">
            <span ref={percentRef} className="hud-purple-pct">
              000%
            </span>
            <span className="hud-purple-bar" />
          </div>

          <div ref={crosshairRef} className="hud-crosshair">
            <span className="hud-crosshair-h" />
            <span className="hud-crosshair-v" />
          </div>
        </div>
      </div>
    </aside>
  );
}
