"use client";

import { motion, useReducedMotion } from "framer-motion";

const RUN =
  "M20 40 H236 A14 14 0 0 1 250 54 V166 A14 14 0 0 1 236 180 H104 A14 14 0 0 0 90 194 V316 A14 14 0 0 0 104 330 H316 A14 14 0 0 1 330 344 V438";

/**
 * The signature element: a single copper run of pipe drawn as a plumber would
 * sketch it, with couplings at the joints and a valve on the cold leg.
 * Decorative, hidden from assistive tech.
 */
export function PipeSchematic({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div className={className} aria-hidden>
      <svg viewBox="0 0 360 460" fill="none" className="h-full w-full">
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" stroke="#1E3A48" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="360" height="460" fill="url(#grid)" opacity="0.55" />

        <motion.path
          d={RUN}
          stroke="#C2703D"
          strokeWidth="6"
          strokeLinecap="square"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}
        />

        {/* couplings */}
        {[
          [130, 40],
          [250, 120],
          [90, 250],
          [230, 330],
        ].map(([x, y], i) => {
          const vertical = i === 1 || i === 2;
          return (
            <rect
              key={i}
              x={vertical ? x - 8 : x - 6}
              y={vertical ? y - 6 : y - 8}
              width={vertical ? 16 : 12}
              height={vertical ? 12 : 16}
              fill="#0B1A26"
              stroke="#E08B52"
              strokeWidth="2"
            />
          );
        })}

        {/* valve on the return leg */}
        <g stroke="#E08B52" strokeWidth="2" fill="#0B1A26">
          <path d="M158 320 L158 340 L178 330 Z" />
          <path d="M198 320 L198 340 L178 330 Z" />
          <line x1="178" y1="330" x2="178" y2="306" />
          <line x1="166" y1="306" x2="190" y2="306" />
        </g>

        <circle className="pipe-flow" r="4" fill="#E08B52">
          <animateMotion dur="6s" repeatCount="indefinite" path={RUN} />
        </circle>

        <text
          x="20"
          y="456"
          fill="#5C7280"
          fontSize="10"
          letterSpacing="2"
          fontFamily="var(--font-mono), monospace"
        >
          ROZVOD / ZNOJMO
        </text>
      </svg>
    </div>
  );
}
