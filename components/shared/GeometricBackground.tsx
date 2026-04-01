"use client";

import { useId } from "react";

export default function GeometricBackground() {
  const id = useId().replace(/:/g, "");
  const patternId = `geom-pattern-${id}`;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 bg-[#07090F]"
      aria-hidden
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 85% 45% at 50% 0%, rgba(201, 146, 42, 0.14), transparent 58%)`,
        }}
      />
      <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={patternId} width="56" height="56" patternUnits="userSpaceOnUse">
            <g stroke="#C9922A" strokeOpacity={0.05} fill="none" strokeWidth="0.75">
              <path d="M0 0 L56 56 M56 0 L0 56" />
              <circle cx="28" cy="28" r="6" />
              <circle cx="0" cy="0" r="3.5" />
              <circle cx="56" cy="0" r="3.5" />
              <circle cx="0" cy="56" r="3.5" />
              <circle cx="56" cy="56" r="3.5" />
              <rect x="22" y="22" width="12" height="12" transform="rotate(45 28 28)" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
