import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue } from 'framer-motion';
import SectionHead from './SectionHead';
import { Fade, InView, MaskReveal, SettleImage } from './motion';
import { usePrefs } from '../prefs';

const glide = { type: 'spring', stiffness: 170, damping: 30, mass: 0.6 };

function Tile({ project, onOpen, dragged, onFocusTile, openLabel }) {
  const hasImage = Boolean(project.image);

  return (
    <InView
      as="li"
      amount={0.15}
      className={`shrink-0 ${
        hasImage ? 'w-[80vw] sm:w-[54vw] lg:w-[36vw]' : 'w-[60vw] sm:w-[34vw] lg:w-[20vw]'
      }`}>
      <button
        type="button"
        onClick={() => !dragged.current && onOpen(project.id)}
        onFocus={(e) => onFocusTile(e.currentTarget.parentElement)}
        className="group block w-full text-left"
        aria-label={`${openLabel} ${project.name}`}>
        {hasImage ? (
          <MaskReveal className="relative aspect-[16/10] overflow-hidden border border-ink bg-paper-2">
            <SettleImage
              src={project.image}
              alt=""
              draggable={false}
              loading="lazy"
              className="h-full w-full object-cover object-left-top grayscale transition-[filter] duration-700 group-hover:grayscale-0"
            />
          </MaskReveal>
        ) : (
          <MaskReveal className="relative flex aspect-[4/5] items-end bg-ink p-4 text-paper transition-colors duration-500 group-hover:bg-accent">
            <Fade
              as="span"
              delay={0.45}
              className="font-serif text-[clamp(2rem,3.2vw,3.2rem)] italic leading-[0.95]">
              {project.name}
            </Fade>
          </MaskReveal>
        )}

        <Fade delay={0.25} y={14} className="mt-3 flex items-baseline gap-3">
          <span className="label text-muted">{project.no}</span>
          <span className="text-[17px] font-medium tracking-[-0.02em] transition-colors group-hover:text-accent">
            {project.name}
          </span>
        </Fade>
      </button>
    </InView>
  );
}

export default function WorkField({ onOpen }) {
  const { t, data } = usePrefs();
  const { projects, navLinks } = data;
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const dragged = useRef(false);
  const target = useRef(0);
  const easeFrame = useRef(0);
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

  // Stop whatever is currently moving the track (spring glide or wheel easing).
  const stopMotion = () => {
    x.stop();
    cancelAnimationFrame(easeFrame.current);
    easeFrame.current = 0;
  };

  const glideTo = (v) => {
    stopMotion();
    target.current = clamp(v);
    animate(x, target.current, glide);
  };

  // Mouse wheel: short exponential ease toward the target, frame-rate independent.
  const easeTo = (v) => {
    target.current = clamp(v);
    if (easeFrame.current) return;
    x.stop();
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(48, now - last);
      last = now;
      const cur = x.get();
      const next = cur + (target.current - cur) * (1 - Math.exp(-dt / 80));
      if (Math.abs(target.current - next) < 0.5) {
        x.set(target.current);
        easeFrame.current = 0;
        return;
      }
      x.set(next);
      easeFrame.current = requestAnimationFrame(tick);
    };
    easeFrame.current = requestAnimationFrame(tick);
  };

  // Wheel / trackpad over the field scrolls it sideways.
  // Trackpads already deliver smooth, momentum-filled deltas, so they move the
  // track 1:1 with no easing. A mouse wheel jumps in notches, so it is eased.
  // At either end the event is left alone and the page keeps scrolling.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;

    const onWheel = (e) => {
      if (e.ctrlKey) return; // pinch-zoom
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientWidth : 1;
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const delta = (horizontal ? e.deltaX : e.deltaY) * unit;
      if (!delta) return;

      const easing = easeFrame.current !== 0;
      const from = easing ? target.current : x.get();
      const atStart = from >= 0 && delta < 0;
      const atEnd = from <= limitRef.current && delta > 0;
      if (atStart || atEnd) return;
      e.preventDefault();

      const trackpad = e.deltaMode === 0 && (horizontal || Math.abs(delta) < 50);
      if (trackpad) {
        stopMotion();
        target.current = clamp(x.get() - delta);
        x.set(target.current);
      } else {
        easeTo(from - delta * 2.2);
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      cancelAnimationFrame(easeFrame.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
    <section id="work" className="scroll-mt-4 pb-24 pt-20 sm:pt-28">
      <SectionHead no="01" title={navLinks[0].label}>
        {String(projects.length).padStart(2, '0')} {t.projects}
      </SectionHead>

      <div
        ref={viewportRef}
        className="mt-10 cursor-grab overflow-hidden overscroll-x-contain active:cursor-grabbing">
        <motion.ul
          ref={trackRef}
          drag="x"
          style={{ x }}
          dragConstraints={{ left: limit, right: 0 }}
          dragElastic={0.06}
          dragTransition={{ power: 0.3, timeConstant: 320 }}
          onDragStart={() => {
            cancelAnimationFrame(easeFrame.current);
            easeFrame.current = 0;
            dragged.current = true;
          }}
          onDragEnd={() => {
            setTimeout(() => {
              dragged.current = false;
              target.current = clamp(x.get());
            }, 60);
          }}
          className="gutter flex w-max items-start gap-4 will-change-transform sm:gap-6">
          {projects.map((project) => (
            <Tile
              key={project.id}
              project={project}
              onOpen={onOpen}
              dragged={dragged}
              onFocusTile={onFocusTile}
              openLabel={t.open}
            />
          ))}
        </motion.ul>
      </div>

      <InView amount={0.5} className="gutter mt-6 flex items-center justify-between gap-6">
        <Fade as="span" y={8} className="label text-muted">
          {t.dragScroll}
        </Fade>
        <Fade as="span" y={8} delay={0.08} className="flex gap-2">
          {[
            [-1, '←', t.previous],
            [1, '→', t.next],
          ].map(([dir, glyph, name]) => (
            <button
              key={name}
              type="button"
              aria-label={name}
              onClick={() => nudge(dir)}
              className="grid h-10 w-10 place-items-center border border-ink text-[15px] transition-colors hover:bg-ink hover:text-paper">
              {glyph}
            </button>
          ))}
        </Fade>
      </InView>
    </section>
  );
}
