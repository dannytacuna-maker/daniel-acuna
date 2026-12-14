"use client";

import { useEffect, useRef } from "react";

// The V2 print already contains the dots. Resample small patches of its
// translucent edges so the texture moves without a second halftone screen.
export function TempleGrain({ active, landscape = false }: { active: boolean; landscape?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = ref.current!;
    const image = canvas.parentElement!.querySelector("img")!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const width = landscape ? 1024 : 900;
    const height = landscape ? 576 : 600;
    let visible = false;
    const stage = landscape ? canvas.closest("[data-fuji-story]") : null;
    let timer: number | undefined;
    const edges: number[] = [];
    // Precompute a few displaced edge frames instead of issuing thousands
    // of tiny image draws while the browser is scaling the scene.
    const frames: ImageData[] = [];
    let last = 0;

    function sample() {
      if (!ctx || !image.naturalWidth || motion.matches || frames.length) return;
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(image, 0, 0, width, height);
      const pixels = ctx.getImageData(0, 0, width, height).data;
      ctx.clearRect(0, 0, width, height);
      for (let y = 4; y < height - 4; y += 4) {
        for (let x = 4; x < width - 4; x += 4) {
          const alpha = pixels[4 * (y * width + x) + 3];
          if (alpha > 18 && alpha < 225) edges.push(y * width + x);
        }
      }
      const source = new Uint32Array(pixels.buffer);
      for (let frame = 0; frame < 5; frame++) {
        const output = ctx.createImageData(width, height);
        const data = new Uint32Array(output.data.buffer);
        for (const point of edges) {
          if (Math.random() > 0.28) continue;
          const shift = Math.random() > 0.5 ? 2 : -2;
          for (let row = point; row < point + width * 4; row += width) {
            data.set(source.subarray(row, row + 4), row + shift);
          }
        }
        frames.push(output);
      }
    }

    function draw() {
      last = (last + 1 + Math.floor(Math.random() * 4)) % frames.length;
      ctx?.putImageData(frames[last], 0, 0);
    }

    function update() {
      clearInterval(timer);
      ctx?.clearRect(0, 0, width, height);
      if (stage && !stage.hasAttribute("data-texture")) return;
      if (!visible || motion.matches || document.hidden) return;
      if (!frames.length) sample();
      if (!frames.length || !edges.length) return;
      timer = window.setInterval(draw, 100);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(canvas);
    const zoom = new MutationObserver(update);
    if (stage) zoom.observe(stage, { attributes: true, attributeFilter: ["data-texture"] });
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    if (!image.complete) image.addEventListener("load", update, { once: true });
    return () => {
      observer.disconnect();
      zoom.disconnect();
      clearInterval(timer);
      ctx.clearRect(0, 0, width, height);
      image.removeEventListener("load", update);
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [active, landscape]);

  return <canvas className="temple-grain" style={{ opacity: 0.62 }} ref={ref} />;
}
