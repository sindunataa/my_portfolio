import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefs } from '../prefs';
import { COUNT_MS, DISSOLVE_MS, HOLD_MS } from './intro';

// Intro in three beats:
// 1. Count: a rolling 000 → 100 counter while the project index "boots" line by line
//    and a dot-matrix field fills the screen behind it.
// 2. Hold: a beat at 100.
// 3. Dissolve: the black screen breaks into squares that shrink away in a diagonal
//    wave (the same halftone language as the portrait), revealing the page.
const ACCENT = 'rgb(222,74,42)';

// Theme tokens as canvas colours: the intro is drawn in "ink", so it is dark on the
// light theme and light on the dark theme, and always dissolves into the page.
const token = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/).join(',');

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// Irregular "real loading" steps: a dozen-odd jumps that still land on time.
function makeSteps() {
  const n = 15;
  const steps = [];
  let last = 0;
  for (let i = 1; i <= n; i += 1) {
    const p = i / n;
    const target = i === n ? 100 : Math.round(easeInOut(p) * 100 + (Math.random() - 0.5) * 6);
    last = Math.min(i === n ? 100 : 99, Math.max(last + 1, target));
    const at = i === n ? COUNT_MS : Math.round((p - (Math.random() * 0.5) / n) * COUNT_MS);
    steps.push({ at, value: last });
  }
  return steps;
}

function Digit({ value }) {
  return (
    <span className="relative inline-block h-[0.8em] w-[0.6em] overflow-hidden align-top">
      <AnimatePresence initial={false}>
        <motion.span
          key={value}
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-0 text-center">
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Preloader({ onDone }) {
  const { t, data } = usePrefs();
  const { profile, projects } = data;
  const canvasRef = useRef(null);
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const countRef = useRef(0);

  // Counter steps, then hold, then hand over to the dissolve.
  useEffect(() => {
    const timers = makeSteps().map(({ at, value }) =>
      window.setTimeout(() => {
        countRef.current = value;
        setCount(value);
      }, at)
    );
    timers.push(window.setTimeout(() => setLeaving(true), COUNT_MS + HOLD_MS));
    return () => timers.forEach(window.clearTimeout);
  }, []);

  // Canvas: dot-matrix fill while counting, square dissolve on the way out.
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const INK = `rgb(${token('--ink')})`;
    const PAPER = `rgba(${token('--paper')},`;
    let w = 0;
    let h = 0;
    let cells = [];
    let cell = 40;
    let raf = 0;
    let shown = 0; // eased progress for the dot field
    let dissolveStart = 0;
    let finished = false;

    const layout = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = Math.min(64, Math.max(26, Math.round(Math.max(w, h) / 30)));
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      cells = [];
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const rnd = Math.random();
          cells.push({
            x: c * cell,
            y: r * cell,
            // dot field fills left → right with some scatter
            fill: (c / cols) * 0.85 + rnd * 0.15,
            // dissolve wave runs top-left → bottom-right, in pixels so it reads the same
            // on wide and tall screens
            delay: ((c * cell + r * cell * 0.6) / (w + h * 0.6)) * 0.62 + Math.random() * 0.08,
            accent: Math.random() < 0.12,
          });
        }
      }
    };

    const drawCounting = () => {
      shown += (countRef.current / 100 - shown) * 0.12;
      ctx.fillStyle = INK;
      ctx.fillRect(0, 0, w, h);
      const half = cell / 2;
      for (let i = 0; i < cells.length; i += 1) {
        const k = cells[i];
        if (k.fill > shown) continue;
        const front = shown - k.fill < 0.06;
        if (front && k.accent) {
          ctx.fillStyle = ACCENT;
          ctx.fillRect(k.x + half - 2, k.y + half - 2, 4, 4);
        } else {
          ctx.fillStyle = `${PAPER}${front ? 0.5 : 0.16})`;
          ctx.fillRect(k.x + half - 1, k.y + half - 1, 2, 2);
        }
      }
    };

    const drawDissolve = (t) => {
      ctx.clearRect(0, 0, w, h);
      const half = cell / 2;
      let alive = false;
      for (let i = 0; i < cells.length; i += 1) {
        const k = cells[i];
        const local = Math.min(1, Math.max(0, (t - k.delay) / 0.3));
        if (local >= 1) continue;
        alive = true;
        const s = (cell + 1) * (1 - easeInOut(local));
        ctx.fillStyle = k.accent && local > 0 && local < 0.55 ? ACCENT : INK;
        ctx.fillRect(k.x + half - s / 2, k.y + half - s / 2, s, s);
      }
      return alive;
    };

    const loop = (now) => {
      if (!dissolveStart && canvas.dataset.leaving === '1') dissolveStart = now;
      if (dissolveStart) {
        const t = (now - dissolveStart) / DISSOLVE_MS;
        if (!drawDissolve(t) || t > 1.2) {
          finished = true;
          onDone();
          return;
        }
      } else {
        drawCounting();
      }
      raf = requestAnimationFrame(loop);
    };

    layout();
    window.addEventListener('resize', layout);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', layout);
      if (!finished) ctx.clearRect(0, 0, w, h);
    };
  }, [onDone]);

  const digits = String(count).padStart(3, '0').split('');
  const booted = Math.min(projects.length, Math.floor((count / 96) * projects.length));

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[70] text-paper">
      <canvas
        ref={canvasRef}
        data-leaving={leaving ? '1' : '0'}
        className="absolute inset-0 h-full w-full"
      />

      <motion.div
        animate={leaving ? { opacity: 0, y: -24 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
        className="gutter relative flex h-full flex-col justify-between py-4">
        <div className="flex justify-between">
          <span className="label">{profile.name}</span>
          <span className="label text-paper/50">{t.loading}</span>
        </div>

        {/* the project index boots line by line */}
        <ol className="label w-full max-w-[34rem] space-y-[6px] self-start text-paper/45 sm:space-y-2">
          {projects.slice(0, booted).map((p, i) => (
            <motion.li
              key={p.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className={`flex items-baseline gap-3 ${i === booted - 1 ? 'text-paper' : ''}`}>
              <span className="w-8 shrink-0 tabular-nums">{p.no}</span>
              <span className="truncate">{p.name}</span>
              <span className="mx-1 hidden flex-1 border-b border-dotted border-paper/20 sm:block" />
              <span className="hidden shrink-0 sm:inline">{p.type}</span>
              <span className={`shrink-0 ${i === booted - 1 ? 'text-accent' : ''}`}>OK</span>
            </motion.li>
          ))}
        </ol>

        <div>
          <div className="mb-3 h-px w-full bg-paper/15">
            <div
              className="h-full bg-accent transition-[width] duration-300 ease-out"
              style={{ width: `${count}%` }}
            />
          </div>
          <div className="flex items-end justify-between gap-4">
            <span className="text-[clamp(4.5rem,18vw,16rem)] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums">
              {digits.map((d, i) => (
                <Digit key={i} value={d} />
              ))}
            </span>
            <span className="label pb-2 text-right text-paper/50">
              {String(projects.length).padStart(2, '0')} {t.projects}
              <br />
              Portfolio v3
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
