"use client";

import { useEffect, useState } from "react";

// Christmas look turns itself on from 1 December to 6 January — no deploy needed to switch it off.
export function czySwieta(d: Date = new Date()): boolean {
  const m = d.getMonth();
  return m === 11 || (m === 0 && d.getDate() <= 6);
}

// Pages are prerendered at build time, so the season is decided in the browser after it loads.
export function useSwieta(): boolean {
  const [swieta, setSwieta] = useState(false);
  useEffect(() => setSwieta(czySwieta()), []);
  return swieta;
}
