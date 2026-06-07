import { motion } from "motion/react";

export default function Timeline() {
  const steps = [
    {
      year: "2021",
      title: "Started building products.",
      desc: "Contracting systems and custom administrative panels for local businesses."
    },
    {
      year: "2023",
      title: "Founded TechOn Software.",
      desc: "Establishing custom mobile architectures and logistics pipelines."
    },
    {
      year: "2024",
      title: "Graduated Computer Engineering.",
      desc: "Acquired deep honors fundamentals in signal networks and electronics."
    },
    {
      year: "Today",
      title: "Building software that matters.",
      desc: "Delivering zero-compromise solutions globally with secure microservices."
    }
  ];

  return (
    <section id="experience" className="bg-white py-36 relative overflow-hidden border-t border-zinc-100">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        {/* Header indicator */}
        <div className="mb-24 text-left">
          <span className="font-mono text-[9px] tracking-[0.25em] text-zinc-400 uppercase block mb-3">
            CHAPTER IV / THE CHRONOLOGY
          </span>
          <h2 className="font-display font-black text-3xl md:text-5xl tracking-tight text-black uppercase">
            Trajectory
          </h2>
          <div className="h-px w-16 bg-black mt-6" />
        </div>

        {/* Minimal Timeline Row Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pt-1">
          {steps.map((step, idx) => (
            <motion.div
              key={step.year}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
              className="group text-left border-l border-zinc-100 pl-6 space-y-4 hover:border-black transition-colors duration-500"
            >
              {/* Year Headings */}
              <div className="font-display font-black text-4xl sm:text-5xl tracking-tighter text-black">
                {step.year}
              </div>

              {/* Minimal text */}
              <div className="space-y-2">
                <h4 className="font-display font-bold text-xs md:text-sm text-black uppercase tracking-wide tracking-tight">
                  {step.title}
                </h4>
                <p className="font-sans text-[11px] md:text-xs text-zinc-500 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
