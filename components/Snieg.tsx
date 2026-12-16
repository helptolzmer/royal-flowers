"use client";

import { usePathname } from "next/navigation";
import { useSwieta } from "@/lib/sezon";

// Gentle snowfall across the whole window in the Christmas season (pure CSS, see .snow in globals.css).
// Fixed values instead of Math.random so every visit looks the same and nothing jumps.
const PLATKI = [
  { left: 3, size: 4, dur: 14, delay: 0, sway: 3.2, opacity: 0.55 },
  { left: 11, size: 6, dur: 18, delay: 6, sway: 4.1, opacity: 0.4 },
  { left: 19, size: 3, dur: 12, delay: 3, sway: 2.8, opacity: 0.6 },
  { left: 27, size: 5, dur: 20, delay: 9, sway: 3.9, opacity: 0.35 },
  { left: 36, size: 4, dur: 15, delay: 1, sway: 3.4, opacity: 0.5 },
  { left: 44, size: 7, dur: 22, delay: 12, sway: 4.6, opacity: 0.3 },
  { left: 52, size: 3, dur: 13, delay: 5, sway: 2.6, opacity: 0.6 },
  { left: 61, size: 5, dur: 17, delay: 10, sway: 3.7, opacity: 0.45 },
  { left: 69, size: 4, dur: 16, delay: 2, sway: 3.1, opacity: 0.5 },
  { left: 77, size: 6, dur: 21, delay: 8, sway: 4.3, opacity: 0.35 },
  { left: 85, size: 3, dur: 12, delay: 4, sway: 2.9, opacity: 0.6 },
  { left: 93, size: 5, dur: 19, delay: 11, sway: 3.8, opacity: 0.4 },
];

export default function Snieg() {
  const swieta = useSwieta();
  const pathname = usePathname();
  if (!swieta || pathname?.startsWith("/admin")) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {PLATKI.map((p, i) => (
        <div
          key={i}
          className="petal-track"
          style={{ left: `${p.left}%`, animationDuration: `${p.dur}s`, animationDelay: `-${p.delay}s` }}
        >
          <div
            className="snow"
            style={{ width: p.size, height: p.size, opacity: p.opacity, animationDuration: `${p.sway}s` }}
          />
        </div>
      ))}
    </div>
  );
}
