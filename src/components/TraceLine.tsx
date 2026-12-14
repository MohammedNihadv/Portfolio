import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Animated circuit-trace divider with pulsing endpoint beacon synced to scroll. */
export function TraceLine({ label }: { label?: string }) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const scope = scopeRef.current;
    const path = pathRef.current;
    if (!scope || !path) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      path.style.strokeDasharray = 'none';
      path.style.strokeDashoffset = '0';
      return;
    }

    const ctx = gsap.context(() => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: scope,
          start: 'top 92%',
          end: 'top 52%',
          scrub: 0.55,
        },
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={scopeRef} className="trace-divider" aria-hidden="true">
      <svg viewBox="0 0 1200 18" preserveAspectRatio="none" className="trace-svg">
        <path
          d="M0,9 L1200,9"
          stroke="var(--border-muted)"
          strokeOpacity="0.35"
          strokeWidth="1"
          fill="none"
        />
        <path
          ref={pathRef}
          d="M0,9 L420,9 L436,3 L764,3 L780,9 L1200,9"
          stroke="var(--beacon-bright)"
          strokeOpacity="0.85"
          strokeWidth="1.5"
          fill="none"
        />
        <circle cx="436" cy="3" r="2.5" fill="var(--beacon-bright)" />
        <circle cx="764" cy="3" r="2.5" fill="var(--green)" />
      </svg>
      {label && <span className="trace-label">{label}</span>}
    </div>
  );
}
