import { PROJECTS } from "../data";
import { motion } from "motion/react";

export default function Projects() {
  return (
    <section id="projects" className="bg-white py-24 select-none">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        {/* Header statement */}
        <div className="mb-24 text-left">
          <span className="font-mono text-[9px] tracking-[0.25em] text-zinc-400 uppercase block mb-3">
            CHAPTER III / THE SHOWCASE
          </span>
          <h2 className="font-display font-black text-3xl md:text-5xl tracking-tight text-black uppercase">
            Product Launches
          </h2>
          <div className="h-px w-16 bg-black mt-6" />
        </div>

        {/* Narrative Apple-style Full Page Scroll Blocks */}
        <div className="space-y-48">
          {PROJECTS.map((proj, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={proj.id}
                className="flex flex-col gap-12"
              >
                {/* Text Headline Header */}
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 border-b border-zinc-100 pb-6 w-full">
                  <div>
                    <span className="font-mono text-[9px] text-zinc-400 tracking-widest font-bold uppercase block mb-1">
                      LAUNCH 0{idx + 1}
                    </span>
                    <h3 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tighter text-black uppercase">
                      {proj.title}
                    </h3>
                  </div>
                  <p className="font-display font-medium text-lg md:text-xl text-zinc-500 max-w-sm tracking-tight text-right shrink-0">
                    {proj.tagline}
                  </p>
                </div>

                {/* Massive Image Showcase Area */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="relative aspect-video w-full rounded-2xl md:rounded-3xl overflow-hidden bg-zinc-50 border border-zinc-200/60 shadow-lg group select-none"
                >
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-101"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle clean detail tags at the corners */}
                  <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4 z-10">
                    <div className="flex flex-wrap gap-2">
                      {proj.techStack.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="bg-white/85 backdrop-blur-md text-[9px] font-mono tracking-wider text-black px-3.5 py-1.5 rounded-full border border-white/40 shadow-xs uppercase font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="bg-black text-white text-[9px] font-mono uppercase tracking-widest px-4 py-1.5 rounded-full font-bold shadow-md">
                      {proj.timeline}
                    </span>
                  </div>
                </motion.div>

                {/* Core concise product description */}
                <div className="max-w-2xl text-left pl-1">
                  <p className="font-sans text-xs md:text-sm text-zinc-500 leading-relaxed md:leading-loose">
                    {proj.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
