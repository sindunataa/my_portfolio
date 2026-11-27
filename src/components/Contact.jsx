import { useState } from 'react';
import emailjs from '@emailjs/browser';
import SectionHead from './SectionHead';
import { DrawLine, Fade, InView, SplitText } from './motion';
import useClock from '../hooks/useClock';
import { profile } from '../data/content';

// EmailJS IDs are public by design; set them in .env to override.
const EMAILJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_z3trlfb',
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_byh3qdk',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'yABACNFMAfl0pQgoE',
};

const empty = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const time = useClock(profile.timeZone);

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
    <section id="contact" className="scroll-mt-4 bg-ink pb-16 pt-8 text-paper">
      <SectionHead no="05" title="Contact" note="Open file" dark />

      <div className="gutter mt-12 grid grid-cols-12 gap-x-4 gap-y-16">
        <InView amount={0.3} className="col-span-12 lg:col-span-6">
          <p className="text-[clamp(1.9rem,4.4vw,4.25rem)] leading-[1.02] tracking-[-0.04em]">
            <SplitText text="Have a system that needs building?" stagger={0.05} />{' '}
            <Fade as="em" delay={0.45} y={16} className="inline-block font-serif font-normal italic text-paper/60">
              Let&rsquo;s talk.
            </Fade>
          </p>
          <Fade delay={0.55} y={16}>
          <a
            href={`mailto:${profile.email}`}
            className="link-draw mt-10 inline-block break-all text-[clamp(1.15rem,2.2vw,1.8rem)] tracking-[-0.02em]">
            {profile.email}
          </a>
          </Fade>
          <Fade as="ul" delay={0.65} y={12} className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="label link-draw">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="label link-draw">
                Résumé ↗
              </a>
            </li>
          </Fade>
        </InView>

        <InView amount={0.2} className="col-span-12 lg:col-span-5 lg:col-start-8">
          <form onSubmit={onSubmit} className="space-y-8">
            <Fade as="label" delay={0.1} y={18} className="block">
              <span className="label text-paper/50">(01) Name</span>
              <input
                className="field-input"
                type="text"
                name="name"
                autoComplete="name"
                required
                maxLength={120}
                value={form.name}
                onChange={onChange}
                placeholder="Your name"
              />
            </Fade>
            <Fade as="label" delay={0.2} y={18} className="block">
              <span className="label text-paper/50">(02) Email</span>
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
              <span className="label text-paper/50">(03) Message</span>
              <textarea
                className="field-input resize-none"
                name="message"
                rows={5}
                required
                maxLength={4000}
                value={form.message}
                onChange={onChange}
                placeholder="Tell me about the project"
              />
            </Fade>

            <Fade delay={0.45} y={18} className="flex items-center justify-between gap-4">
              <p className="label text-paper/60" role="status" aria-live="polite">
                {status === 'sent' && 'Message sent — I will reply soon.'}
                {status === 'error' && 'Could not send. Please email me directly.'}
              </p>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-paper px-6 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-accent hover:text-paper disabled:cursor-wait disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : 'Send message'}
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </Fade>
          </form>
        </InView>
      </div>

      {/* footer */}
      <footer className="gutter mt-28">
        <InView
          as="p"
          amount={0.3}
          aria-hidden="true"
          className="select-none whitespace-nowrap -ml-[0.04em] text-[23.4vw] lg:text-[24.2vw] font-medium leading-[0.78] tracking-[-0.065em] text-paper/10">
          <SplitText text={profile.name} by="char" stagger={0.05} />
        </InView>
        <InView amount={0.5} className="relative mt-6 grid grid-cols-2 gap-x-4 gap-y-6 pb-28 pt-4 md:grid-cols-3">
          <DrawLine dark />
          <p className="label text-paper/50">© {new Date().getFullYear()} {profile.name} — All rights reserved</p>
          <p className="label text-paper/50">
            {profile.cityCode} {time} {profile.timeZoneLabel}
          </p>
          <a href="#top" className="label link-draw justify-self-end text-paper/70">
            Back to top ↑
          </a>
        </InView>
      </footer>
    </section>
  );
}
