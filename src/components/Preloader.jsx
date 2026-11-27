import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/content';

// Short 000 → 100 counter, then the panel wipes up.
export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 900;
    let start;
    let raf;
    const tick = (t) => {
      start ??= t;
      const p = Math.min(1, (t - start) / duration);
      setCount(Math.round((1 - (1 - p) ** 3) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 150);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <motion.div
      aria-hidden="true"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      style={{ clipPath: 'inset(0 0 0% 0)' }}
      className="gutter fixed inset-0 z-[70] flex flex-col justify-between bg-ink py-4 text-paper">
      <div className="flex justify-between">
        <span className="label">{profile.name}</span>
        <span className="label text-paper/50">Loading index</span>
      </div>
      <span className="text-[clamp(4rem,16vw,14rem)] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums">
        {String(count).padStart(3, '0')}
      </span>
    </motion.div>
  );
}
