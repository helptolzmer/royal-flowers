"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useSwieta } from "@/lib/sezon";

// Christmas decorations, shown only between 1 December and 6 January (see lib/sezon.ts).
// Animations live in globals.css (.lampka, .mikolaj-*, .choinka-*).

const KOLORY_LAMPEK = ["#ff4d4d", "#ffd36b", "#4dd17a", "#5aa9ff", "#fff1c4"];

/** String of twinkling lights hanging along the bottom edge of the navbar. */
export function Lampki() {
  const swieta = useSwieta();
  const pathname = usePathname();
  if (!swieta || pathname?.startsWith("/admin")) return null;

  const ile = 28;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full h-6 overflow-visible">
      <svg className="absolute inset-x-0 top-0 h-4 w-full" viewBox="0 0 280 16" preserveAspectRatio="none">
        <path
          d={Array.from({ length: ile }, (_, i) => `${i === 0 ? "M0 1" : ""} Q${i * 10 + 5} 11 ${i * 10 + 10} 1`).join(" ")}
          fill="none"
          stroke="#3b3326"
          strokeWidth="0.8"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {Array.from({ length: ile }, (_, i) => {
        const kolor = KOLORY_LAMPEK[i % KOLORY_LAMPEK.length];
        return (
          <span
            key={i}
            className="lampka absolute top-[5px] block h-[11px] w-[7px] -translate-x-1/2 rounded-b-full rounded-t-[40%]"
            style={
              {
                left: `${((i + 0.5) / ile) * 100}%`,
                background: kolor,
                "--glow": kolor,
                animationDelay: `${(i % 7) * 0.37}s`,
                animationDuration: `${1.6 + (i % 4) * 0.35}s`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
}

/** Friendly waving Santa, drawn in SVG. */
export function MikolajSvg({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 170" role="img" aria-label="Święty Mikołaj macha">
      <defs>
        <linearGradient id="mk-czerwien" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d4313b" />
          <stop offset="1" stopColor="#99161f" />
        </linearGradient>
        <radialGradient id="mk-twarz" cx="50%" cy="40%" r="60%">
          <stop offset="0" stopColor="#ffe2cc" />
          <stop offset="1" stopColor="#f2bf9c" />
        </radialGradient>
      </defs>
      {/* body */}
      <path d="M22 170c0-38 22-62 58-62s58 24 58 62z" fill="url(#mk-czerwien)" />
      <path d="M74 112h12v58H74z" fill="#fff8ee" />
      <rect x="22" y="146" width="116" height="10" fill="#1f1a17" />
      <rect x="70" y="143" width="20" height="16" rx="2" fill="none" stroke="#e2c06a" strokeWidth="3.5" />
      {/* waving arm (right side) */}
      <g className="mikolaj-reka">
        <path d="M120 122c10-6 18-20 22-36l12 4c-3 20-12 38-26 46z" fill="url(#mk-czerwien)" />
        <rect x="138" y="80" width="18" height="9" rx="4" transform="rotate(16 147 84)" fill="#fff8ee" />
        <circle cx="150" cy="72" r="9" fill="#7a1119" stroke="#fff8ee" strokeWidth="1.5" />
      </g>
      {/* hat */}
      <path d="M44 58c4-30 26-48 52-44 16 3 28 16 34 34l-14 6c-6-12-14-18-22-18z" fill="url(#mk-czerwien)" />
      <circle cx="132" cy="52" r="9" fill="#fff8ee" />
      <rect x="38" y="52" width="86" height="16" rx="8" fill="#fff8ee" />
      {/* face */}
      <ellipse cx="81" cy="80" rx="26" ry="22" fill="url(#mk-twarz)" />
      <circle cx="61" cy="86" r="6" fill="#f59b9b" opacity="0.55" />
      <circle cx="101" cy="86" r="6" fill="#f59b9b" opacity="0.55" />
      <path d="M68 78q4-4 8 0M86 78q4-4 8 0" stroke="#3a2a22" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M60 70q6-5 12-2M90 68q6-3 12 2" stroke="#fff8ee" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* beard and moustache */}
      <path
        d="M52 88c-4 16 2 34 14 42 6 4 10 10 15 10s9-6 15-10c12-8 18-26 14-42-6 6-14 8-29 8s-23-2-29-8z"
        fill="#fff8ee"
      />
      <path d="M81 94c-6-6-18-6-24 0 8 6 18 4 24 0zm0 0c6-6 18-6 24 0-8 6-18 4-24 0z" fill="#ffffff" stroke="#e9e1d4" strokeWidth="1" />
      <ellipse cx="81" cy="89" rx="6" ry="5" fill="#ef9a86" />
      <path d="M74 104q7 5 14 0" stroke="#b5544a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Santa peeking up from the bottom-right corner; a click sends him away for this visit. */
export function Mikolaj() {
  const swieta = useSwieta();
  const pathname = usePathname();
  const [widoczny, setWidoczny] = useState(false);
  const [ukryty, setUkryty] = useState(false);

  useEffect(() => {
    if (!swieta) return;
    try {
      if (sessionStorage.getItem("rf_mikolaj_ukryty")) return setUkryty(true);
    } catch {}
    const id = window.setTimeout(() => setWidoczny(true), 2500);
    return () => window.clearTimeout(id);
  }, [swieta]);

  if (!swieta || ukryty || pathname?.startsWith("/admin")) return null;

  const schowaj = () => {
    setWidoczny(false);
    try {
      sessionStorage.setItem("rf_mikolaj_ukryty", "1");
    } catch {}
    window.setTimeout(() => setUkryty(true), 700);
  };

  return (
    <button
      type="button"
      onClick={schowaj}
      aria-label="Schowaj Mikołaja"
      title="Ho ho ho! Wesołych Świąt"
      className={`mikolaj-zerka fixed bottom-0 right-3 z-40 w-20 md:right-6 md:w-28 transition-transform duration-700 ease-out ${
        widoczny ? "translate-y-[18%]" : "translate-y-full"
      }`}
    >
      <MikolajSvg className="block w-full drop-shadow-[0_-6px_18px_rgba(0,0,0,0.45)]" />
    </button>
  );
}

/** Small decorated tree with blinking lights in the bottom-left corner (desktop only). */
export function Choinka() {
  const swieta = useSwieta();
  const pathname = usePathname();
  if (!swieta || pathname?.startsWith("/admin")) return null;

  const swiatla = [
    [58, 44], [44, 60], [70, 58], [52, 76], [36, 92], [64, 90], [80, 84], [48, 108],
    [28, 124], [60, 120], [86, 116], [40, 140], [72, 138], [94, 146], [22, 152], [56, 154],
  ];
  const bombki = [
    [50, 66, "#c9a84c"], [74, 72, "#8e1b2a"], [42, 98, "#8e1b2a"], [76, 102, "#c9a84c"],
    [34, 132, "#c9a84c"], [64, 128, "#8e1b2a"], [88, 134, "#c9a84c"], [48, 150, "#8e1b2a"],
  ] as const;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed bottom-0 left-4 z-40 hidden w-24 lg:block xl:w-28">
      <svg viewBox="0 0 120 200" className="block w-full drop-shadow-[0_0_24px_rgba(201,168,76,0.25)]">
        <defs>
          <linearGradient id="ch-igly" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2f7a4b" />
            <stop offset="1" stopColor="#123d25" />
          </linearGradient>
        </defs>
        <path d="M60 22 34 62h12L22 100h14L12 140h16L4 168h112L92 140h16L84 100h14L74 62h12z" fill="url(#ch-igly)" />
        <path d="M30 70q30 14 60-6M22 110q38 16 76-8M14 150q46 14 92-10" stroke="#e2c06a" strokeWidth="1.6" fill="none" opacity="0.7" />
        {bombki.map(([x, y, k], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill={k} stroke="#fff3" strokeWidth="1" />
        ))}
        {swiatla.map(([x, y], i) => (
          <circle
            key={i}
            className="choinka-swiatlo"
            cx={x}
            cy={y}
            r="2.2"
            fill={KOLORY_LAMPEK[i % KOLORY_LAMPEK.length]}
            style={{ animationDelay: `${(i % 6) * 0.3}s` }}
          />
        ))}
        <path
          className="choinka-gwiazda"
          d="M60 4l4.4 9 9.9 1.4-7.2 7 1.7 9.8L60 26.6l-8.8 4.6 1.7-9.8-7.2-7 9.9-1.4z"
          fill="#ffd36b"
        />
        <path d="M44 168h32l-4 28H48z" fill="#c9a84c" />
        <rect x="40" y="166" width="40" height="6" rx="2" fill="#e2c06a" />
      </svg>
    </div>
  );
}

/** Synthesised sleigh-bell jingle (Web Audio, no file needed). Browsers only allow sound after the visitor
 *  has interacted with the page, so if it is blocked it plays on their first click or key press instead. */
export function zagrajDzwoneczki() {
  if (typeof window === "undefined") return;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();

  const graj = () => {
    const start = ctx.currentTime + 0.05;
    // "Jingle bells, jingle bells, jingle all the way": E E E, E E E, E G C D E
    const melodia: [number, number][] = [
      [659, 0], [659, 0.18], [659, 0.36], [659, 0.72], [659, 0.9], [659, 1.08],
      [659, 1.44], [784, 1.62], [523, 1.8], [587, 2.0], [659, 2.2],
    ];
    const glosnosc = ctx.createGain();
    glosnosc.gain.value = 0.18;
    glosnosc.connect(ctx.destination);
    for (const [f, t] of melodia) {
      for (const [mnoznik, poziom] of [[1, 1], [2.76, 0.35], [5.4, 0.15]] as const) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = f * mnoznik;
        g.gain.setValueAtTime(0, start + t);
        g.gain.linearRampToValueAtTime(poziom, start + t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, start + t + 0.9);
        osc.connect(g).connect(glosnosc);
        osc.start(start + t);
        osc.stop(start + t + 1);
      }
    }
    // Sleigh-bell shimmer: short bursts of high filtered noise on every beat.
    const szum = ctx.createBuffer(1, ctx.sampleRate * 0.12, ctx.sampleRate);
    const dane = szum.getChannelData(0);
    for (let i = 0; i < dane.length; i++) dane[i] = (Math.random() * 2 - 1) * (1 - i / dane.length);
    for (let t = 0; t < 2.6; t += 0.18) {
      const src = ctx.createBufferSource();
      const filtr = ctx.createBiquadFilter();
      const g = ctx.createGain();
      src.buffer = szum;
      filtr.type = "highpass";
      filtr.frequency.value = 6000;
      g.gain.value = 0.25;
      src.connect(filtr).connect(g).connect(glosnosc);
      src.start(start + t);
    }
    window.setTimeout(() => ctx.close().catch(() => {}), 4000);
  };

  if (ctx.state === "running") return graj();
  const poKliknieciu = () => {
    window.removeEventListener("pointerdown", poKliknieciu);
    window.removeEventListener("keydown", poKliknieciu);
    ctx.resume().then(graj).catch(() => {});
  };
  window.addEventListener("pointerdown", poKliknieciu);
  window.addEventListener("keydown", poKliknieciu);
}
