import { useCallback, useEffect, useMemo, useState } from 'react';
import * as raw from './data/content';
import { PrefsContext } from './prefs';

// Language (en / id) and theme (light / dark), shared through one context.
// Both are remembered per visitor; storage can be unavailable, so every access is guarded.

const store = {
  get(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* private mode: fine, just not remembered */
    }
  },
};

const isPair = (v) =>
  v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === 2 && 'en' in v && 'id' in v;

// Walk the content tree and resolve every { en, id } pair to one language.
function pick(value, lang) {
  if (isPair(value)) return pick(value[lang], lang);
  if (Array.isArray(value)) return value.map((v) => pick(v, lang));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, pick(v, lang)]));
  }
  return value;
}

// Interface strings that are not part of content.js.
const ui = {
  en: {
    loading: 'Loading index',
    projects: 'projects',
    statementA: 'I build systems that keep a business',
    statementB: 'running.',
    moveClick: '(Move · Click)',
    portraitLabel: 'Halftone portrait of',
    dragScroll: 'Drag / scroll',
    previous: 'Previous',
    next: 'Next',
    open: 'Open',
    filterLabel: 'Filter projects',
    categories: { All: 'All', Professional: 'Professional', Personal: 'Personal' },
    back: '← Back',
    year: 'Year',
    stack: 'Stack',
    description: 'Description',
    impact: 'Impact',
    contributions: 'Contributions',
    links: 'Links',
    liveSite: 'Live site ↗',
    sourceCode: 'Source code ↗',
    demoData: 'Screenshot with demo data',
    redacted: 'sensitive data redacted',
    interface: 'interface',
    resume: 'Résumé',
    contactLine: 'Got a system to build?',
    contactEm: 'Let’s talk.',
    name: 'Name',
    namePh: 'Your name',
    email: 'Email',
    message: 'Message',
    messagePh: 'Tell me about the project',
    send: 'Send',
    sending: 'Sending…',
    sent: 'Message sent — I will reply soon.',
    sendError: 'Could not send. Please email me directly.',
    top: 'Top ↑',
    localTime: 'Local time in',
    themeDark: 'Dark',
    themeLight: 'Light',
    switchTheme: 'Switch to dark or light mode',
    switchLang: 'Ganti ke Bahasa Indonesia',
  },
  id: {
    loading: 'Memuat indeks',
    projects: 'project',
    statementA: 'Saya membangun sistem agar bisnis tetap',
    statementB: 'berjalan.',
    moveClick: '(Gerak · Klik)',
    portraitLabel: 'Potret halftone',
    dragScroll: 'Geser / scroll',
    previous: 'Sebelumnya',
    next: 'Berikutnya',
    open: 'Buka',
    filterLabel: 'Saring project',
    categories: { All: 'Semua', Professional: 'Profesional', Personal: 'Pribadi' },
    back: '← Kembali',
    year: 'Tahun',
    stack: 'Teknologi',
    description: 'Deskripsi',
    impact: 'Dampak',
    contributions: 'Kontribusi',
    links: 'Tautan',
    liveSite: 'Situs live ↗',
    sourceCode: 'Kode sumber ↗',
    demoData: 'Screenshot dengan data demo',
    redacted: 'data sensitif disamarkan',
    interface: 'tampilan',
    resume: 'Résumé',
    contactLine: 'Punya sistem untuk dibangun?',
    contactEm: 'Ayo ngobrol.',
    name: 'Nama',
    namePh: 'Nama kamu',
    email: 'Email',
    message: 'Pesan',
    messagePh: 'Ceritakan project-nya',
    send: 'Kirim',
    sending: 'Mengirim…',
    sent: 'Pesan terkirim — saya akan segera membalas.',
    sendError: 'Gagal mengirim. Silakan email saya langsung.',
    top: 'Atas ↑',
    localTime: 'Waktu lokal di',
    themeDark: 'Gelap',
    themeLight: 'Terang',
    switchTheme: 'Ganti mode gelap atau terang',
    switchLang: 'Switch to English',
  },
};

function initialLang() {
  const saved = store.get('lang');
  if (saved === 'en' || saved === 'id') return saved;
  return (navigator.language || '').toLowerCase().startsWith('id') ? 'id' : 'en';
}

function initialTheme() {
  // index.html sets data-theme before first paint; read it back so React agrees.
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function PrefsProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);
  const [theme, setThemeState] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#121212' : '#EEECE7');
  }, [theme]);

  const setLang = useCallback((next) => {
    setLangState(next);
    store.set('lang', next);
  }, []);

  const setTheme = useCallback((next) => {
    // Set the attribute right away: child effects (e.g. the halftone) run before ours.
    document.documentElement.dataset.theme = next;
    setThemeState(next);
    store.set('theme', next);
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, theme, setTheme, t: ui[lang], data: pick({ ...raw }, lang) }),
    [lang, setLang, theme, setTheme]
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}
