import { useState } from 'react';
import emailjs from '@emailjs/browser';
import SectionHead from './SectionHead';
import { Fade, InView, SplitText } from './motion';
import { usePrefs } from '../prefs';

// EmailJS IDs are public by design; set them in .env to override.
const EMAILJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_z3trlfb',
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_byh3qdk',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'yABACNFMAfl0pQgoE',
};

const empty = { name: '', email: '', message: '' };

export default function Contact() {
  const { t, data } = usePrefs();
  const { profile, navLinks } = data;
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      await emailjs.send(
        EMAILJS.service,
        EMAILJS.template,
        {
          from_name: form.name,
          to_name: profile.name,
          from_email: form.email,
          to_email: profile.email,
          message: form.message,
        },
        EMAILJS.publicKey
      );
      setStatus('sent');
      setForm(empty);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="scroll-mt-4 bg-ink pt-20 text-paper sm:pt-28">
      <SectionHead no="05" title={navLinks[4].label} dark />

      <div className="gutter mt-12 grid grid-cols-12 gap-x-4 gap-y-16">
        <InView amount={0.3} className="col-span-12 lg:col-span-6">
          <p className="text-[clamp(2rem,4.6vw,4.5rem)] leading-[0.98] tracking-[-0.045em]">
            <SplitText key={t.contactLine} text={t.contactLine} stagger={0.05} />{' '}
            <Fade as="em" delay={0.4} y={16} className="inline-block font-serif font-normal italic text-paper/60">
              {t.contactEm}
            </Fade>
          </p>
          <Fade as="ul" delay={0.55} y={12} className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="label link-draw">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="label link-draw">
                {t.resume} ↗
              </a>
            </li>
          </Fade>
        </InView>

        <InView amount={0.2} className="col-span-12 lg:col-span-5 lg:col-start-8">
          <form onSubmit={onSubmit} className="space-y-8">
            <Fade as="label" delay={0.1} y={18} className="block">
              <span className="label text-paper/50">{t.name}</span>
              <input
                className="field-input"
                type="text"
                name="name"
                autoComplete="name"
                required
                maxLength={120}
                value={form.name}
                onChange={onChange}
                placeholder={t.namePh}
              />
            </Fade>
            <Fade as="label" delay={0.2} y={18} className="block">
              <span className="label text-paper/50">{t.email}</span>
              <input
                className="field-input"
                type="email"
                name="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={onChange}
                placeholder="you@company.com"
              />
            </Fade>
            <Fade as="label" delay={0.3} y={18} className="block">
              <span className="label text-paper/50">{t.message}</span>
              <textarea
                className="field-input resize-none"
                name="message"
                rows={5}
                required
                maxLength={4000}
                value={form.message}
                onChange={onChange}
                placeholder={t.messagePh}
              />
            </Fade>

            <Fade delay={0.45} y={18} className="flex items-center justify-between gap-4">
              <p className="label text-paper/60" role="status" aria-live="polite">
                {status === 'sent' && t.sent}
                {status === 'error' && t.sendError}
              </p>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex shrink-0 items-center gap-3 border border-paper bg-paper px-6 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-accent hover:text-paper disabled:cursor-wait disabled:opacity-60">
                {status === 'sending' ? t.sending : t.send}
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </Fade>
          </form>
        </InView>
      </div>

      {/* giant email: the whole block is the link */}
      <InView amount={0.4} className="mt-24 border-y border-paper/40">
        <a
          href={`mailto:${profile.email}`}
          className="group relative block overflow-hidden py-6 sm:py-10">
          <span
            aria-hidden="true"
            className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100"
          />
          <span className="gutter relative flex items-center justify-between gap-6">
            <span className="break-all text-[clamp(1.6rem,6.2vw,6rem)] font-medium leading-none tracking-[-0.05em]">
              <SplitText text={profile.email} by="char" stagger={0.015} />
            </span>
            <span className="shrink-0 text-[clamp(1.6rem,5vw,5rem)] leading-none transition-transform duration-500 group-hover:-rotate-45">
              →
            </span>
          </span>
        </a>
      </InView>

      <footer className="gutter flex items-baseline justify-between gap-4 pb-24 pt-5 sm:pb-28">
        <p className="label text-paper/50">© {new Date().getFullYear()} {profile.name}</p>
        <a href="#top" className="label link-draw text-paper/70">
          {t.top}
        </a>
      </footer>
    </section>
  );
}
