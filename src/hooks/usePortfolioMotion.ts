import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioMotion(containerRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Track pointer inside interactive cards for CSS spotlight border/surface radial glow
    const handlePointerMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        '.dossier-card, .arch-card, .security-card, .telemetry-card'
      ) as HTMLElement | null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      target.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };

    root.addEventListener('pointermove', handlePointerMove, { passive: true });

    if (prefersReduced) {
      return () => root.removeEventListener('pointermove', handlePointerMove);
    }

    const ctx = gsap.context(() => {
      // Top scroll-progress beacon rail
      gsap.to('.scroll-progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      });

      // Subtle hero choreography on mount (starts visible; smooth position settle)
      gsap.from('.telemetry-card', {
        x: 20,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.vault-node-pill', {
        scale: 0.88,
        duration: 0.55,
        stagger: 0.06,
        ease: 'back.out(1.4)',
        clearProps: 'transform',
      });

      // Section headers upward entrance
      gsap.utils.toArray<HTMLElement>('.section-header').forEach((header) => {
        gsap.from(header, {
          y: 22,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: header,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Card cascade with crisp clearProps so hover/spotlight transforms stay intact
      gsap.utils.toArray<HTMLElement>('.dossier-card, .arch-card, .security-card').forEach(
        (card, index) => {
          gsap.from(card, {
            y: 24,
            scale: 0.98,
            duration: 0.55,
            delay: (index % 3) * 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              once: true,
            },
          });
        }
      );

      gsap.from('.convergence-box', {
        y: 18,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.convergence-box',
          start: 'top 92%',
          once: true,
        },
      });
    }, root);

    return () => {
      root.removeEventListener('pointermove', handlePointerMove);
      ctx.revert();
    };
  }, [containerRef]);
}
