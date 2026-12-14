"use client";

import { createContext, useContext, useSyncExternalStore, useRef, useState, type ReactNode } from "react";
import { HOUR_STORAGE_KEY, isHour, type Hour } from "@/lib/theme";

type ThemeContextValue = {
  hour: Hour;
  layers: Hour[];
  setHour: (hour: Hour) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

// The pre-paint script sets the saved hour before React hydrates.
const subscribe = () => () => {};
const readInitialHour = (): Hour => {
  const value = document.documentElement.dataset.hour;
  return isHour(value) ? value : "midnight";
};
const serverHour = (): Hour => "midnight";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const initial = useSyncExternalStore(subscribe, readInitialHour, serverHour);
  const [selection, select] = useState<{ hour: Hour; layers: Hour[] } | null>(null);
  const { hour, layers } = selection ?? { hour: initial, layers: [initial] };
  const request = useRef(0);

  async function setHour(next: Hour) {
    const token = ++request.current;
    if (next === hour) return;

    // Decode before changing the palette so the architecture and sky move together.
    const image = new Image();
    const width = matchMedia("(max-width: 560px)").matches ? 960 : 1920;
    image.src = `/hero/temple-${next}-${width}.webp?v=2`;
    // Keep the current scenery visible until its replacement is decoded.
    const story = document.querySelector("[data-fuji-story]")?.getBoundingClientRect();
    const ready = [image.decode()];
    if (story && story.top < innerHeight && story.bottom > 0) {
      const landscape = new Image();
      landscape.src = `/fuji/landscape-${next}.webp?v=2`;
      ready.push(landscape.decode());
    }
    try {
      await Promise.all(ready);
    } catch {
      return;
    }
    if (token !== request.current) return;
    const root = document.documentElement;
    root.dataset.blend = "";
    root.dataset.hour = next;
    select({ hour: next, layers: layers.includes(next) ? layers : [...layers, next] });
    try {
      localStorage.setItem(HOUR_STORAGE_KEY, next);
    } catch {
      // The selected hour still works when storage is disabled.
    }
  }

  return <ThemeContext.Provider value={{ hour, layers, setHour }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}
