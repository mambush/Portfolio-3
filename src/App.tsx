import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import DesignShowcase from './components/DesignShowcase';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { navigation } from './data/portfolio';

const sectionIds = navigation.map((item) => item.id);

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
    }
    setTimeout(() => setLoading(false), 800);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const observerTarget = useMemo(
    () =>
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0.25 },
      ),
    [],
  );

  useEffect(() => {
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    elements.forEach((el) => observerTarget.observe(el));
    return () => elements.forEach((el) => observerTarget.unobserve(el));
  }, [observerTarget]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 selection:bg-sky-400 selection:text-slate-950 dark:bg-slate-950 dark:text-slate-100 dark:selection:text-slate-100">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="space-y-4 text-center">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-fuchsia-600 shadow-glow animate-pulse">
                <span className="text-2xl font-semibold">SN</span>
              </div>
              <p className="text-slate-300">Loading your modern developer portfolio…</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.18),_transparent_26%),radial-gradient(circle_at_10%_10%,_rgba(59,130,246,0.2),_transparent_20%)] before:absolute before:inset-0 before:bg-slate-100 before:opacity-70 dark:before:bg-slate-950">
        <div className="relative z-10">
          <Navbar activeSection={activeSection} setTheme={setTheme} theme={theme} />
          <main className="mx-auto max-w-7xl px-6 pb-24 pt-6 md:px-8">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <DesignShowcase />
            <Education />
            <Contact />
          </main>
          <Footer />
          <ScrollToTop />
        </div>
      </div>
    </div>
  );
}

export default App;
