"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { useReveal } from "@/lib/animations";
import { useSwieta } from "@/lib/sezon";
import { site } from "@/lib/site";

const ZDJECIA = [
  { src: "/images/swieta/stroik-czerwony.jpg", alt: "Czerwony stroik świąteczny z różami i ostrokrzewem", klasa: "row-span-2" },
  { src: "/images/swieta/stroik-swiece.jpg", alt: "Stroik adwentowy z czterema białymi świecami", klasa: "col-span-2" },
  { src: "/images/swieta/wieniec-zloty.jpg", alt: "Wieniec ze złotych bombek", klasa: "" },
  { src: "/images/swieta/flowerbox-swiateczny.jpg", alt: "Świąteczny flowerbox z choinką i białymi kwiatami", klasa: "" },
  { src: "/images/swieta/kompozycja-wazon.jpg", alt: "Świąteczna kompozycja z czerwonymi owocami w wazonie", klasa: "" },
  { src: "/images/swieta/sanie-prezenty.jpg", alt: "Dekoracja z saniami i prezentami w kwiaciarni", klasa: "col-span-2" },
];

// Days until Christmas Eve, then a greeting until 6 January.
function useOdliczanie() {
  const [stan, setStan] = useState<{ dni: number | null; napis: string }>({ dni: null, napis: "" });
  useEffect(() => {
    const teraz = new Date();
    const dzis = new Date(teraz.getFullYear(), teraz.getMonth(), teraz.getDate());
    if (teraz.getMonth() === 11 && teraz.getDate() < 24) {
      const wigilia = new Date(teraz.getFullYear(), 11, 24);
      const dni = Math.round((wigilia.getTime() - dzis.getTime()) / 86_400_000);
      setStan({ dni, napis: dni === 1 ? "dzień do Wigilii" : "dni do Wigilii" });
    } else if (teraz.getMonth() === 11 && teraz.getDate() === 24) {
      setStan({ dni: null, napis: "Wigilia już dziś" });
    } else if (teraz.getMonth() === 11) {
      setStan({ dni: null, napis: "Wesołych Świąt" });
    } else {
      setStan({ dni: null, napis: "Szczęśliwego Nowego Roku" });
    }
  }, []);
  return stan;
}

export default function SwietaSekcja() {
  const swieta = useSwieta();
  return swieta ? <Sekcja /> : null;
}

// Mounted only in season, so the reveal observer attaches to an element that exists.
function Sekcja() {
  const { dni, napis } = useOdliczanie();
  const [ref, visible] = useReveal<HTMLDivElement>(0.15);

  const tel = site.phone.replace(/\s/g, "");

  return (
    <section className="relative overflow-hidden border-t border-gold/10 bg-dark-800 py-20 px-6 md:px-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 20% 30%, rgba(160,30,40,0.18) 0%, transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(201,168,76,0.08) 0%, transparent 55%)" }}
      />
      <div
        ref={ref}
        className={`relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[5fr_6fr] transition-all duration-1000 ease-out ${
          visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="text-center md:text-left">
          <p className="mb-4 font-jost text-xs uppercase tracking-[0.5em] text-gold">Boże Narodzenie</p>
          <h2 className="font-cormorant text-4xl font-light leading-tight text-cream md:text-5xl">
            Święta pachnące
            <br />
            <span className="italic text-gold">jedliną i różami</span>
          </h2>
          <div className="mx-auto my-8 w-12 h-px bg-gold md:mx-0" />

          {napis && (
            <div className="mb-8 inline-flex items-baseline gap-4 border border-gold/30 px-6 py-4">
              {dni !== null && <span className="font-cormorant text-6xl leading-none text-gold tabular-nums">{dni}</span>}
              <span className="font-jost text-xs uppercase tracking-[0.3em] text-cream/70">{napis}</span>
            </div>
          )}

          <p className="mx-auto mb-10 max-w-md font-jost text-sm leading-relaxed text-cream/60 md:mx-0">
            Stroiki, wieńce adwentowe, świąteczne bukiety i flowerboxy — wiązane ręcznie w naszej pracowni. Zamów
            telefonicznie albo odbierz gotowy bukiet o każdej porze w jednym z sześciu kwiatomatów, czynnych 24/7 także
            w święta.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row md:items-start">
            <a
              href={`tel:${tel}`}
              className="inline-flex items-center gap-3 bg-gold px-7 py-3.5 font-jost text-xs uppercase tracking-widest text-dark transition-colors hover:bg-gold/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              <Phone size={14} /> Zamów stroik: {site.phone.replace("+48 ", "")}
            </a>
            <Link
              href="/kwiatomaty"
              className="inline-flex items-center gap-3 border border-gold/40 px-7 py-3.5 font-jost text-xs uppercase tracking-widest text-gold transition-colors hover:border-gold hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Kwiatomaty 24/7 <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="grid auto-rows-[120px] grid-cols-3 gap-3 sm:auto-rows-[150px]">
          {ZDJECIA.map((z, i) => (
            <div
              key={z.src}
              className={`group relative overflow-hidden rounded-[2px] ring-1 ring-gold/15 ${z.klasa} transition-all duration-700 ease-out ${
                visible ? "scale-100 opacity-100" : "scale-95 opacity-0"
              }`}
              style={{ transitionDelay: visible ? `${200 + i * 110}ms` : "0ms" }}
            >
              <img
                src={z.src}
                alt={z.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
