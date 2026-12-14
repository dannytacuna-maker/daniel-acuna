"use client";

import { TempleGrain } from "./TempleGrain";
import Image from "next/image";
import { useLayoutEffect, useRef, useEffect, useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { ProjectScreen, WorkShowcase } from "./WorkShowcase";
import coords from "@/lib/fuji-screen.json";
import { useTheme } from "./ThemeProvider";
import styles from "./FujiStory.module.css";

const screen = coords.screen_normalized;
const aspect = coords.image.width / coords.image.height;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

// Stagger the ten supplied sprite shapes at different depths and phases.
const petals = Array.from({ length: 22 }, (_, i) => ({
  left: (9 + (i * 37) % 79) + "%",
  width: (1.1 + (i * 7 % 13) / 10) + "%",
  backgroundPosition: ((i % 5) * 25) + "% " + (i % 10 < 5 ? 0 : 100) + "%",
  animationDelay: (-i * 3.73) + "s",
  animationDuration: (9 + i * 5 % 9) + "s",
  scale: i % 2 ? "1" : "-1 1",
}));

export function FujiStory({ name }: { name: string }) {
  const { hour, layers } = useTheme();
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  const { locale } = useLanguage();
  const [work, setWork] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const reel = useRef<HTMLVideoElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const details = useRef<HTMLDivElement>(null);
  const unit = useRef(0);
  const languageTime = useRef(0);

  const open = useCallback(() => {
    const section = track.current!;
    setIndex(0);
    const start = section.getBoundingClientRect().top + scrollY + unit.current * 2;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setWork(true);
      return;
    }
    // Complete the pullback first, including entries from the main menu.
    section.dataset.entering = "";
    window.scrollTo({ top: start, behavior: "auto" });
    const begin = performance.now();
    function arrive() {
      if (!section.isConnected || !section.hasAttribute("data-entering")) return;
      if (Math.abs(scrollY-start) < 3) {
        delete section.dataset.entering;
        setWork(true);
      } else if (performance.now()-begin < 2100) requestAnimationFrame(arrive);
      else delete section.dataset.entering;
    }
    arrive();
  }, []);

  const exit = useCallback(() => {
    const next = document.getElementById("skills");
    if (!next) return;
    next.tabIndex = -1;
    next.focus({ preventScroll: true });
    requestAnimationFrame(() => next.scrollIntoView());
  }, []);

  useEffect(() => {
    const navigate = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest('a[href="#work"]')) return;
      event.preventDefault();
      open();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && work && !document.querySelector('[aria-expanded="true"]')) {
        if (!track.current?.matches(":has([data-visible])")) return;
        window.scrollTo({top: scrollY + track.current.getBoundingClientRect().top + (reduced ? 0 : 2 * unit.current), behavior: "instant"});
        setWork(false);
        trigger.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("click", navigate);
    window.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", navigate);
      window.removeEventListener("keydown", escape);
    };
  }, [open, work, reduced]);

  useEffect(() => {
    if (location.hash !== "#work") return;
    const frame = requestAnimationFrame(open);
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (work) {
      if (track.current && matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.scrollTo({ top: scrollY + track.current.getBoundingClientRect().top, behavior: "instant" });
      }
      details.current?.focus({ preventScroll: true });
    }
    else if (document.activeElement === document.body && trigger.current?.matches("[data-ready=true]")) {
      trigger.current.focus({preventScroll:true});
    }
  }, [work]);

  useEffect(() => {
    const video = reel.current!;
    if (playing && !work && !reduced) video.play().catch(() => {});
    else video.pause();
  }, [playing, work, locale, reduced, loaded]);

  useLayoutEffect(() => {
    const section = track.current!;
    const view = stage.current!;
    const text = title.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;
    let startWidth = 0, endWidth = 0, endScale = 1, travel = 1;
    let previous = -1;
    let wasInFrame = false;
    let reelLoaded = false;
    let position = 0;

    function paint() {
      frame = 0;
      if (unit.current !== view.parentElement!.offsetHeight) return;
      const distance = -section.getBoundingClientRect().top;
      position = distance / unit.current;
      const progress = motion.matches ? 1 : clamp(distance / travel);
      const inFrame = visible && distance < section.offsetHeight - 0.1 * unit.current && distance > -unit.current;
      if (previous === progress && inFrame === wasInFrame) return;
      wasInFrame = inFrame;
      view.toggleAttribute("data-reel", inFrame && progress >= 0.25 && !motion.matches);
      setPlaying(inFrame && progress >= 0.25);
      setReady(inFrame && progress >= 0.55);
      if (inFrame && !motion.matches && !reelLoaded) {
        reelLoaded = true;
        setLoaded(true);
      }
      if (work) {
        if (!motion.matches && distance < travel - 0.12 * unit.current) setWork(false);
      }
      if (progress === previous) return;
      previous = progress;

      // Ease into a logarithmic pullback so the close-up does not rush past.
      const t = progress * progress * (3 - 2 * progress);
      const width = startWidth * Math.pow(endWidth / startWidth, t);
      const offset = (screen.cy - 0.5) * endWidth / aspect * t;
      const opacity = clamp(progress / 0.13);
      view.style.setProperty("--zoom", String(width / endWidth));
      view.style.setProperty("--offset", offset + "px");
      view.style.setProperty("--name-scale", String(Math.pow(endScale, t)));
      view.style.setProperty("--reveal", String(opacity));
      view.style.setProperty("--petals", String(clamp((progress - 0.26) / 0.34)));
      section.toggleAttribute("data-texture", progress > 0.55);
      view.toggleAttribute("data-petals", progress > 0.26);
      view.toggleAttribute("data-lit", opacity >= 0.48);
    }

    function measure() {
      cancelAnimationFrame(frame);
      const w = view.clientWidth, h = view.clientHeight;
      if (!w || !h) return;
      // Begin just inside the bezel. On tall screens keep the peak and whole laptop in frame.
      startWidth = Math.max(w / screen.w, h * aspect / screen.h) * 1.015;
      endWidth = Math.min(h * aspect, w * 2.1);
      endScale = Math.min(1, (endWidth * screen.w * 0.59) / text.offsetWidth);
      const pin = view.parentElement!.offsetHeight;
      if (work && !motion.matches && unit.current !== pin && position >= 1.88 && position < 3) {
        window.scrollTo({top: scrollY + section.getBoundingClientRect().top + pin * position, behavior: "instant"});
      }
      unit.current = pin;
      travel = pin * 2;
      setReduced(motion.matches);
      const stacked = w < 800 && window.matchMedia("(orientation: portrait)").matches;
      const target = Math.min(w * (stacked ? 0.86 : 0.46), h * (stacked ? 0.58 : 0.94));
      view.style.setProperty("--device-scale", String(target / (endWidth * 0.368)));
      view.style.setProperty("--device-y", (h * (stacked ? -0.29 : -0.04) - (screen.cy - 0.5) * endWidth / aspect) + "px");
      view.style.setProperty("--landscape-width", endWidth + "px");
      previous = -1;
      paint();
    }

    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(paint);
    }

    const resize = new ResizeObserver(measure);
    resize.observe(view);
    resize.observe(text);
    resize.observe(section);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      view.toggleAttribute("data-visible", visible);
      if (visible) schedule();
      else {
        previous = -1;
        setPlaying(false);
        setReady(false);
      }
    });
    intersection.observe(section);
    window.addEventListener("scroll", schedule, { passive: true });
    motion.addEventListener("change", measure);
    measure();
    return () => {
      resize.disconnect();
      intersection.disconnect();
      window.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", measure);
      cancelAnimationFrame(frame);
    };
  }, [work]);

  return (
    <section data-fuji-story="" data-work={work} ref={track} className={styles.story} aria-label={name}>
      <div className={styles.pin}>
        <div ref={stage} className={styles.stage} data-work={work}>
          <div className={styles.camera}>
          <div className={styles.scene} aria-hidden="true"
            style={{ top: `calc(50% + var(--offset))`, transformOrigin: `50% ${screen.cy * 100}%`,
              transform: `translate(-50%, -${screen.cy * 100}%) scale(var(--zoom))` }}>
            <div className={styles.world}>
            {layers.map(layer => (
              <div key={layer} className={styles.art} data-active={layer === hour}>
                <Image src={`/fuji/landscape-${layer}.webp?v=2`}
                  width={2560} height={1440} alt="" unoptimized />
                <TempleGrain landscape active={layer === hour} />
              </div>
            ))}
            <div className={styles.petals}>
              {petals.map((style, index) => (
                <i key={index} style={{ ...style, backgroundImage: `url(/fuji/petals-${hour}.png)` }} />
              ))}
            </div>
            </div>
            <div className={styles.device}>
              {layers.map(layer => (
                <Image key={layer} src={`/fuji/landscape-${layer}.webp?v=2`}
                  width={2560} height={1440} alt="" unoptimized
                  className={styles.art} data-active={layer === hour} />
              ))}
            </div>
            <div className={styles.screen} style={{
              left: screen.x*100+"%", top: screen.y*100+"%", width: screen.w*100+"%", height: screen.h*100+"%",
            }}>
              <video ref={reel} className={styles.reel} loop muted playsInline preload="metadata"
                src={loaded ? `/fuji/reel-${locale}.mp4` : undefined}
                onLoadedMetadata={event => {
                  event.currentTarget.currentTime = languageTime.current;
                }}
                onTimeUpdate={event => {
                  if (event.currentTarget.readyState >= 2) languageTime.current = event.currentTarget.currentTime;
                }}
                onLoadStart={() => stage.current?.removeAttribute("data-video")}
                onPlaying={() => stage.current?.setAttribute("data-video", "")} />
              {work && <ProjectScreen index={index} playing={playing && !reduced} />}
            </div>
          </div>
          </div>
          <h2 className={styles.name} ref={title}>{name}</h2>
          <button type="button" ref={trigger} className={styles.explore}
            data-ready={ready && !work} disabled={!ready || work} onClick={open}>
            <span>{locale === "es" ? "Ver proyectos" : "See the work"} <ArrowUpRight size={17}/></span>
          </button>
          <div className={styles.work} ref={details} tabIndex={-1} inert={!work}>
            <WorkShowcase index={index} go={setIndex} exit={exit} />
          </div>
        </div>
      </div>
    </section>
  );
}
