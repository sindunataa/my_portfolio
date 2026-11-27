import SectionHead from './SectionHead';
import { DrawLine, Fade, InView, ScrollWords } from './motion';
import { about, profile } from '../data/content';

export default function About() {
  return (
    <section id="about" className="scroll-mt-4 pb-24 pt-8">
      <SectionHead no="04" title="About" note="Personal file" />

      <div className="gutter mt-12 grid grid-cols-12 gap-x-4 gap-y-14">
        {/* words light up as the paragraph scrolls through */}
        <ScrollWords
          text={about.statement}
          className="col-span-12 text-[clamp(1.6rem,3.4vw,3.25rem)] leading-[1.08] tracking-[-0.035em] lg:col-span-9"
        />

        <InView amount={0.2} className="col-span-12 space-y-5 md:col-span-6 lg:col-span-5">
          <Fade as="h3" y={8} className="label text-muted">
            (A) Profile
          </Fade>
          {about.body.map((para, i) => (
            <Fade
              as="p"
              key={para.slice(0, 24)}
              delay={0.1 + i * 0.12}
              className="max-w-[52ch] text-[16px] leading-relaxed">
              {para}
            </Fade>
          ))}
          <dl className="relative grid grid-cols-2 gap-4 pt-4">
            <DrawLine delay={0.3} />
            <Fade delay={0.4} y={10}>
              <dt className="label text-muted">Based in</dt>
              <dd className="mt-2 text-[15px]">{profile.location} → Worldwide</dd>
            </Fade>
            <Fade delay={0.5} y={10}>
              <dt className="label text-muted">Availability</dt>
              <dd className="mt-2 text-[15px]">Open to conversations</dd>
            </Fade>
          </dl>
        </InView>

        <InView amount={0.2} className="col-span-12 md:col-span-6 lg:col-span-3 lg:col-start-7">
          <Fade as="h3" y={8} className="label text-muted">
            (B) Services
          </Fade>
          <ul className="mt-5 border-b border-ink/[0.14]">
            {about.services.map((s, i) => (
              <li key={s} className="relative flex items-baseline gap-4 py-3 text-[16px]">
                <DrawLine delay={0.1 + i * 0.08} />
                <Fade as="span" y={12} delay={0.2 + i * 0.08} className="flex items-baseline gap-4">
                  <span className="label text-muted">{String(i + 1).padStart(2, '0')}</span>
                  {s}
                </Fade>
              </li>
            ))}
          </ul>
        </InView>

        <InView amount={0.2} className="col-span-12 lg:col-span-3 lg:col-start-10">
          <Fade as="h3" y={8} className="label text-muted">
            (C) Stack
          </Fade>
          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-1">
            {about.stack.map((group, i) => (
              <Fade key={group.group} delay={0.15 + i * 0.1} y={14}>
                <dt className="label text-muted">{group.group}</dt>
                <dd className="mt-2 text-[16px] leading-snug">{group.items.join(', ')}</dd>
              </Fade>
            ))}
          </dl>
        </InView>
      </div>
    </section>
  );
}
