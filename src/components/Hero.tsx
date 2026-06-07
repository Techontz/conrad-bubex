import { motion } from "motion/react";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden px-6 md:px-12"
    >

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]
          [-webkit-mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]
        "
      >
        <source src="/videos/developer.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-white z-[1]" />
      
      {/* White Overlay */}
      <div className="absolute inset-0 bg-white/55 z-[1]" />

      {/* Background Micro Accents (Very subtle Apple aesthetic) */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-white/10 via-white/30 to-white/70" />
      
      {/* Dynamic line markings reminiscent of architecture blueprints */}
      <div className="absolute top-0 bottom-0 left-12 md:left-24 w-px bg-zinc-100/60 z-0" />
      <div className="absolute top-0 bottom-0 right-12 md:right-24 w-px bg-zinc-100/60 z-0" />

      <div className="max-w-4xl mx-auto w-full relative z-10 flex flex-col items-start text-left pt-16">
        
        {/* Subtle status tag */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 font-mono text-[9px] tracking-[0.25em] text-zinc-400 uppercase flex items-center gap-2"
        >
          <span className="h-1.5 w-1.5 bg-black rounded-full animate-ping" />
          <span>ESTABLISHED DAR ES SALAAM, TZ</span>
        </motion.div>

        {/* Massive Name Statements */}
        <div className="space-y-1 md:space-y-2 select-none mb-4">
          <h1 className="overflow-hidden">
            <motion.span
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="block font-display font-black text-6xl sm:text-7xl md:text-9xl tracking-tighter text-black leading-none uppercase"
            >
              CONRAD
            </motion.span>
          </h1>
          <h1 className="overflow-hidden">
            <motion.span
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="block font-display font-black text-6xl sm:text-7xl md:text-9xl tracking-tighter text-black leading-none uppercase"
            >
              VICTOR
            </motion.span>
          </h1>
          <h1 className="overflow-hidden">
            <motion.span
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="block font-display font-black text-6xl sm:text-7xl md:text-9xl tracking-tighter text-black leading-none uppercase"
            >
              BUBERWA
            </motion.span>
          </h1>
        </div>

        {/* Triple Identity Badges & Mission */}
        <div className="relative pl-1">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-6 text-xs sm:text-sm font-display font-medium text-zinc-400"
          >
            <span>Software Engineer.</span>
            <span className="h-1 w-1 bg-zinc-300 rounded-full hidden sm:inline" />
            <span>Founder.</span>
            <span className="h-1 w-1 bg-zinc-300 rounded-full hidden sm:inline" />
            <span>Building Since 2021.</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-medium text-xl sm:text-2xl md:text-3.5xl tracking-normal text-zinc-900 leading-tight mb-12 max-w-lg text-balance"
          >
            Building products,
            not just projects.
          </motion.p>

          {/* Action Blocks */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => onNavigate("projects")}
              className="bg-black text-white text-[11px] font-bold tracking-wider uppercase px-8 py-4 rounded-full border border-black hover:bg-transparent hover:text-black transition-all duration-450 cursor-pointer shadow-lg shadow-black/5"
            >
              View Work
            </button>
            <button
              onClick={() => onNavigate("contact")}
              className="bg-transparent text-black text-[11px] font-bold tracking-wider uppercase px-8 py-4 rounded-full border border-zinc-200 hover:border-black transition-all duration-450 cursor-pointer"
            >
              Contact
            </button>
          </motion.div>
        </div>

      </div>

      {/* Subtle bottom indicator */}
      <div className="absolute bottom-10 left-12 md:left-24 z-10 font-mono text-[9px] text-zinc-450 tracking-[0.2em]">
        CHAPTER I / INTRODUCTION
      </div>
    </section>
  );
}
