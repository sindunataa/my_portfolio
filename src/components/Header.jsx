import useClock from '../hooks/useClock';
import { profile } from '../data/content';

// Top bar: name on the left, live local clock on the right.
export default function Header() {
  const time = useClock(profile.timeZone);

  return (
    <header className="gutter pointer-events-none fixed inset-x-0 top-0 z-40 flex items-baseline justify-between pt-4 text-white mix-blend-difference">
      <a href="#top" className="pointer-events-auto text-[15px] font-semibold leading-none tracking-[-0.02em]">
        {profile.name}
      </a>
      <p className="label tabular-nums" aria-label={`Local time in ${profile.location}`}>
        {profile.cityCode} {time.slice(0, 5)}
      </p>
    </header>
  );
}
