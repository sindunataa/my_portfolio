import useClock from '../hooks/useClock';
import { profile } from '../data/content';

// Top bar: name on the left, live local clock on the right.
// Navigation lives in the floating Dock at the bottom.
export default function Header() {
  const time = useClock(profile.timeZone);

  return (
    <header className="gutter pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between pt-4 text-white mix-blend-difference">
      <a href="#top" className="pointer-events-auto leading-none">
        <span className="block text-[15px] font-semibold tracking-[-0.02em]">
          {profile.name}
        </span>
        <span className="label mt-1.5 block opacity-60">{profile.role}</span>
      </a>

      <p className="label text-right leading-none" aria-label={`Local time in ${profile.location}`}>
        <span className="tabular-nums">
          {profile.cityCode} {time}
        </span>{' '}
        <span className="opacity-60">{profile.timeZoneLabel}</span>
        <span className="mt-1.5 block opacity-60">{profile.location}</span>
      </p>
    </header>
  );
}
