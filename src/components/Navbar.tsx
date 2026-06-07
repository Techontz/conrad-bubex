import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Overview", id: "hero" },
    { label: "About", id: "about" },
    { label: "Work", id: "projects" },
    { label: "Timeline", id: "experience" },
    { label: "Contact", id: "contact" },
  ];

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/70 backdrop-blur-xl border-b border-zinc-100 py-4"
          : "bg-transparent py-8"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <button
          onClick={() => scrollToSection("hero")}
          className="font-display font-black tracking-tight text-sm hover:opacity-60 transition-opacity cursor-pointer text-black"
        >
          C.V.B
        </button>

        {/* Desktop Links - Minimal Pill */}
        <nav className="hidden md:flex items-center gap-1 bg-zinc-50 border border-zinc-200/50 p-1 rounded-full">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-1.5 text-[11px] font-medium tracking-wide transition-colors duration-300 cursor-pointer rounded-full ${
                  isActive ? "text-black" : "text-zinc-500 hover:text-black"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeTabPill"
                    className="absolute inset-0 bg-white shadow-xs border border-zinc-200/40 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Minimal Action */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => scrollToSection("contact")}
            className="hidden sm:inline-block text-[11px] font-bold tracking-wider uppercase border border-black bg-black text-white px-5 py-2.5 rounded-full hover:bg-transparent hover:text-black transition-all duration-300 cursor-pointer"
          >
            Initiate Project
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-1.5 text-black hover:opacity-60 transition-opacity cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="absolute top-full left-0 right-0 bg-white border-b border-zinc-100 shadow-md px-6 py-8 flex flex-col gap-6 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center justify-between py-3 px-4 rounded-xl text-left transition-all cursor-pointer ${
                      isActive
                        ? "bg-black text-white font-semibold"
                        : "text-zinc-550 hover:bg-zinc-50 hover:text-black"
                    }`}
                  >
                    <span className="text-xs font-medium tracking-wider uppercase">{item.label}</span>
                    <span className="text-[10px] font-mono opacity-40">0{index + 1}</span>
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => scrollToSection("contact")}
              className="w-full text-center bg-black text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl cursor-pointer"
            >
              Initiate Project
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
