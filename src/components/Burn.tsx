"use client";

import { useLayoutEffect, useRef } from "react";

// A fixed arrival time per pixel keeps the burn edge coherent between frames.
function burnField(width: number, height: number, panel: boolean) {
  const field = new Float32Array(width * height);
  const noise = new Float32Array(256 * 256);
  let seed = 41;
  for (let i = 0; i < noise.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    noise[i] = seed / 4294967296 - 0.5;
  }
  function sample(x: number, y: number) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const u = x - ix, v = y - iy;
    const i = ix + iy * 256;
    return (noise[i] * (1 - u) + noise[i + 1] * u) * (1 - v)
      + (noise[i + 256] * (1 - u) + noise[i + 257] * u) * v;
  }
  for (let i = 0; i < field.length; i++) {
    const x = (i % width) / width, y = Math.floor(i / width) / height;
    const distance = panel ? Math.hypot(1 - x, y) : Math.hypot((x - 0.5) * 1.4, y - 0.54);
    field[i] = distance + sample(x * 8, y * 6) * 0.18 + sample(x * 31, y * 24) * 0.09
      + sample(x * 113, y * 89) * 0.05 + noise[i % noise.length] * 0.035;
  }
  return field;
}

// Use the same field for the actual card mask and the narrow glowing boundary.
function animatePanel(canvas: HTMLCanvasElement, open: boolean, reduced: boolean) {
  const panel = canvas.parentElement!;
  const ctx = canvas.getContext("2d");
  const mask = document.createElement("canvas");
  const brush = mask.getContext("2d");
  const from = Number(panel.dataset.progress ?? 0);
  const target = Number(open);
  const finish = () => {
    panel.style.visibility = open ? "visible" : "hidden";
    panel.style.maskImage = "";
    panel.dataset.progress = String(target);
    canvas.hidden = true;
  };
  if (!ctx || !brush || reduced || from === target) return finish();

  const width = canvas.width = mask.width = 180;
  const height = canvas.height = mask.height = 156;
  const field = burnField(width, height, true);
  const alpha = brush.createImageData(width, height);
  const glow = ctx.createImageData(width, height);
  const start = performance.now();
  let frame = 0;
  canvas.hidden = false;
  panel.style.visibility = "visible";
  function paint(now: number) {
    const progress = Math.min(1, (now-start) / ((open ? 820 : 560) * Math.abs(target-from)));
    if (progress === 1) return finish();
    const fraction = from + (target-from)*progress;
    panel.dataset.progress = String(fraction);
    const radius = fraction * 1.76 - 0.16;
    for (let i=0; i<field.length; i++) {
      const d = radius-field[i];
      const j = i*4;
      alpha.data[j+3] = d * 11000;
      glow.data[j] = 255;
      glow.data[j+1] = 255 - d*2300;
      glow.data[j+2] = 235 - d*4800;
      glow.data[j+3] = 360 - d*5500;
    }
    brush!.putImageData(alpha,0,0);
    ctx!.putImageData(glow,0,0);
    panel.style.maskImage = 'url("' + mask.toDataURL() + '")';
    frame = requestAnimationFrame(paint);
  }
  paint(start);
  return () => cancelAnimationFrame(frame);
}

export function Burn({ panel = false, active = true }: { panel?: boolean; active?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    const image = host.querySelector("img");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (panel) return animatePanel(canvas, active, motion.matches);
    const ctx = canvas.getContext("2d");
    let frame = 0;
    let paper: Uint8ClampedArray | undefined;
    const controller = new AbortController();
    const options = { signal: controller.signal };

    function finish() {
      cancelAnimationFrame(frame);
      controller.abort();
      canvas.hidden = true;
      host.classList.add("settled");
    }

    function start() {
      if (!ctx || motion.matches || (!panel && !image?.naturalWidth)) return finish();
      host.classList.remove("settled");
      canvas.hidden = false;
      const width = canvas.width = 540;
      const height = canvas.height = 360;

      if (image) canvas.style.maskImage = 'url("' + image.currentSrc + '")';
      const field = burnField(width, height, panel);
      // Preserve the supplied white temple's shading up to the ember front.
      // The existing silhouette mask supplies alpha exactly once.
      if (!panel) {
        const white = new Image();
        white.onload = () => {
          if (controller.signal.aborted) return;
          const source = document.createElement("canvas");
          source.width = width;
          source.height = height;
          const brush = source.getContext("2d");
          brush?.drawImage(white, 0, 0, width, height);
          paper = brush?.getImageData(0, 0, width, height).data;
        };
        white.src = "/hero/temple-white-1080.webp";
      }
      const pixels = ctx.createImageData(width, height);
      const data = pixels.data;
      const startTime = performance.now();
      let previous = -100;
      function paint(now: number) {
        const elapsed = now - startTime;
        const t = elapsed / 3500;
        if (t >= 1) return finish();
        frame = requestAnimationFrame(paint);
        if (elapsed - previous < 24) return;
        previous = elapsed;
        const radius = t * 0.99 - 0.13;
        for (let i = 0; i < field.length; i++) {
          const d = field[i] - radius;
          const j = i * 4;
          if (d > 0.04 && paper && paper[j + 3] > 0) {
            data[j] = paper[j];
            data[j + 1] = paper[j + 1];
            data[j + 2] = paper[j + 2];
            data[j + 3] = 255;
            continue;
          }
          data[j] = 255;
          data[j + 1] = 149 + d * 3400;
          data[j + 2] = 51 + d * 5300;
          data[j + 3] = d < 0 ? 255 + d * 5900 : 255;
        }
        ctx!.putImageData(pixels, 0, 0);
      }
      paint(startTime);
      host.classList.add("settled");
    }

    if (motion.matches) return finish();
    motion.addEventListener("change", finish, options);
    if (!panel) {
      window.addEventListener("keydown", finish, options);
      window.addEventListener("pointerdown", finish, options);
      window.addEventListener("click", finish, { ...options, capture: true });
    }
    if (image && !image.complete) {
      image.addEventListener("load", start, options);
      image.addEventListener("error", finish, options);
    } else start();
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
    };
  }, [panel, active]);

  return <canvas ref={ref} aria-hidden="true" className="burn" />;
}
