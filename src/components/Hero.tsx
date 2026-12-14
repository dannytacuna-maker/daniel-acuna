"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { HOURS, hourLabels } from "@/lib/theme";
import Image from "next/image";
import { TempleGrain } from "./TempleGrain";
import { FujiStory } from "./FujiStory";
import { Burn } from "./Burn";
import { useTheme } from "./ThemeProvider";
import { content } from "@/lib/content";
import { useLanguage } from "./LanguageProvider";

const LEAVES = [
  { left: "8%", size: 14, dur: 16, delay: 0, drift: "36px", spin: "320deg" },
  { left: "18%", size: 18, dur: 18, delay: 2.2, drift: "-28px", spin: "-280deg" },
  { left: "28%", size: 12, dur: 13, delay: 5.1, drift: "48px", spin: "400deg" },
  { left: "40%", size: 16, dur: 17, delay: 1.4, drift: "-42px", spin: "260deg" },
  { left: "55%", size: 20, dur: 19, delay: 3.6, drift: "-55px", spin: "300deg" },
  { left: "68%", size: 13, dur: 14, delay: 9.2, drift: "30px", spin: "-220deg" },
  { left: "78%", size: 17, dur: 16.5, delay: 0.8, drift: "-18px", spin: "360deg" },
  { left: "88%", size: 11, dur: 12.5, delay: 4.4, drift: "44px", spin: "-300deg" },
] as const;

export function Hero() {
  const { locale } = useLanguage();
  const { hour, layers, setHour } = useTheme();
  const next = HOURS[(HOURS.indexOf(hour) + 1) % HOURS.length];
  const firstLayer = layers[0];
  const hero = content.hero[locale];
  const stage = useRef<HTMLElement>(null);
  const leaves = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    const finish = () => {
      stage.current?.removeAttribute("data-intro");
      controller.abort();
    };
    for (const event of ["click", "keydown", "focusin"]) {
      window.addEventListener(event, finish, { capture: true, signal: controller.signal });
    }
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const stageEl = stage.current;
    const leafEl = leaves.current;
    const cursorEl = cursor.current;
    if (!stageEl || !leafEl || !cursorEl) return;

    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");

    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true as const };
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let active = false;
    let wasInside = false;
    const faces = leafEl.getElementsByClassName("hero-leaf-face");

    const paint = () => {
      frame = 0;
      const target = active && fine.matches && !motion.matches
        ? document.elementFromPoint(pointerX, pointerY) : null;
      const inside = !!target && stageEl.contains(target);
      // Measure every leaf before writing transforms to avoid forced layout per leaf.
      const bounds = inside || wasInside ? Array.from(faces, face => face.getBoundingClientRect()) : [];
      wasInside = inside;
      if (cursorEl.hidden !== !target) cursorEl.hidden = !target;
      if (target) {
        const pill = target.closest('[data-ready="true"]');
        const kind = pill ? "work" : target.closest(".stack-grid li") ? "square"
          : target.closest("a, button") ? "link" : "leaf";
        if (cursorEl.dataset.kind !== kind) cursorEl.dataset.kind = kind;
        const x = pill ? Math.max(90, Math.min(innerWidth - 90, pointerX)) : pointerX;
        const y = pill ? Math.max(26, Math.min(innerHeight - 26, pointerY)) : pointerY;
        cursorEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      bounds.forEach((box, i) => {
        const dx = box.left + box.width / 2 - pointerX;
        const dy = box.top + box.height / 2 - pointerY;
        const dist = Math.hypot(dx, dy) || 1;
        const force = inside ? Math.max(0, 1 - dist / 140) * 36 : 0;
        (faces[i] as HTMLElement).style.setProperty("--mx", `${dx / dist * force}px`);
        (faces[i] as HTMLElement).style.setProperty("--my", `${dy / dist * force}px`);
      });
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(paint);
    };

    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      active = event.pointerType === "mouse";
      schedule();
    };

    const onLeave = () => {
      active = false;
      schedule();
    };

    window.addEventListener("pointermove", onMove, options);
    document.documentElement.addEventListener("pointerleave", onLeave, options);
    window.addEventListener("blur", onLeave, options);
    window.addEventListener("scroll", schedule, options);
    window.addEventListener("resize", schedule, options);
    motion.addEventListener("change", schedule, options);
    fine.addEventListener("change", schedule, options);
    const observer = new MutationObserver(schedule);
    const trigger = document.querySelector("[data-fuji-story] [data-ready]");
    if (trigger) observer.observe(trigger, { attributes: true, attributeFilter: ["data-ready"] });
    return () => {
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [firstLayer]);

  return (
    <>
      <section id="top" className="hero-stage" ref={stage} data-intro="">
        <div className="hero-copy">
          <h1>{hero.tagline}</h1>
          <p>{hero.support}</p>
        </div>
        <div className="temple-frame">
          <div className="temple-art" key={firstLayer}>
            <div className="temple-layers">
              {layers.map((layer) => (
                <div className="temple-layer" key={layer} data-active={layer === hour}>
                  <picture>
                    <source media="(max-width: 560px)" srcSet={`/hero/temple-${layer}-960.webp?v=2`} />
                    <Image
                      src={`/hero/temple-${layer}-1920.webp?v=2`}
                      width={1920}
                      height={1280}
                      alt=""
                      unoptimized
                      loading="eager"
                      fetchPriority="high"
                    />
                  </picture>
                  <TempleGrain active={layer === hour} />
                </div>
              ))}
            </div>
            <Burn />
            <button type="button" className="temple-cycle" onClick={() => setHour(next)}
              aria-label={(locale === "es" ? "Cambiar a " : "Switch to ") + hourLabels[next][locale]} />
            <div className="hero-leaves" ref={leaves}>
              {LEAVES.map((leaf, index) => (
                <span
                  key={index}
                  className="hero-leaf"
                  style={
                    {
                      left: leaf.left,
                      "--leaf-size": `${leaf.size}px`,
                      "--leaf-dur": `${leaf.dur}s`,
                      "--leaf-delay": `-${leaf.delay}s`,
                      "--leaf-drift": leaf.drift,
                      "--leaf-spin": leaf.spin,
                    } as CSSProperties
                  }
                >
                  <span className="hero-leaf-face" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div ref={cursor} className="site-cursor" hidden aria-hidden="true">
        <span>{locale === "es" ? "Ver proyectos" : "See the work"} <ArrowUpRight size={17} /></span>
      </div>
      <FujiStory name={hero.title} />
    </>
  );
}
