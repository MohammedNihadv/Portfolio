const STACK_ITEMS = [
  'TypeScript',
  'React 19',
  'Next.js',
  'NestJS',
  'Django',
  'Flutter · Dart',
  'Three.js · WebGL',
  'GSAP ScrollTrigger',
  'PostgreSQL · Neon',
  'Electron POS',
  'OWASP Top 10',
  'VAPT & SOC',
  'Linux Systems',
  'Docker · CI/CD',
];

export function TechMarquee() {
  const doubled = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <div className="tech-marquee-band" aria-label="Core engineering stack">
      <div className="tech-marquee-track">
        {doubled.map((label, idx) => (
          <span key={`${label}-${idx}`} className="marquee-chip">
            <span className="marquee-dot" aria-hidden="true" />
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
