import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { profile, projects } from '../data/content';

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const letters = profile.name.split('');
  const ref = useRef(null);

  // Parallax as the hero scrolls away: layers drift at different speeds.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '-7%']);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const nameY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pb-24 pt-24 sm:pb-24 sm:pt-28">
      {/* meta row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="gutter grid grid-cols-2 gap-4 text-muted md:grid-cols-4">
        <span className="label">(Portfolio) — Edition 2026</span>
        <span className="label hidden md:block">{profile.focus}</span>
        <span className="label hidden md:block">
          Index N°001 — {String(projects.length).padStart(3, '0')}
        </span>
        <a href="#work" className="label link-draw justify-self-end text-right">Scroll ↓</a>
      </motion.div>

      {/* statement + portrait */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="gutter mt-10 grid flex-1 grid-cols-12 items-end gap-x-4 gap-y-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.9, ease }}
          className="col-span-12 max-w-[30ch] self-end text-[clamp(1.35rem,2.6vw,2.4rem)] leading-[1.08] tracking-[-0.03em] md:col-span-7">
          I build the systems{' '}
          <em className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em]">
            that keep a business running
          </em>{' '}
          — sales orders, billing, inventory and the APIs in between.
        </motion.p>

        <motion.figure
          initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
          transition={{ delay: 1.2, duration: 1.2, ease }}
          className="col-span-6 col-start-7 row-start-1 xs:col-span-5 xs:col-start-8 md:col-span-3 md:col-start-10 md:row-start-auto lg:col-span-2 lg:col-start-11">
          <div className="aspect-[4/5] overflow-hidden bg-paper-2">
            <motion.img
              style={{ y: portraitY, scale: 1.15 }}
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
              className="h-full w-full object-cover object-top grayscale"
              width="1451"
              height="1668"
            />
          </div>
          <figcaption className="mt-2 flex justify-between gap-2 text-muted">
            <span className="label whitespace-nowrap">Fig. 00 — Portrait</span>
            <span className="label hidden 2xl:inline">{profile.portraitSize}</span>
          </figcaption>
        </motion.figure>
      </motion.div>

      {/* name, full bleed */}
      <motion.h1 style={{ y: nameY }} className="gutter mt-8 sm:mt-10" aria-label={profile.name}>
        <span className="-ml-[0.04em] flex overflow-hidden whitespace-nowrap pb-[0.04em] text-[23.4vw] lg:text-[24.2vw] font-medium leading-[0.78] tracking-[-0.065em]">
          {letters.map((char, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ delay: 0.9 + i * 0.045, duration: 1.1, ease }}
              className="inline-block">
              {char}
            </motion.span>
          ))}
        </span>
      </motion.h1>
    </section>
  );
}
