import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { usePrefs } from '../prefs';

// A small working terminal across the top of the hero. It types `whoami` by itself
// once the intro is done; visitors can then run real commands that open projects,
// switch theme or language, and jump to contact.

const ease = [0.22, 1, 0.36, 1];
const PROMPT = 'visitor@sindunata:~$';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const pad = (n) => String(n).padStart(2, '0');

function span(sinceIso) {
  const since = new Date(`${sinceIso}T00:00:00`);
  const now = new Date();
  let y = now.getFullYear() - since.getFullYear();
  let m = now.getMonth() - since.getMonth();
  let d = now.getDate() - since.getDate();
  if (d < 0) {
    m -= 1;
    d += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }
  if (m < 0) {
    y -= 1;
    m += 12;
  }
  return { text: `${y}y ${pad(m)}m ${pad(d)}d`, since: `${MONTHS[since.getMonth()]} ${since.getFullYear()}` };
}

const copy = {
  en: {
    title: 'Terminal',
    hint: 'type help',
    placeholder: 'type a command…',
    help: [
      ['whoami', 'who is behind this site'],
      ['projects', 'list the index'],
      ['open <no>', 'open a project, e.g. open 3'],
      ['stack', 'tools I work with'],
      ['uptime', 'how long I have been shipping'],
      ['theme', 'switch dark / light'],
      ['lang', 'switch English / Indonesian'],
      ['hire', 'get in touch'],
      ['clear', 'clear the screen'],
    ],
    whoami: 'Sindunata. Application developer. I build the systems a business bills, stocks and runs on.',
    tip: 'Try: projects, open 3, theme, lang, hire.',
    openHint: 'Run "open <no>" to read one.',
    opening: (name) => `Opening ${name}…`,
    noProject: (q) => `No project "${q}". Run "projects" to see the list.`,
    uptime: (s) => `up ${s.text}, shipping since ${s.since}.`,
    theme: (t) => `Theme set to ${t}.`,
    lang: 'Bahasa diganti ke Indonesia.',
    hire: (email) => `Email ${email}, or scroll down: the form is waiting.`,
    sudo: ['[sudo] password for recruiter: ********', 'Access granted. Taking you to the contact form…'],
    notFound: (c) => `command not found: ${c}. Type "help".`,
  },
  id: {
    title: 'Terminal',
    hint: 'ketik help',
    placeholder: 'ketik perintah…',
    help: [
      ['whoami', 'siapa di balik situs ini'],
      ['projects', 'daftar project'],
      ['open <no>', 'buka project, misal open 3'],
      ['stack', 'teknologi yang saya pakai'],
      ['uptime', 'sudah berapa lama saya berkarya'],
      ['theme', 'ganti gelap / terang'],
      ['lang', 'ganti Inggris / Indonesia'],
      ['hire', 'hubungi saya'],
      ['clear', 'bersihkan layar'],
    ],
    whoami: 'Sindunata. Application developer. Saya membangun sistem untuk menagih, mengelola stok, dan menjalankan bisnis.',
    tip: 'Coba: projects, open 3, theme, lang, hire.',
    openHint: 'Jalankan "open <no>" untuk membaca salah satunya.',
    opening: (name) => `Membuka ${name}…`,
    noProject: (q) => `Project "${q}" tidak ada. Jalankan "projects" untuk melihat daftar.`,
    uptime: (s) => `up ${s.text}, berkarya sejak ${s.since}.`,
    theme: (t) => `Tema diganti ke ${t === 'dark' ? 'gelap' : 'terang'}.`,
    lang: 'Language switched to English.',
    hire: (email) => `Email ke ${email}, atau scroll ke bawah: formnya sudah menunggu.`,
    sudo: ['[sudo] password untuk recruiter: ********', 'Akses diberikan. Mengantar kamu ke form kontak…'],
    notFound: (c) => `perintah tidak ditemukan: ${c}. Ketik "help".`,
  },
};

export default function HeroTerminal({ delay = 0, onOpen }) {
  const { lang, setLang, theme, setTheme, data } = usePrefs();
  const { profile, projects, about } = data;
  const c = copy[lang];
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState('');
  const [history, setHistory] = useState([]);
  const [hIndex, setHIndex] = useState(-1);
  const inputRef = useRef(null);
  const screenRef = useRef(null);
  const booted = useRef(false);

  const print = (...out) => setLines((l) => [...l, ...out].slice(-60));
  const echo = (cmd) => ({ kind: 'cmd', text: cmd });
  const goContact = () =>
    window.setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 700);

  const run = (rawCmd) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    const [name, ...args] = cmd.split(/\s+/);
    const arg = args.join(' ');
    const key = name.toLowerCase();
    if (key === 'clear') {
      setLines([]);
      return;
    }
    const out = [echo(cmd)];
    switch (key) {
      case 'help':
        c.help.forEach(([k, v]) => out.push({ kind: 'help', k, v }));
        break;
      case 'whoami':
        out.push({ text: c.whoami });
        break;
      case 'projects':
      case 'ls':
        projects.forEach((p) => out.push({ kind: 'row', k: p.no, v: `${p.name} — ${p.type}` }));
        out.push({ text: c.openHint, muted: true });
        break;
      case 'open':
      case 'cat': {
        const q = arg.toLowerCase();
        const n = Number.parseInt(q, 10);
        const hit = projects.find(
          (p) => (n && Number.parseInt(p.no, 10) === n) || p.id === q || p.name.toLowerCase().includes(q || '\u0000')
        );
        if (hit) {
          out.push({ text: c.opening(hit.name) });
          window.setTimeout(() => onOpen?.(hit.id), 350);
        } else out.push({ text: c.noProject(arg), muted: true });
        break;
      }
      case 'stack':
        about.stack.forEach((g) => out.push({ kind: 'row', k: g.group, v: g.items.join(', ') }));
        break;
      case 'uptime':
        out.push({ text: c.uptime(span(profile.since)) });
        break;
      case 'theme': {
        const next = arg === 'dark' || arg === 'light' ? arg : theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        out.push({ text: c.theme(next) });
        break;
      }
      case 'lang': {
        const next = arg === 'en' || arg === 'id' ? arg : lang === 'en' ? 'id' : 'en';
        out.push({ text: next === lang ? '' : c.lang });
        setLang(next);
        break;
      }
      case 'hire':
      case 'contact':
        out.push({ text: c.hire(profile.email) });
        goContact();
        break;
      case 'sudo':
        c.sudo.forEach((t) => out.push({ text: t }));
        goContact();
        break;
      case 'resume':
        window.open(profile.resume, '_blank', 'noopener');
        break;
      default:
        out.push({ text: c.notFound(name), muted: true });
    }
    print(...out.filter((o) => o.text !== ''));
    setHistory((h) => [cmd, ...h].slice(0, 30));
    setHIndex(-1);
  };

  // Self-typing `whoami` once the intro has finished.
  useEffect(() => {
    if (booted.current) return undefined;
    booted.current = true;
    const word = 'whoami';
    const timers = [];
    const start = delay * 1000 + 500;
    [...word].forEach((_, i) => {
      timers.push(window.setTimeout(() => setTyping(word.slice(0, i + 1)), start + i * 90));
    });
    timers.push(
      window.setTimeout(() => {
        setTyping('');
        setLines([
          { kind: 'cmd', text: word },
          { kind: 'whoami' },
          { kind: 'tip' },
        ]);
      }, start + word.length * 90 + 350)
    );
    return () => timers.forEach(window.clearTimeout);
  }, [delay]);

  useEffect(() => {
    const el = screenRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      run(input);
      setInput('');
    } else if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      const i = Math.min(history.length - 1, hIndex + 1);
      setHIndex(i);
      setInput(history[i]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const i = hIndex - 1;
      setHIndex(Math.max(-1, i));
      setInput(i < 0 ? '' : history[i]);
    }
  };

  const render = (l, i) => {
    if (l.kind === 'cmd')
      return (
        <p key={i}>
          <span className="text-muted">{PROMPT}</span> {l.text}
        </p>
      );
    // whoami / tip lines follow the current language even after a switch
    if (l.kind === 'whoami') return <p key={i}>{c.whoami}</p>;
    if (l.kind === 'tip')
      return (
        <p key={i} className="text-muted">
          {c.tip}
        </p>
      );
    if (l.kind === 'help' || l.kind === 'row')
      return (
        <p key={i} className="flex gap-4">
          <span className={`w-28 shrink-0 ${l.kind === 'help' ? 'text-accent' : 'text-muted'}`}>{l.k}</span>
          <span className="min-w-0">{l.v}</span>
        </p>
      );
    return (
      <p key={i} className={l.muted ? 'text-muted' : ''}>
        {l.text}
      </p>
    );
  };

  return (
    <div className="gutter hidden grid-cols-12 gap-x-4 md:grid">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay }}
        className="relative col-span-8 pt-3 lg:col-span-6"
        onClick={() => inputRef.current?.focus()}>
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay, ease }}
          className="absolute inset-x-0 top-0 h-px origin-left bg-ink"
        />
        <div className="label flex justify-between text-muted">
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 animate-pulse bg-accent" />
            {c.title}
          </span>
          <span>{c.hint}</span>
        </div>

        <div
          ref={screenRef}
          role="log"
          aria-live="polite"
          className="no-scrollbar mt-3 h-[6.25rem] space-y-1 overflow-y-auto overscroll-contain font-mono text-[13px] leading-[1.55]">
          {lines.map(render)}
        </div>

        <label className="mt-1 flex items-center gap-2 font-mono text-[13px] leading-[1.55]">
          <span className="shrink-0 text-muted">{PROMPT}</span>
          <span className="relative min-w-0 flex-1">
            <input
              ref={inputRef}
              value={typing || input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              readOnly={Boolean(typing)}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              aria-label="Terminal command"
              placeholder={typing ? '' : c.placeholder}
              className="w-full bg-transparent caret-accent outline-none focus-visible:outline-none placeholder:text-muted/60"
            />
          </span>
        </label>
      </motion.div>
    </div>
  );
}
