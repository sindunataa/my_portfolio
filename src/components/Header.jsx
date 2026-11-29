import { motion } from 'framer-motion';
import useClock from '../hooks/useClock';
import { usePrefs } from '../prefs';

const Sun = () => (
  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="8" cy="8" r="3" />
    <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6 13 13M3 13l1.4-1.4M11.6 4.4 13 3" />
  </svg>
);

const Moon = () => (
  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="currentColor" aria-hidden="true">
    <path d="M13.5 10.2A6 6 0 0 1 5.8 2.5a6 6 0 1 0 7.7 7.7Z" />
  </svg>
);

// Switch with a label on each side; the knob slides to the active side.
function Toggle({ on, onToggle, left, right, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      className="label pointer-events-auto flex items-center gap-1.5 py-1">
      <span className={`transition-opacity duration-300 ${on ? 'opacity-40' : ''}`}>{left}</span>
      <span className="relative flex h-[14px] w-[26px] items-center rounded-full border border-current px-[2px]">
        <motion.span
          className="block h-2 w-2 rounded-full bg-current"
          initial={false}
          animate={{ x: on ? 12 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        />
      </span>
      <span className={`transition-opacity duration-300 ${on ? '' : 'opacity-40'}`}>{right}</span>
    </button>
  );
}

// Top bar: name on the left; language switch, theme switch and live clock on the right.
export default function Header() {
  const { t, lang, setLang, theme, setTheme, data } = usePrefs();
  const { profile } = data;
  const time = useClock(profile.timeZone);

  return (
    <header className="gutter pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between pt-3 text-white mix-blend-difference">
      <a href="#top" className="pointer-events-auto text-[15px] font-semibold leading-none tracking-[-0.02em]">
        {profile.name}
      </a>
      <div className="flex items-center gap-3 sm:gap-6">
        <Toggle
          on={lang === 'id'}
          onToggle={() => setLang(lang === 'en' ? 'id' : 'en')}
          left="EN"
          right="ID"
          label={t.switchLang}
        />
        <Toggle
          on={theme === 'dark'}
          onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          left={<Sun />}
          right={<Moon />}
          label={t.switchTheme}
        />
        <p className="label hidden tabular-nums xs:block" aria-label={`${t.localTime} ${profile.location}`}>
          {profile.cityCode} {time.slice(0, 5)}
        </p>
      </div>
    </header>
  );
}
