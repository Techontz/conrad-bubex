import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ImpactMetrics from "./components/ImpactMetrics";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isLoading, setIsLoading] = useState(true);

  // 1. Core Startup Loader simulation for premium introduction
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800); // 1.8 seconds sleek loading sequence
    return () => clearTimeout(timer);
  }, []);

  // 2. Intersection Observer to highlight current active header buttons smoothly
  useEffect(() => {
    if (isLoading) return;

    const sections = [
      "hero",
      "about",
      "projects",
      "experience",
      "contact",
    ];

    const observers = sections.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          threshold: 0.25,
          rootMargin: "-80px 0px 0px 0px",
        }
      );

      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) {
          obs.observer.unobserve(obs.element);
        }
      });
    };
  }, [isLoading]);

  const handleNavigate = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="bg-white min-h-screen text-black antialiased relative">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
            className="fixed inset-0 bg-black text-white z-50 flex flex-col items-center justify-center p-6 select-none"
          >
            <div className="flex flex-col items-center max-w-md w-full">
              {/* Animated Text initials */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="flex flex-col items-center gap-1.5"
              >
                <h1 className="font-display font-medium text-[11px] tracking-[0.25em] text-center text-white/90 uppercase">
                  CONRAD VICTOR BUBERWA
                </h1>
                <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest mt-1">
                  PRODUCT LAUNCH PIPELINE
                </p>
              </motion.div>

              {/* Dynamic Loading Progress Bar */}
              <div className="w-24 h-0.5 bg-zinc-850 rounded-full mt-8 overflow-hidden relative">
                <motion.div
                  initial={{ left: "-100%" }}
                  animate={{ left: "100%" }}
                  transition={{ duration: 1.4, repeat: 0, ease: "easeInOut" }}
                  className="absolute inset-0 bg-white"
                />
              </div>

              {/* Minimal status footnote */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="font-mono text-[8px] text-zinc-650 tracking-widest mt-10 uppercase"
              >
                TechOn-Software LLC
              </motion.p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col min-h-screen"
          >
            <Navbar activeSection={activeSection} />

            <main className="flex-grow">
              <Hero onNavigate={handleNavigate} />
              <About />
              <ImpactMetrics />
              <Projects />
              <Timeline />
              <Contact />
            </main>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
