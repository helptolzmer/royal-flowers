"use client";

import { usePathname } from "next/navigation";
import { useSwieta } from "@/lib/sezon";

// Snowflakes falling across the whole window in the Christmas season (pure CSS, see .snow-* in globals.css).
// Fixed values instead of Math.random so every visit looks the same and nothing jumps.
const PLATKI = [
  { left: 3, size: 14, dur: 16, delay: 0, sway: 3.2, spin: 9, opacity: 0.75 },
  { left: 10, size: 9, dur: 19, delay: 6, sway: 4.1, spin: 12, opacity: 0.55 },
  { left: 17, size: 18, dur: 22, delay: 3, sway: 2.8, spin: 14, opacity: 0.6 },
  { left: 24, size: 11, dur: 17, delay: 10, sway: 3.9, spin: 8, opacity: 0.7 },
  { left: 32, size: 8, dur: 14, delay: 1, sway: 3.4, spin: 11, opacity: 0.5 },
  { left: 40, size: 20, dur: 24, delay: 13, sway: 4.6, spin: 16, opacity: 0.45 },
  { left: 48, size: 12, dur: 18, delay: 5, sway: 2.6, spin: 10, opacity: 0.7 },
  { left: 56, size: 9, dur: 15, delay: 9, sway: 3.7, spin: 7, opacity: 0.6 },
  { left: 63, size: 16, dur: 21, delay: 2, sway: 3.1, spin: 13, opacity: 0.65 },
  { left: 70, size: 10, dur: 17, delay: 12, sway: 4.3, spin: 9, opacity: 0.55 },
  { left: 77, size: 13, dur: 19, delay: 4, sway: 2.9, spin: 12, opacity: 0.7 },
  { left: 84, size: 8, dur: 14, delay: 8, sway: 3.8, spin: 8, opacity: 0.5 },
  { left: 90, size: 17, dur: 23, delay: 11, sway: 3.3, spin: 15, opacity: 0.6 },
  { left: 96, size: 10, dur: 16, delay: 7, sway: 4.0, spin: 10, opacity: 0.65 },
];

// Six-armed snowflake with small side branches on every arm.
function Platek({ size }: { size: number }) {
  const ramie = "M12 12V2.2M12 5.4 9.6 3.4M12 5.4l2.4-2M12 8.4l-2-1.6M12 8.4l2-1.6";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fffaf0" strokeWidth="1.3" strokeLinecap="round">
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <path key={r} d={ramie} transform={`rotate(${r} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="1.3" fill="#fffaf0" stroke="none" />
    </svg>
  );
}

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
          <div className="snow-sway" style={{ opacity: p.opacity, animationDuration: `${p.sway}s` }}>
            <div className="snow-spin" style={{ animationDuration: `${p.spin}s` }}>
              <Platek size={p.size} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
