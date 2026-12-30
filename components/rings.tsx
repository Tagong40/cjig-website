'use client';

import { useRef } from 'react';
import { useWaitUntilInView } from '@/components/reveal';

const rings = [
  { r: 298, fill: '#00A7A7' },
  { r: 205, fill: '#66CAC7' },
  { r: 112, fill: '#C9F2ED' },
];

/** The concentric quarter-circles from the CJIG brand sheet, growing out from the corner. */
export function Rings() {
  const ref = useRef<SVGSVGElement>(null);
  useWaitUntilInView(ref);
  return (
    <svg ref={ref} viewBox="0 0 300 300" aria-hidden="true" className="rings">
      {rings.map(({ r, fill }) => (
        <circle key={r} cx="300" cy="300" r={r} fill={fill} />
      ))}
    </svg>
  );
}
