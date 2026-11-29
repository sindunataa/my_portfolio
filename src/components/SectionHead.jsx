import { DrawLine, Fade, InView, SplitText } from './motion';

// Section opener: hard rule draws in, index number fades, title rises.
export default function SectionHead({ no, title, dark = false, children }) {
  return (
    <InView amount={0.4} className="gutter relative pt-3">
      <DrawLine dark={dark} />
      <div className="flex items-end justify-between gap-6">
        <h2 className="whitespace-nowrap text-[clamp(3rem,9vw,8.5rem)] font-medium leading-[0.85] tracking-[-0.055em]">
          <SplitText key={title} text={title} by="char" delay={0.1} />
        </h2>
        <Fade as="span" y={10} className={`label pb-2 ${dark ? 'text-paper/50' : 'text-muted'}`}>
          {children ?? `(${no})`}
        </Fade>
      </div>
    </InView>
  );
}
