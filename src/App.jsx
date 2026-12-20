import { MotionConfig } from 'framer-motion';
import { useCallback, useMemo, useRef, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import { useActiveSection } from './hooks/useActiveSection';
import { useMediaQuery } from './hooks/useMediaQuery';
import About from './sections/About';
import Contact from './sections/Contact';
import Education from './sections/Education';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Resume from './sections/Resume';
import Skills from './sections/Skills';

export default function App() {
  const sectionIds = useMemo(
    () => ['home', 'about', 'skills', 'projects', 'experience', 'education', 'resume', 'contact'],
    []
  );
  const activeSection = useActiveSection(sectionIds);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const notify = useCallback((message, tone = 'success') => {
    window.clearTimeout(toastTimerRef.current);
    const id = Date.now();
    setToast({ id, message, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 4200);
  }, []);

  const dismissToast = useCallback(() => {
    window.clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#05050a] text-[#f4f4f9]">
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <div className="noise-overlay pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
        <Loader reducedMotion={reducedMotion} />
        <CustomCursor />

        <Navbar activeSection={activeSection === 'education' ? 'experience' : activeSection} />

        <main id="main" className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Resume />
          <Contact onNotify={notify} />
        </main>

        <Footer />
        <Toast toast={toast} onDismiss={dismissToast} />
      </div>
    </MotionConfig>
  );
}
