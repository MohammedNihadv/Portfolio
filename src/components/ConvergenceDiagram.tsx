import { Cpu, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';

const LANES = [
  { label: 'Security & VAPT', icon: ShieldCheck, color: 'var(--green)' },
  { label: 'Full-Stack Cloud', icon: Cpu, color: 'var(--beacon-bright)' },
  { label: 'Native & Flutter', icon: Smartphone, color: 'var(--beacon)' },
];

const CURVES = [
  'M6,20 C84,20 112,20 132,52 C148,78 170,78 214,78',
  'M6,78 L214,78',
  'M6,136 C84,136 112,136 132,104 C148,78 170,78 214,78',
];

/** Flowing Fedaration-style architecture convergence diagram. */
export function ConvergenceDiagram() {
  return (
    <div className="convergence-box">
      <div className="convergence-lanes">
        {LANES.map((lane) => (
          <span key={lane.label} className="convergence-pill">
            <lane.icon size={13} style={{ color: lane.color }} />
            <span>{lane.label}</span>
          </span>
        ))}
      </div>

      <svg
        viewBox="0 0 224 156"
        preserveAspectRatio="none"
        fill="none"
        className="convergence-svg"
        aria-hidden="true"
      >
        {CURVES.map((d, i) => (
          <g key={d}>
            <path
              d={d}
              stroke={LANES[i].color}
              strokeOpacity="0.28"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={d}
              stroke={LANES[i].color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="10 14"
              vectorEffect="non-scaling-stroke"
              className="convergence-flow-line"
            />
            <circle
              cx="6"
              cy={i === 0 ? 20 : i === 1 ? 78 : 136}
              r="3.5"
              fill={LANES[i].color}
            />
          </g>
        ))}
        <circle cx="214" cy="78" r="5" fill="var(--beacon-bright)" />
        <circle
          cx="214"
          cy="78"
          r="13"
          stroke="var(--beacon-bright)"
          strokeWidth="1.25"
          className="convergence-pulse-ring"
        />
      </svg>

      <div className="convergence-outcome">
        <Sparkles size={14} />
        <span>Fedaration Systems</span>
      </div>
    </div>
  );
}
