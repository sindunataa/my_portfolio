import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Halftone from './Halftone';
import HeroTerminal from './HeroTerminal';
import { INTRO_REVEAL } from './intro';
import { SplitText } from './motion';
import { usePrefs } from '../prefs';

export default function Hero({ onOpen }) {
  const { t, theme, data } = usePrefs();
  const { profile } = data;
  const ref = useRef(null);
  const reduce = useReducedMotion();
  // Old timings assumed the page showed at ~1.05s; shift them to the new intro.
  const d = (t) => (reduce ? 0 : t + INTRO_REVEAL - 0.9);
  // After the intro, a language switch re-runs the statement right away.
  const [intro, setIntro] = useState(true);
  useEffect(() => {
    const id = window.setTimeout(() => setIntro(false), d(2.6) * 1000);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] flex-col border-b border-ink pb-16 pt-20 sm:pt-24 md:pb-0">
      <HeroTerminal delay={d(1.6)} onOpen={onOpen} />

      <div className="gutter grid flex-1 grid-cols-12 items-end gap-x-4 gap-y-8">
        {/* statement */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="col-span-12 pb-4 md:col-span-7 md:pb-24">
          <motion.h1
            initial="hidden"
            animate="show"
            className="max-w-[12ch] text-[clamp(2.6rem,6.4vw,7rem)] font-medium leading-[0.9] tracking-[-0.055em]">
            <SplitText key={t.statementA} text={t.statementA} delay={intro ? d(1.05) : 0.05} />{' '}
            <em className="font-serif font-normal italic tracking-[-0.02em]">
              <SplitText key={t.statementB} text={t.statementB} delay={intro ? d(1.45) : 0.3} />
            </em>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: d(1.7), duration: 0.8 }}
            className="mt-8 flex items-baseline justify-between gap-4 border-t border-ink pt-3 md:mt-12">
            <span className="label">{profile.role}</span>
            <span className="label text-muted">{profile.focus}</span>
          </motion.div>
        </motion.div>

        {/* interactive halftone portrait */}
        <motion.figure
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: d(0.9), duration: 0.4 }}
          className="relative order-first col-span-12 md:order-none md:col-span-5">
          <div className="relative mx-auto aspect-[1451/1668] w-full max-w-[calc(52svh*0.87)] md:ml-auto md:mr-0 md:max-w-[calc(80svh*0.87)]">
            <Halftone
              src={profile.portrait}
              delay={d(1.1)}
              label={`${t.portraitLabel} ${profile.name}`}
              theme={theme}
            />
          </div>
          <figcaption className="label absolute right-0 top-[18%] hidden text-muted md:block">
            {t.moveClick}
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
