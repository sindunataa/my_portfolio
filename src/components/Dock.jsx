import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { usePrefs } from '../prefs';
import { INTRO_REVEAL } from './intro';

// Floating navigation pill, bottom centre. Highlights the section in view
// and flips to a light pill over the dark Contact section.
export default function Dock() {
  const { data } = usePrefs();
  const { navLinks } = data;
  const [active, setActive] = useState(null);
  const { scrollYProgress } = useScroll();

  // Scroll-spy: the section crossing the middle band of the viewport wins.
  useEffect(() => {
    const ids = ['top', ...navLinks.map((l) => l.id)];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id === 'top' ? null : entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [navLinks]);

  const light = active === 'contact';

  return (
    <motion.nav
      aria-label="Primary"
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: INTRO_REVEAL + 0.7, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 sm:bottom-5">
      <div
        className={`relative overflow-hidden rounded-full p-1 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors duration-500 ${
          light ? 'bg-paper/90 text-ink' : 'bg-ink/[0.88] text-paper'
        }`}>
        <ul className="flex items-center">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id} className="relative">
                {isActive && (
                  <motion.span
                    layoutId="dock-active"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    className={`absolute inset-0 rounded-full ${light ? 'bg-ink' : 'bg-paper'}`}
                  />
                )}
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative z-10 flex items-baseline gap-1.5 rounded-full px-3 py-2 text-[13px] tracking-[-0.01em] transition-colors duration-300 sm:px-4 sm:text-[14px] ${
                    isActive ? (light ? 'text-paper' : 'text-ink') : 'opacity-75 hover:opacity-100'
                  }`}>
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* scroll progress hairline along the bottom of the pill */}
        <motion.span
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className={`absolute inset-x-5 bottom-0 h-px origin-left ${light ? 'bg-ink/40' : 'bg-paper/40'}`}
        />
      </div>
    </motion.nav>
  );
}
