import { useEffect, useRef } from 'react';

// Interactive halftone: the image is sampled into a grid of square "pixels"
// sized by darkness. Squares fly in, scatter away from the cursor, turn
// accent near it, and spring back home. Click / tap sends a shockwave.
const ACCENT = '#DE4A2A';

// Current ink colour from the CSS tokens (it flips in dark mode).
const readInk = () => {
  const v = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim();
  return v ? `rgb(${v.split(/\s+/).join(',')})` : '#121212';
};

const RADIUS = 120; // cursor influence (css px)
const PUSH = 2.4; // cursor force
const SPRING = 0.075; // pull back home
const DAMPING = 0.8;

export default function Halftone({ src, delay = 0, className = '', label, theme = 'light' }) {
  const canvasRef = useRef(null);
  const api = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let dots = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    let visible = true;
    let ready = false;
    let started = reduce || delay === 0;
    const pointer = { x: -9999, y: -9999, active: false };
    let ink = readInk();
    const img = new Image();

    const build = (scatter) => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Cell size scales with the canvas so density looks the same everywhere.
      const cell = Math.max(4, Math.round(width / 82));
      const cols = Math.floor(width / cell);
      const rows = Math.floor(height / cell);
      const offX = (width - cols * cell) / 2;
      const offY = height - rows * cell;
      if (cols < 1 || rows < 1) return;

      const sample = document.createElement('canvas');
      sample.width = cols;
      sample.height = rows;
      const sctx = sample.getContext('2d', { willReadFrequently: true });
      sctx.drawImage(img, 0, 0, cols, rows);
      const data = sctx.getImageData(0, 0, cols, rows).data;

      const next = [];
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const i = (r * cols + c) * 4;
          const alpha = data[i + 3] / 255;
          const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
          // Darkness with a little contrast; transparent = paper.
          // Smoothstep contrast: light skin drops to fine dots, features stay bold.
          // Dark mode keeps the same sizing: the portrait reads as a light "negative".
          const t = Math.min(1, Math.max(0, ((1 - lum) * alpha - 0.14) / 0.6));
          const dark = t * t * (3 - 2 * t);
          const size = Math.round(dark * cell * 0.9 * 2) / 2;
          if (size < 1) continue;
          const hx = offX + c * cell + cell / 2;
          const hy = offY + r * cell + cell / 2;
          next.push({
            hx,
            hy,
            size,
            x: scatter ? Math.random() * width : hx,
            y: scatter ? hy + (Math.random() * 0.8 + 0.2) * height : hy,
            vx: 0,
            vy: 0,
          });
        }
      }
      dots = next;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const hot = [];
      const r2 = (RADIUS * 0.55) ** 2;
      ctx.fillStyle = ink;
      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        if (pointer.active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          if (dx * dx + dy * dy < r2) {
            hot.push(d);
            continue;
          }
        }
        const s = d.size;
        ctx.fillRect(d.x - s / 2, d.y - s / 2, s, s);
      }
      if (hot.length) {
        ctx.fillStyle = ACCENT;
        for (let i = 0; i < hot.length; i += 1) {
          const d = hot[i];
          ctx.fillRect(d.x - d.size / 2, d.y - d.size / 2, d.size, d.size);
        }
      }
    };

    const step = () => {
      let energy = 0;
      const r2 = RADIUS * RADIUS;
      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        if (pointer.active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < r2 && dist2 > 0.01) {
            const dist = Math.sqrt(dist2);
            const f = (1 - dist / RADIUS) ** 2 * PUSH;
            d.vx += (dx / dist) * f;
            d.vy += (dy / dist) * f;
          }
        }
        d.vx = (d.vx + (d.hx - d.x) * SPRING) * DAMPING;
        d.vy = (d.vy + (d.hy - d.y) * SPRING) * DAMPING;
        d.x += d.vx;
        d.y += d.vy;
        energy += Math.abs(d.vx) + Math.abs(d.vy);
      }
      return energy / Math.max(1, dots.length);
    };

    const loop = () => {
      const energy = step();
      draw();
      // Sleep once everything has settled and the cursor is away.
      if (energy < 0.01 && !pointer.active) {
        dots.forEach((d) => {
          d.x = d.hx;
          d.y = d.hy;
        });
        draw();
        running = false;
        return;
      }
      frame = requestAnimationFrame(loop);
    };

    const wake = () => {
      if (running || !visible || !ready || !started || reduce) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      if (!ready) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside =
        x > -RADIUS && y > -RADIUS && x < rect.width + RADIUS && y < rect.height + RADIUS;
      pointer.x = x;
      pointer.y = y;
      if (inside !== pointer.active || inside) {
        pointer.active = inside;
        wake();
      }
    };

    const onLeave = () => {
      pointer.active = false;
      wake();
    };

    const onDown = (e) => {
      if (!ready || reduce) return;
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const R = Math.max(220, rect.width * 0.4);
      dots.forEach((d) => {
        const dx = d.x - px;
        const dy = d.y - py;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        if (dist < R) {
          const f = (1 - dist / R) * 26;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
      });
      wake();
    };

    const ro = new ResizeObserver(() => {
      const rect = canvas.getBoundingClientRect();
      if (!ready || (rect.width === width && rect.height === height)) return;
      build(false);
      draw();
    });

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });

    let timer = 0;
    img.onload = () => {
      ready = true;
      build(!reduce);
      if (reduce) {
        draw();
      } else if (!started) {
        timer = window.setTimeout(() => {
          started = true;
          wake();
        }, delay * 1000);
      } else {
        wake();
      }
      ro.observe(canvas);
    };
    img.src = src;

    // Theme switch: recolour and let the squares fly in again.
    api.current = {
      retheme() {
        if (!ready) return;
        ink = readInk();
        build(!reduce);
        if (reduce) draw();
        else {
          started = true;
          wake();
        }
      },
    };

    io.observe(canvas);
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);
      canvas.addEventListener('pointerdown', onDown);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
    };
  }, [src, delay]);

  useEffect(() => {
    if (themeRef.current === theme) return;
    themeRef.current = theme;
    api.current?.retheme();
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label}
      className={`block h-full w-full touch-pan-y ${className}`}
    />
  );
}
