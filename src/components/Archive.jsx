import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import SectionHead from './SectionHead';
import { DrawLine, Fade, InView, SplitText } from './motion';
import { usePrefs } from '../prefs';

const filters = ['All', 'Professional', 'Personal'];

export default function Archive({ onOpen }) {
  const { t, data } = usePrefs();
  const { projects, navLinks } = data;
  const [filter, setFilter] = useState('All');
  const [hovered, setHovered] = useState(null);
  const [finePointer, setFinePointer] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 260, damping: 30, mass: 0.6 });
  const py = useSpring(my, { stiffness: 260, damping: 30, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const list = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects]
  );

  const counts = useMemo(
    () =>
      Object.fromEntries(
        filters.map((f) => [
          f,
          f === 'All' ? projects.length : projects.filter((p) => p.category === f).length,
        ])
      ),
    [projects]
  );

  const preview = finePointer ? projects.find((p) => p.id === hovered) : null;

  return (
    <section id="archive" className="scroll-mt-4 pb-24 pt-20 sm:pt-28">
      <SectionHead no="02" title={navLinks[1].label} />

      <InView amount={0.5} className="gutter mt-10 flex flex-wrap gap-x-6 gap-y-2 pb-4" role="group" aria-label={t.filterLabel}>
        {filters.map((f) => (
          <Fade
            as="button"
            y={8}
            delay={filters.indexOf(f) * 0.08}
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`label py-1 transition-colors ${
              filter === f ? 'text-ink' : 'text-muted hover:text-ink'
            }`}>
            <span className={filter === f ? 'border-b border-ink pb-0.5' : ''}>
              {t.categories[f]}
            </span>{' '}
            <sup>{String(counts[f]).padStart(2, '0')}</sup>
          </Fade>
        ))}
      </InView>

      <ul
        className="gutter"
        onMouseMove={(e) => {
          mx.set(e.clientX);
          my.set(e.clientY);
        }}
        onMouseLeave={() => setHovered(null)}>
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((p, i) => (
            <motion.li
              key={p.id}
              layout
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              className="hairline relative last:border-b">
              <DrawLine delay={(i % 4) * 0.06} />
              <button
                type="button"
                onClick={() => onOpen(p.id)}
                onMouseEnter={(e) => {
                  // Jump the preview to the cursor (a row can slide under a still cursor while scrolling).
                  mx.jump(e.clientX);
                  my.jump(e.clientY);
                  px.jump(e.clientX);
                  py.jump(e.clientY);
                  setHovered(p.id);
                }}
                onFocus={() => setHovered(null)}
                className="group grid w-full grid-cols-12 items-baseline gap-x-4 py-4 text-left md:py-5">
                <Fade as="span" y={10} delay={0.1 + (i % 4) * 0.06} className="label col-span-2 text-muted md:col-span-1">
                  {p.no}
                </Fade>
                <span className="col-span-10 text-[clamp(1.35rem,2.6vw,2.25rem)] font-medium leading-[1.05] tracking-[-0.035em] transition-transform duration-500 ease-out group-hover:translate-x-2 group-hover:text-accent md:col-span-7">
                  <SplitText text={p.name} delay={0.12 + (i % 4) * 0.06} stagger={0.05} />
                </span>
                <Fade as="span" y={10} delay={0.25 + (i % 4) * 0.06} className="label col-span-3 hidden text-muted md:block">
                  {p.type}
                </Fade>
                <Fade as="span" y={10} delay={0.32 + (i % 4) * 0.06} className="label col-span-10 col-start-3 mt-1 text-muted md:col-span-1 md:col-start-auto md:mt-0 md:text-right">
                  {p.period.slice(0, 4)}
                </Fade>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {/* cursor-following preview (desktop only) */}
      <motion.div
        aria-hidden="true"
        style={{ x: px, y: py }}
        className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block">
        <AnimatePresence>
          {preview && (
            <motion.div
              key={preview.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="absolute left-6 top-6 w-[300px]">
              {preview.image ? (
                <img
                  src={preview.image}
                  alt=""
                  className="aspect-[16/10] w-full border border-ink object-cover object-left-top"
                />
              ) : (
                <div className="flex aspect-[16/10] w-full items-end bg-ink p-4 font-serif text-[28px] italic leading-none text-paper">
                  {preview.name}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
