// Scroll-reveal building blocks.
//
// Pattern: a parent motion element owns the trigger
//   <motion.div initial="hidden" whileInView="show" viewport={{ once: true }}>
// and these children animate through the inherited "hidden" / "show" labels.
// The trigger lives on the parent because children that start clipped or
// scaled to zero never register with IntersectionObserver themselves.
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

// In-view trigger wrapper. Children with variants animate when it enters.
export function InView({ as = 'div', amount = 0.25, className = '', children, ...rest }) {
  const Component = motion[as];
  return (
    <Component
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      className={className}
      {...rest}>
      {children}
    </Component>
  );
}

// Fade + rise.
export function Fade({ as = 'div', delay = 0, y = 24, className = '', children, ...rest }) {
  const Component = motion[as];
  return (
    <Component
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease } },
      }}
      className={className}
      {...rest}>
      {children}
    </Component>
  );
}

// Hairline that draws in from the left, pinned to the top of a relative parent.
export function DrawLine({ dark = false, delay = 0, className = 'top-0' }) {
  return (
    <motion.span
      aria-hidden="true"
      variants={{
        hidden: { scaleX: 0 },
        show: { scaleX: 1, transition: { duration: 1.3, delay, ease } },
      }}
      className={`pointer-events-none absolute inset-x-0 h-px origin-left ${
        dark ? 'bg-paper/[0.16]' : 'bg-ink/[0.14]'
      } ${className}`}
    />
  );
}

// Text that rises out of a mask, per character or per word.
export function SplitText({ text, by = 'word', stagger, delay = 0 }) {
  const parts = by === 'char' ? text.split('') : text.split(' ');
  const step = stagger ?? (by === 'char' ? 0.035 : 0.06);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {parts.map((part, i) => (
          <span
            key={`${part}-${i}`}
            className="-my-[0.12em] -mr-[0.1em] inline-block overflow-hidden py-[0.12em] pr-[0.1em] align-top">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: '110%' },
                show: {
                  y: '0%',
                  transition: { duration: 1, delay: delay + i * step, ease },
                },
              }}>
              {part === ' ' ? ' ' : part}
            </motion.span>
            {by === 'word' && i < parts.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </>
  );
}

// Curtain reveal for images and cards: clip opens upward while the content settles.
export function MaskReveal({ className = '', delay = 0, children }) {
  return (
    <motion.div
      variants={{
        hidden: { clipPath: 'inset(0 0 100% 0)' },
        show: {
          clipPath: 'inset(0 0 0% 0)',
          transition: { duration: 1.2, delay, ease: [0.76, 0, 0.24, 1] },
        },
      }}
      className={className}>
      {children}
    </motion.div>
  );
}

// Image that zooms out to rest while its MaskReveal parent opens.
export function SettleImage({ className = '', delay = 0, ...img }) {
  return (
    <motion.img
      variants={{
        hidden: { scale: 1.25 },
        show: { scale: 1, transition: { duration: 1.6, delay, ease } },
      }}
      className={className}
      {...img}
    />
  );
}

function Word({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{' '}
    </motion.span>
  );
}

// Paragraph whose words light up one by one as it scrolls through the viewport.
export function ScrollWords({ text, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.5'],
  });
  const words = text.split(' ');

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word
          key={`${word}-${i}`}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </Word>
      ))}
    </p>
  );
}
