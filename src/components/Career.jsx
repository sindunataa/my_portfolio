import SectionHead from './SectionHead';
import { DrawLine, Fade, InView, SplitText } from './motion';
import { experiences, profile } from '../data/content';

export default function Career() {
  return (
    <section id="career" className="scroll-mt-4 pb-24 pt-8">
      <SectionHead no="03" title="Career" note="Career file" />

      <ol className="gutter mt-12">
        {experiences.map((exp) => (
          <InView
            as="li"
            amount={0.4}
            key={`${exp.company}-${exp.period}`}
            className="relative grid grid-cols-12 gap-x-4 gap-y-2 py-6 md:py-8">
            <DrawLine />
            <Fade as="span" y={10} delay={0.1} className="label col-span-12 text-muted md:col-span-3">
              {exp.period}
              {exp.current && (
                <span className="ml-3 inline-flex items-center gap-1.5 text-accent">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                  Current
                </span>
              )}
            </Fade>
            <div className="col-span-12 md:col-span-5">
              <h3 className="text-[clamp(1.5rem,2.8vw,2.5rem)] font-medium leading-[1.02] tracking-[-0.035em]">
                <SplitText text={exp.title} delay={0.15} />
              </h3>
              <Fade as="p" y={10} delay={0.35} className="mt-1 text-[15px] text-muted">
                {exp.company}
              </Fade>
            </div>
            <Fade
              as="p"
              y={16}
              delay={0.45}
              className="col-span-12 max-w-[42ch] text-[15px] leading-relaxed text-muted md:col-span-4">
              {exp.note}
            </Fade>
          </InView>
        ))}
        <InView as="li" amount={0.5} className="relative grid grid-cols-12 gap-x-4 border-b border-ink/[0.14] py-6">
          <DrawLine />
          <Fade as="span" y={10} delay={0.1} className="label col-span-12 text-muted md:col-span-3">
            Attachment
          </Fade>
          <Fade y={16} delay={0.2} className="col-span-12 md:col-span-9">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw text-[clamp(1.5rem,2.8vw,2.5rem)] font-medium tracking-[-0.035em]">
              Résumé (PDF) ↗
            </a>
          </Fade>
        </InView>
      </ol>
    </section>
  );
}
