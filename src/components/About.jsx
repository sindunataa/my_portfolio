import SectionHead from './SectionHead';
import { DrawLine, Fade, InView, ScrollWords } from './motion';
import { usePrefs } from '../prefs';

export default function About() {
  const { data } = usePrefs();
  const { about, navLinks } = data;
  return (
    <section id="about" className="scroll-mt-4 pb-24 pt-20 sm:pt-28">
      <SectionHead no="04" title={navLinks[3].label} />

      <div className="gutter mt-12 grid grid-cols-12 gap-x-4 gap-y-14">
        {/* words light up as the paragraph scrolls through */}
        <ScrollWords
          key={about.statement}
          text={about.statement}
          className="col-span-12 text-[clamp(1.75rem,3.8vw,3.6rem)] leading-[1.05] tracking-[-0.04em] lg:col-span-10"
        />

        <InView amount={0.2} className="col-span-12">
          <dl className="grid grid-cols-2 gap-x-4 md:grid-cols-4">
            {about.stack.map((group, i) => (
              <div key={group.group} className="relative pb-6 pt-3">
                <DrawLine delay={i * 0.08} />
                <Fade as="dt" y={8} delay={0.1 + i * 0.08} className="label text-muted">
                  {group.group}
                </Fade>
                <Fade as="dd" y={12} delay={0.18 + i * 0.08} className="mt-3 text-[16px] leading-snug">
                  {group.items.join(', ')}
                </Fade>
              </div>
            ))}
          </dl>
        </InView>
      </div>
    </section>
  );
}
