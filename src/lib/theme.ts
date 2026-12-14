export const HOURS = ["midnight", "dawn", "daylight", "dusk"] as const;

export type Hour = (typeof HOURS)[number];

export const HOUR_STORAGE_KEY = "da-hour";

export const hourLabels: Record<Hour, { en: string; es: string }> = {
  midnight: { en: "Midnight", es: "Medianoche" },
  dawn: { en: "Dawn", es: "Amanecer" },
  daylight: { en: "Daylight", es: "Día" },
  dusk: { en: "Dusk", es: "Atardecer" },
};

export function isHour(value: string | null | undefined): value is Hour {
  return value === "midnight" || value === "dawn" || value === "daylight" || value === "dusk";
}
