import { DrawLine, Fade, InView, SplitText } from './motion';

// Section opener: hairline draws in, (NN) index and note fade up,
// title rises letter by letter.
export default function SectionHead({ no, title, note, dark = false }) {
  const tone = dark ? 'text-paper/50' : 'text-muted';

  return (
    <InView amount={0.4} className="gutter relative pt-4">
      <DrawLine dark={dark} />
      <div className="flex items-start justify-between gap-6">
        <Fade as="span" y={10} className={`label ${tone}`}>
          ({no})
        </Fade>
        {note && (
          <Fade as="span" y={10} delay={0.15} className={`label text-right ${tone}`}>
            {note}
          </Fade>
        )}
      </div>
      <h2 className="mt-6 whitespace-nowrap text-[clamp(2.75rem,8vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.045em]">
        <SplitText text={title} by="char" delay={0.1} />
      </h2>
    </InView>
  );
}
