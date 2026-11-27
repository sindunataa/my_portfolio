import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Hud from './components/Hud';
import Dock from './components/Dock';
import Hero from './components/Hero';
import WorkField from './components/WorkField';
import Archive from './components/Archive';
import Career from './components/Career';
import About from './components/About';
import Contact from './components/Contact';
import CaseFile from './components/CaseFile';

export default function App() {
  const reduceMotion = useReducedMotion();
  const [loading, setLoading] = useState(!reduceMotion);
  const [openId, setOpenId] = useState(null);

  const finishLoading = useCallback(() => setLoading(false), []);
  const closeCase = useCallback(() => setOpenId(null), []);

  // Lock page scroll while the preloader or a case file is on screen.
  useEffect(() => {
    const locked = loading || openId !== null;
    document.documentElement.style.overflow = locked ? 'hidden' : '';
  }, [loading, openId]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain">
        <AnimatePresence>
          {loading && <Preloader key="preloader" onDone={finishLoading} />}
        </AnimatePresence>

        <Header />
        <Hud />
        <Dock />

        <main>
          <Hero />
          <WorkField onOpen={setOpenId} />
          <Archive onOpen={setOpenId} />
          <Career />
          <About />
        </main>
        <Contact />

        <AnimatePresence>
          {openId && (
            <CaseFile key="case" id={openId} onClose={closeCase} onNavigate={setOpenId} />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
