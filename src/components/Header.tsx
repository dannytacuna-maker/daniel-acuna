"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Moon, Sun, Sunrise, Sunset } from "lucide-react";
import { content } from "@/lib/content";
import { HOURS, hourLabels } from "@/lib/theme";
import { useLanguage } from "./LanguageProvider";
import { NavIcon } from "./NavIcon";
import { useTheme } from "./ThemeProvider";
import { Burn } from "./Burn";

const links = ["work", "about", "contact"] as const;
const skies = { midnight: Moon, dawn: Sunrise, daylight: Sun, dusk: Sunset };

export function Header() {
  const { locale, setLocale } = useLanguage();
  const { hour, setHour } = useTheme();
  const nav = content.nav[locale];
  const es = locale === "es";
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: Event) => {
      const node = event.target as Node;
      if (!menu.current?.contains(node) && !trigger.current?.contains(node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      menu.current?.querySelectorAll("animate").forEach((icon, index) => {
        icon.beginElementAt(0.35 + index * 0.1);
      });
    }
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  const Sky = skies[hour];
  const next = HOURS[(HOURS.indexOf(hour) + 1) % HOURS.length];

  return (
    <header className="site-header">
      <a href="#content" className="skip-link">{nav.skip}</a>
      <a href="#top" className="site-brand">DA</a>
      <div className="rail-tools">
        <button type="button" className="hour-cycle" onClick={() => setHour(next)}
          aria-label={(es ? "Cambiar a " : "Switch to ") + hourLabels[next][locale]}
          title={hourLabels[hour][locale]}>
          <Sky key={hour} size={19} strokeWidth={1.6} />
        </button>
        {(["en", "es"] as const).map(lang => (
          <button key={lang} type="button" className="lang" aria-pressed={lang === locale}
            onClick={() => setLocale(lang)}>{lang}</button>
        ))}
        <button type="button" className="rail-menu-trigger" ref={trigger} onClick={() => setOpen(value => !value)}
          aria-expanded={open} aria-controls={id}
          aria-label={open ? (es ? "Cerrar menú" : "Close menu") : (es ? "Abrir menú" : "Open menu")}>
          <span aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>
        </button>
      </div>
      <div aria-hidden="true" className="menu-shade" data-open={open} />
      <div id={id} ref={menu} className="rail-menu-panel" inert={!open} aria-hidden={!open}>
        <Burn panel active={open} />
        <nav aria-label={es ? "Secciones" : "Sections"}>
          {links.map(key => <NavIcon key={key} kind={key} label={nav[key]} href={"#" + key}
            onNavigate={() => setOpen(false)} />)}
        </nav>
        <div className="rail-menu-hour" role="group" aria-label={es ? "Hora" : "Hour"}>
          {HOURS.map(value => {
            const Icon = skies[value];
            return (
              <button type="button" key={value} aria-pressed={value === hour}
                aria-label={hourLabels[value][locale]}
                title={hourLabels[value][locale]}
                onClick={() => { setOpen(false); setHour(value); }}>
                <Icon size={22} strokeWidth={1.5} />
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
