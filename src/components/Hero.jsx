import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Halftone from './Halftone';
import { SplitText } from './motion';
import { profile } from '../data/content';

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] flex-col border-b border-ink pb-16 pt-20 sm:pt-24 md:pb-0">
      <div className="gutter grid flex-1 grid-cols-12 items-end gap-x-4 gap-y-8">
        {/* statement */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="col-span-12 pb-4 md:col-span-7 md:pb-24">
          <motion.h1
            initial="hidden"
            animate="show"
            className="max-w-[12ch] text-[clamp(2.6rem,6.4vw,7rem)] font-medium leading-[0.9] tracking-[-0.055em]">
            <SplitText text="I build systems that keep a business" delay={1.05} />{' '}
            <em className="font-serif font-normal italic tracking-[-0.02em]">
              <SplitText text="running." delay={1.45} />
            </em>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7, duration: 0.8 }}
            className="mt-8 flex items-baseline justify-between gap-4 border-t border-ink pt-3 md:mt-12">
            <span className="label">{profile.role}</span>
            <span className="label text-muted">{profile.focus}</span>
          </motion.div>
        </motion.div>

        {/* interactive halftone portrait */}
        <motion.figure
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.4 }}
          className="relative order-first col-span-12 md:order-none md:col-span-5">
          <div className="relative mx-auto aspect-[1451/1668] w-full max-w-[calc(52svh*0.87)] md:ml-auto md:mr-0 md:max-w-[calc(80svh*0.87)]">
            <Halftone
              src={profile.portrait}
              delay={reduce ? 0 : 1.1}
              label={`Halftone portrait of ${profile.name}`}
            />
          </div>
          <figcaption className="label absolute right-0 top-[18%] hidden text-muted md:block">
            (Move · Click)
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
