import { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  offsetX: number;
  offsetY: number;
  lift: number;
  shade: number;
}

export default function DotField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.closest("section");
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cursor = { x: 0, y: 0, active: false };
    let width = 0, height = 0;
    let dots: Dot[] = [];
    let visible = false;
    let frame = 0;
    let last = 0;
    let time = 0;
    let idleSince = 0;

    function wake() {
      idleSince = 0;
      if (!frame && visible && !document.hidden && !motion.matches) {
        frame = requestAnimationFrame(draw);
      }
    }

    function draw(now: number) {
      frame = 0;
      if (!visible || document.hidden || motion.matches) return;
      // Stop painting a stationary background after a short period of inactivity.
      if (!idleSince) idleSince = now;
      if (now - idleSince >= 4200) return;
      const dt = Math.min(48, now - last);
      // Keep idle movement gentle and save work when nobody is interacting.
      if (!cursor.active && dt < 30) {
        frame = requestAnimationFrame(draw);
        return;
      }
      last = now;
      time += dt * 0.001;
      const step = 1 - Math.exp(-dt / (cursor.active ? 75 : 155));
      const dark = document.documentElement.dataset.theme !== "light";
      const ink = dark ? "#ddd9d4" : "#35312c";
      const hot = dark ? "#ff7a42" : "#bf410e";
      const reach = Math.min(185, width * 0.32);
      ctx.clearRect(0, 0, width, height);
      for (const dot of dots) {
        // Two travelling waves give the grid a slow, irregular breathing motion.
        const wave = Math.sin(dot.x * 0.012 + dot.y * 0.009 - time * 0.95);
        const swell = Math.cos(dot.y * 0.021 - dot.x * 0.006 + time * 0.66);
        const dx = dot.x - cursor.x;
        const dy = dot.y - cursor.y;
        const distance = (dx * dx + dy * dy) / (reach * reach);
        const force = cursor.active && distance < 1 ? (1 - distance) ** 3 : 0;
        // Ease each dot independently so a fast pass leaves a short, soft wake.
        dot.lift += (force - dot.lift) * step;
        dot.offsetX += ((dx - dy * 0.18) * force * 0.69 - dot.offsetX) * step;
        dot.offsetY += ((dy + dx * 0.18) * force * 0.69 - dot.offsetY) * step;
        const x = dot.x + dot.offsetX + swell * 2.3;
        const y = dot.y + dot.offsetY + wave * 3.1;
        const radius = 1.02 + 0.19 * wave + 0.15 * swell + 3.6 * dot.lift;
        ctx.globalAlpha = Math.min(0.9, dot.shade * (1 + 0.26 * wave + 0.25 * swell) + dot.lift * 0.71);
        ctx.fillStyle = dot.lift > 0.11 ? hot : ink;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    }

    function resize() {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const scale = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      wake();
      const spacing = Math.max(17, Math.round(width / 76));
      dots = [];
      for (let y = 0; y < height + spacing; y += spacing) {
        for (let x = 0; x < width + spacing; x += spacing) {
          const edge = Math.min(1, y / 85, (height - y) / 85);
          const emphasis = width < 740 ? y / height : x / width;
          const shade = Math.max(0, edge) * (0.05 + 0.2 * emphasis ** 2);
          dots.push({ x, y, shade, offsetX: 0, offsetY: 0, lift: 0 });
        }
      }
    }

    function track(event: PointerEvent) {
      const box = canvas.getBoundingClientRect();
      cursor.x = event.clientX - box.left;
      cursor.y = event.clientY - box.top;
      cursor.active = true;
      wake();
    }

    function leave() {
      if (!cursor.active) return;
      cursor.active = false;
      wake();
    }
    function release(event: PointerEvent) { if (event.pointerType !== "mouse") leave(); }
    function sync() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      cursor.active = false;
      if (visible && !document.hidden && !motion.matches) wake();
      else ctx.clearRect(0, 0, width, height);
    }

    const sizeObserver = new ResizeObserver(resize);
    const colorObserver = new MutationObserver(wake);
    colorObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize();
    sizeObserver.observe(canvas);
    viewport.observe(canvas);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("blur", leave);
    window.addEventListener("scroll", leave, { passive: true });
    section.addEventListener("pointermove", track, { passive: true });
    section.addEventListener("pointerdown", track, { passive: true });
    section.addEventListener("pointerup", release);
    section.addEventListener("pointerleave", leave);
    section.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      colorObserver.disconnect();
      viewport.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("blur", leave);
      window.removeEventListener("scroll", leave);
      section.removeEventListener("pointermove", track);
      section.removeEventListener("pointerdown", track);
      section.removeEventListener("pointerup", release);
      section.removeEventListener("pointerleave", leave);
      section.removeEventListener("pointercancel", leave);
    };
  }, []);

  return <canvas ref={canvasRef} className="dot-field" aria-hidden="true" />;
}
