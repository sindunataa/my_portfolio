import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { DrawLine, Fade, InView, MaskReveal, SettleImage } from './motion';
import { usePrefs } from '../prefs';

const ease = [0.76, 0, 0.24, 1];

function Block({ title, children }) {
  return (
    <InView as="section" amount={0.2} className="relative grid grid-cols-12 gap-x-4 gap-y-4 py-8">
      <DrawLine />
      <Fade as="h3" y={10} delay={0.1} className="label col-span-12 text-muted md:col-span-3">
        {title}
      </Fade>
      <Fade y={20} delay={0.2} className="col-span-12 md:col-span-9">
        {children}
      </Fade>
    </InView>
  );
}

export default function CaseFile({ id, onClose, onNavigate }) {
  const { t, data } = usePrefs();
  const { projects } = data;
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const scrollRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(next.id);
      if (e.key === 'ArrowLeft') onNavigate(prev.id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onNavigate, next.id, prev.id]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    closeRef.current?.focus({ preventScroll: true });
  }, [id]);

  if (!project) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
      initial={{ clipPath: 'inset(100% 0 0 0)' }}
      animate={{ clipPath: 'inset(0% 0 0 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.8, ease }}
      className="fixed inset-0 z-50 bg-paper text-ink">
      <div ref={scrollRef} className="no-scrollbar h-full overflow-y-auto overscroll-contain">
        {/* top bar */}
        <div className="gutter sticky top-0 z-10 flex items-center justify-between bg-paper/90 py-4 backdrop-blur">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="label link-draw py-1">
            {t.back}
          </button>
          <span className="label text-muted">
            {project.no} / {String(projects.length).padStart(3, '0')}
          </span>
        </div>

        <motion.article
          key={project.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="gutter pb-10">
          {/* title */}
          <header className="pb-10 pt-10 sm:pt-16">
            <p className="label text-muted">{project.type}</p>
            <h2
              id="case-title"
              className="mt-5 text-[clamp(2.75rem,9vw,8.5rem)] font-medium leading-[0.88] tracking-[-0.05em]">
              {project.name}
            </h2>
            <p className="mt-5 max-w-[40ch] font-serif text-[clamp(1.4rem,2.4vw,2.2rem)] italic leading-[1.1] text-muted">
              {project.subtitle}
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 md:max-w-[50%]">
              {[
                [t.year, project.period],
                [t.stack, project.stack.join(', ')],
              ].map(([term, value]) => (
                <div key={term} className="hairline border-t pt-3">
                  <dt className="label text-muted">{term}</dt>
                  <dd className="mt-2 text-[15px] leading-snug">{value}</dd>
                </div>
              ))}
            </dl>
          </header>

          {/* cover */}
          <InView as="figure" amount={0.15}>
            {project.image ? (
              <MaskReveal delay={0.3} className="overflow-hidden border border-ink bg-paper-2">
                <SettleImage
                  delay={0.3}
                  src={project.image}
                  alt={`${project.name} ${t.interface}${project.redacted ? `, ${t.redacted}` : ''}`}
                  className="w-full"
                />
              </MaskReveal>
            ) : (
              <MaskReveal delay={0.3} className="flex aspect-[16/7] items-end bg-ink p-5 text-paper sm:p-8">
                <span className="font-serif text-[clamp(2.5rem,8vw,7rem)] italic leading-[0.9]">
                  {project.name}
                </span>
              </MaskReveal>
            )}
            {project.demoData && (
              <figcaption className="label mt-2 text-muted">{t.demoData}</figcaption>
            )}
          </InView>

          <div className="mt-14">
            <Block title={t.description}>
              <p className="max-w-[48ch] text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.25] tracking-[-0.02em]">
                {project.description}
              </p>
            </Block>

            {project.impact && (
              <Block title={t.impact}>
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
                  {project.impact.map((item) => (
                    <div key={item.label}>
                      <p className="text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.05em]">
                        {item.value}
                      </p>
                      <p className="label mt-3 text-muted">{item.label}</p>
                    </div>
                  ))}
                </div>
              </Block>
            )}

            {project.contributions && (
              <Block title={t.contributions}>
                <ol className="space-y-4">
                  {project.contributions.map((c, i) => (
                    <li key={c} className="flex gap-4 text-[17px] leading-snug">
                      <span className="label pt-1 text-muted">{String(i + 1).padStart(2, '0')}</span>
                      <span className="max-w-[60ch]">{c}</span>
                    </li>
                  ))}
                </ol>
              </Block>
            )}

            {(project.repo || project.demo) && (
              <Block title={t.links}>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-[17px]">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link-draw">
                      {t.liveSite}
                    </a>
                  )}
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link-draw">
                      {t.sourceCode}
                    </a>
                  )}
                </div>
              </Block>
            )}
          </div>

          {/* next */}
          <button
            type="button"
            onClick={() => onNavigate(next.id)}
            className="group hairline mt-10 block w-full border-t pt-6 text-left">
            <span className="label text-muted">{t.next}</span>
            <span className="mt-4 block text-[clamp(2.5rem,8vw,7rem)] font-medium leading-[0.9] tracking-[-0.05em] transition-colors group-hover:text-accent">
              {next.name} →
            </span>
          </button>
        </motion.article>
      </div>
    </motion.div>
  );
}
