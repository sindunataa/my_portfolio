import SectionHead from './SectionHead';
import { DrawLine, Fade, InView, SplitText } from './motion';
import { usePrefs } from '../prefs';

export default function Career() {
  const { t, data } = usePrefs();
  const { experiences, profile, navLinks } = data;
  return (
    <section id="career" className="scroll-mt-4 pb-24 pt-20 sm:pt-28">
      <SectionHead no="03" title={navLinks[2].label} />

      <ol className="gutter mt-10">
        {experiences.map((exp) => (
          <InView
            as="li"
            amount={0.4}
            key={`${exp.company}-${exp.title}`}
            className="relative grid grid-cols-12 items-baseline gap-x-4 gap-y-1 py-5 md:py-6">
            <DrawLine />
            <Fade as="span" y={10} delay={0.1} className="label col-span-12 text-muted md:col-span-3">
              {exp.period}
              {exp.current && <span className="ml-2 text-accent">●</span>}
            </Fade>
            <h3 className="col-span-12 text-[clamp(1.5rem,2.8vw,2.5rem)] font-medium leading-[1.02] tracking-[-0.035em] md:col-span-6">
              <SplitText key={exp.title} text={exp.title} delay={0.15} />
            </h3>
            <Fade as="p" y={10} delay={0.3} className="col-span-12 text-[15px] text-muted md:col-span-3 md:text-right">
              {exp.company}
            </Fade>
          </InView>
        ))}
        <InView as="li" amount={0.5} className="relative border-b border-ink py-5 md:py-6">
          <DrawLine />
          <Fade y={16} delay={0.15}>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-baseline justify-between text-[clamp(1.5rem,2.8vw,2.5rem)] font-medium tracking-[-0.035em] transition-colors hover:text-accent">
              {t.resume}
              <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </Fade>
        </InView>
      </ol>
    </section>
  );
}
