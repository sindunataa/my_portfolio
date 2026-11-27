import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useMotionValueEvent } from 'framer-motion';
import SectionHead from './SectionHead';
import { Fade, InView, MaskReveal, SettleImage } from './motion';
import { projects } from '../data/content';

const total = String(projects.length).padStart(2, '0');
const glide = { type: 'spring', stiffness: 170, damping: 30, mass: 0.6 };

function Tile({ project, index, onOpen, dragged, onFocusTile }) {
  const hasImage = Boolean(project.image);

  return (
    <InView
      as="li"
      amount={0.15}
      className={`shrink-0 ${
        hasImage
          ? 'w-[82vw] sm:w-[56vw] lg:w-[38vw]'
          : 'w-[62vw] sm:w-[36vw] lg:w-[21vw]'
      }`}>
      <button
        type="button"
        onClick={() => !dragged.current && onOpen(project.id)}
        onFocus={(e) => onFocusTile(e.currentTarget.parentElement)}
        className="group block w-full text-left"
        aria-label={`Open ${project.name}`}>
        <Fade y={10} className="flex items-baseline justify-between pb-2 text-muted">
          <span className="label">N°{project.no}</span>
          <span className="label">
            {String(index + 1).padStart(2, '0')} / {total}
          </span>
        </Fade>

        {hasImage ? (
          <MaskReveal className="relative aspect-[16/10] overflow-hidden bg-paper-2">
            <SettleImage
              src={project.image}
              alt=""
              draggable={false}
              loading="lazy"
              className="h-full w-full object-cover object-left-top grayscale transition-[filter] duration-700 group-hover:grayscale-0"
            />
            {project.redacted && (
              <span className="label absolute left-2 top-2 bg-paper px-1.5 py-1 text-ink">
                Redacted
              </span>
            )}
          </MaskReveal>
        ) : (
          <MaskReveal className="relative flex aspect-[4/5] flex-col justify-between bg-ink p-4 text-paper transition-colors duration-500 group-hover:bg-accent">
            <span className="label text-paper/50">{project.type}</span>
            <Fade
              as="span"
              delay={0.45}
              className="font-serif text-[clamp(2rem,3.4vw,3.4rem)] italic leading-[0.95]">
              {project.name}
            </Fade>
            <span className="label text-paper/50">Internal — no public figure</span>
          </MaskReveal>
        )}

        <Fade delay={0.25} y={14}>
          <div className="mt-3 flex items-baseline justify-between gap-4">
            <span className="text-[17px] font-medium tracking-[-0.02em] transition-colors group-hover:text-accent">
              {project.name}
            </span>
            <span className="label shrink-0 text-muted">{project.period}</span>
          </div>
          <p className="label mt-1.5 text-muted">
            {hasImage ? `Fig. 00 — ${project.size}` : project.subtitle}
          </p>
        </Fade>
      </button>
    </InView>
  );
}

export default function WorkField({ onOpen }) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const xRef = useRef(null);
  const speedRef = useRef(null);
  const dragged = useRef(false);
  const target = useRef(0);
  const lastWheel = useRef(0);
  const x = useMotionValue(0);
  const [limit, setLimit] = useState(0);
  const limitRef = useRef(0);

  // Left drag limit = how far the track overflows the viewport.
  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const overflow = trackRef.current.scrollWidth - viewportRef.current.clientWidth;
      const next = -Math.max(0, overflow);
      limitRef.current = next;
      setLimit(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewportRef.current);
    ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (x.get() < limit) x.set(limit);
  }, [limit, x]);

  const clamp = (v) => Math.max(limitRef.current, Math.min(0, v));

  const glideTo = (v) => {
    target.current = clamp(v);
    animate(x, target.current, glide);
  };

  // Mouse wheel / trackpad over the field scrolls it sideways.
  // At either end the event is left alone, so the page keeps scrolling.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;

    const onWheel = (e) => {
      if (e.ctrlKey) return; // pinch-zoom
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientWidth : 1;
      const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const delta = raw * unit;
      if (!delta) return;

      // Mid-gesture: accumulate on the glide target. New gesture: start from
      // wherever the track is now (a drag or button may have moved it).
      const now = performance.now();
      const from = now - lastWheel.current < 250 ? target.current : x.get();
      lastWheel.current = now;
      const atStart = from >= 0 && delta < 0;
      const atEnd = from <= limitRef.current && delta > 0;
      if (atStart || atEnd) return;

      e.preventDefault();
      glideTo(from - delta * 1.1);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(x, 'change', (v) => {
    if (xRef.current) {
      xRef.current.textContent = `X ${v <= 0 ? '+' : '−'}${Math.abs(v)
        .toFixed(2)
        .padStart(7, '0')}`;
    }
    if (speedRef.current) {
      speedRef.current.textContent = `Speed ${Math.min(99.9, Math.abs(x.getVelocity()) / 100)
        .toFixed(1)
        .padStart(4, '0')}`;
    }
  });

  // Keyboard users: bring a focused tile into view.
  const onFocusTile = (el) => {
    if (!el || !viewportRef.current) return;
    const vw = viewportRef.current.clientWidth;
    const left = el.offsetLeft;
    const current = -x.get();
    if (left < current || left + el.offsetWidth > current + vw) {
      glideTo(-(left - 24));
    }
  };

  const nudge = (dir) => {
    const step = (viewportRef.current?.clientWidth ?? 800) * 0.6;
    glideTo(x.get() - dir * step);
  };

  return (
    <section id="work" className="scroll-mt-4 pb-24 pt-8">
      <SectionHead no="01" title="Index" note="Selected work, 2023 — now" />

      <InView amount={0.5} className="gutter mt-10 flex items-center justify-between gap-4 text-muted">
        <Fade as="span" y={8}>
          <span ref={xRef} className="label tabular-nums">
            X +0000.00
          </span>
        </Fade>
        <Fade as="span" y={8} delay={0.1} className="label hidden sm:inline">
          ← Scroll or drag to explore →
        </Fade>
        <Fade as="span" y={8} delay={0.2}>
          <span ref={speedRef} className="label tabular-nums">
            Speed 00.0
          </span>
        </Fade>
      </InView>

      <div
        ref={viewportRef}
        className="mt-4 cursor-grab overflow-hidden overscroll-x-contain active:cursor-grabbing">
        <motion.ul
          ref={trackRef}
          drag="x"
          style={{ x }}
          dragConstraints={{ left: limit, right: 0 }}
          dragElastic={0.06}
          dragTransition={{ power: 0.3, timeConstant: 320 }}
          onDragStart={() => {
            dragged.current = true;
          }}
          onDragEnd={() => {
            setTimeout(() => {
              dragged.current = false;
              target.current = clamp(x.get());
            }, 60);
          }}
          className="gutter flex w-max items-start gap-4 sm:gap-6">
          {projects.map((project, i) => (
            <Tile
              key={project.id}
              project={project}
              index={i}
              onOpen={onOpen}
              dragged={dragged}
              onFocusTile={onFocusTile}
            />
          ))}
        </motion.ul>
      </div>

      <InView amount={0.5} className="gutter mt-6 flex items-center gap-6">
        <Fade as="span" y={8}>
          <button type="button" className="label link-draw" onClick={() => nudge(-1)}>
            ← Prev
          </button>
        </Fade>
        <Fade as="span" y={8} delay={0.08}>
          <button type="button" className="label link-draw" onClick={() => nudge(1)}>
            Next →
          </button>
        </Fade>
        <Fade as="span" y={8} delay={0.16} className="ml-auto">
          <a href="#archive" className="label link-draw text-muted">
            View as list ↓
          </a>
        </Fade>
      </InView>
    </section>
  );
}
