import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';

const fmt = (n) => `${n < 0 ? '−' : '+'}${Math.abs(n).toFixed(2).padStart(7, '0')}`;

// Bottom corner readouts flanking the Dock (large screens only):
// cursor coordinates on the left, scroll progress on the right.
export default function Hud() {
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);
  const coordRef = useRef(null);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.round(v * 100);
    setProgress((prev) => (prev === next ? prev : next));
  });

  // Cursor position relative to the viewport centre, written straight to the DOM.
  useEffect(() => {
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!coordRef.current) return;
        const x = e.clientX - window.innerWidth / 2;
        const y = window.innerHeight / 2 - e.clientY;
        coordRef.current.textContent = `X ${fmt(x)}  Y ${fmt(y)}`;
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="gutter pointer-events-none fixed inset-x-0 bottom-0 z-30 hidden items-end justify-between pb-6 text-white mix-blend-difference lg:flex">
      <span ref={coordRef} className="label whitespace-pre tabular-nums opacity-70">
        X +0000.00  Y +0000.00
      </span>
      <span className="label tabular-nums">
        {progress >= 99
          ? 'End of file'
          : `Keep scrolling ${String(progress).padStart(3, '0')}%`}
      </span>
    </div>
  );
}
