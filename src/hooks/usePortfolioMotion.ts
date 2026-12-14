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
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Subtle positional lift only (never leave elements at opacity 0 below fold)
      gsap.utils.toArray<HTMLElement>('.section-header').forEach((header) => {
        gsap.from(header, {
          y: 16,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: header,
            start: 'top 92%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.dossier-card, .arch-card, .security-card').forEach(
        (card, index) => {
          gsap.from(card, {
            y: 14,
            duration: 0.45,
            delay: (index % 3) * 0.05,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: card,
              start: 'top 94%',
              once: true,
            },
          });
        }
      );
    }, root);

    return () => ctx.revert();
  }, [containerRef]);
}
