"use client";

import { useSwieta } from "@/lib/sezon";

// Gold and burgundy baubles hanging from the top of the homepage hero, swaying slowly (CSS .bombka in globals.css).
const BOMBKI = [
  { left: 6, nitka: 60, r: 22, kolor: "#c9a84c", dur: 3.4, delay: 0 },
  { left: 15, nitka: 140, r: 15, kolor: "#8e1b2a", dur: 2.9, delay: 0.6 },
  { left: 26, nitka: 30, r: 12, kolor: "#e8c96a", dur: 3.1, delay: 1.2 },
  { left: 72, nitka: 40, r: 13, kolor: "#e8c96a", dur: 3.0, delay: 0.3 },
  { left: 83, nitka: 120, r: 21, kolor: "#c9a84c", dur: 3.6, delay: 0.9 },
  { left: 93, nitka: 55, r: 15, kolor: "#8e1b2a", dur: 2.8, delay: 1.5 },
];

export default function Bombki() {
  const swieta = useSwieta();
  if (!swieta) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[82px] z-20 hidden h-64 md:block">
      {BOMBKI.map((b, i) => {
        const w = b.r * 2 + 4;
        const h = b.nitka + b.r * 2 + 10;
        return (
          <svg
            key={i}
            className="bombka absolute top-0"
            style={{ left: `${b.left}%`, animationDuration: `${b.dur}s`, animationDelay: `-${b.delay}s` }}
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
          >
            <defs>
              <radialGradient id={`bombka-${i}`} cx="35%" cy="35%" r="70%">
                <stop offset="0%" stopColor="#fff8e1" stopOpacity="0.9" />
                <stop offset="25%" stopColor={b.kolor} />
                <stop offset="100%" stopColor="#1a1410" />
              </radialGradient>
            </defs>
            <line x1={w / 2} y1="0" x2={w / 2} y2={b.nitka} stroke="#c9a84c" strokeOpacity="0.5" strokeWidth="1" />
            <rect x={w / 2 - 3.5} y={b.nitka} width="7" height="6" rx="1" fill="#c9a84c" />
            <circle cx={w / 2} cy={b.nitka + 6 + b.r} r={b.r} fill={`url(#bombka-${i})`} />
          </svg>
        );
      })}
    </div>
  );
}
