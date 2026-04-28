'use client';

import { useInfinityRotate } from '@/app/hooks/useInfinityRotate';

export default function InfinityLogo() {
  const svgRef = useInfinityRotate(0.35);

  return (
    <button className="infinity-btn" aria-label="Cloots home">
      {/* Pulse ring */}
      <span className="infinity-pulse" />

      {/* Infinity SVG — rotated by RAF hook */}
      <svg
        ref={svgRef}
        width="38"
        height="22"
        viewBox="0 0 38 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ transformOrigin: 'center', willChange: 'transform' }}
      >
        {/* Outer glow filter */}
        <defs>
          <filter id="glow" x="-40%" y="-80%" width="180%" height="260%">
            <feGaussianBlur stdDeviation="1.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Infinity path — drawn as two looping circles */}
        <path
          d="M19 11C19 11 13.5 3 8.5 3C3.5 3 1 6.5 1 11C1 15.5 3.5 19 8.5 19C13.5 19 19 11 19 11Z"
          stroke="#00ff64"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          filter="url(#glow)"
        />
        <path
          d="M19 11C19 11 24.5 19 29.5 19C34.5 19 37 15.5 37 11C37 6.5 34.5 3 29.5 3C24.5 3 19 11 19 11Z"
          stroke="#00ff64"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          filter="url(#glow)"
        />
      </svg>
    </button>
  );
}
