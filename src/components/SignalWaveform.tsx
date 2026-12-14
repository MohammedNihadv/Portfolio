import { useEffect, useRef } from 'react';

interface SignalWaveformProps {
  width?: number;
  height?: number;
}

const POINTS = 72;

/** Live scroll-reactive harmonic signal trace inspired by fedaration.in's Waveform. */
export function SignalWaveform({ width = 1200, height = 56 }: SignalWaveformProps) {
  const pathPrimaryRef = useRef<SVGPathElement>(null);
  const pathEchoRef = useRef<SVGPathElement>(null);
  const phaseRef = useRef(0);
  const boostRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lastY = window.scrollY;
    let lastTime = performance.now();

    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(16, now - lastTime);
      const dy = Math.abs(window.scrollY - lastY);
      const vel = dy / dt;
      boostRef.current = Math.min(20, Math.max(boostRef.current, vel * 14));
      lastY = window.scrollY;
      lastTime = now;
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    const drawWave = (amplitudePx: number) => {
      const midY = height / 2;
      let d1 = '';
      let d2 = '';
      for (let i = 0; i <= POINTS; i++) {
        const t = i / POINTS;
        const x = t * width;
        const envelope = Math.sin(t * Math.PI);
        const y1 =
          midY +
          Math.sin(i * 0.28 + phaseRef.current) * amplitudePx * envelope +
          Math.sin(i * 0.62 - phaseRef.current * 1.4) * (amplitudePx * 0.32) * envelope;
        const y2 =
          midY +
          Math.cos(i * 0.24 - phaseRef.current * 0.8) * (amplitudePx * 0.65) * envelope;
        d1 += i === 0 ? `M${x.toFixed(1)},${y1.toFixed(1)}` : ` L${x.toFixed(1)},${y1.toFixed(1)}`;
        d2 += i === 0 ? `M${x.toFixed(1)},${y2.toFixed(1)}` : ` L${x.toFixed(1)},${y2.toFixed(1)}`;
      }
      pathPrimaryRef.current?.setAttribute('d', d1);
      pathEchoRef.current?.setAttribute('d', d2);
    };

    if (prefersReduced) {
      drawWave(8);
      return () => window.removeEventListener('scroll', onScroll);
    }

    let raf = 0;
    const tick = () => {
      phaseRef.current += 0.042;
      boostRef.current *= 0.93;
      drawWave(7.5 + boostRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [height, width]);

  return (
    <div className="signal-waveform-wrap" aria-hidden="true">
      <svg
        width="100%"
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="signal-waveform-svg"
      >
        <path
          ref={pathEchoRef}
          fill="none"
          stroke="var(--beacon-bright)"
          strokeOpacity="0.24"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          ref={pathPrimaryRef}
          fill="none"
          stroke="var(--beacon-bright)"
          strokeOpacity="0.72"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
