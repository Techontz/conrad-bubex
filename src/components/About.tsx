import { motion } from "motion/react";

export default function About() {
  const portraitUrl = "/images/conrad.png";

  const coreStack = [
    "Flutter",
    "Laravel",
    "Angular",
    "Next.js",
    "React",
    "Node.js",
    "TypeScript",
    "Firebase",
    "PostgreSQL",
    "MySQL",
    "Docker",
    "REST APIs",
    "Cloud Systems",
    "Mobile Apps",
    "Enterprise Platforms",
    "AI Integration",
  ];

  return (
    <section id="about" className="py-36 bg-white relative overflow-hidden border-t border-zinc-100">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Portrait */}
          <div className="lg:col-span-5 order-1 lg:order-1 flex justify-center mb-8 lg:mb-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[320px] aspect-[4/5] rounded-3xl overflow-hidden border border-zinc-200/60 bg-zinc-50 shadow-sm group"
            >
              <img
                src="/images/conrad.png"
                alt="Conrad Victor Buberwa"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                draggable={false}
              />
            </motion.div>
          </div>

          {/* Right Column: Narrative Copy */}
          <div className="lg:col-span-7 order-2 lg:order-2 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-105px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-mono text-[9px] tracking-[0.25em] text-zinc-400 uppercase"
            >
              FOUNDER / TECHON SOFTWARE
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-105px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-black leading-tight"
            >
              Founder of TechOn Software.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-105px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="max-w-xl"
            >
              <p className="text-lg md:text-xl text-zinc-600 leading-relaxed">
                I founded <span className="text-black font-semibold">TechOn Software</span>
                , where I design and build mobile apps, web platforms, and digital
                products used by businesses across finance, logistics, transportation,
                media, and commerce.
              </p>
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              onClick={() =>
                document
                  .getElementById("experience")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-8 text-[11px] uppercase tracking-[0.25em] border-b border-black pb-1 text-black hover:opacity-60 transition cursor-pointer"
            >
              Behind The Build →
            </motion.button>

            {/* Core Stack Centered Row Display */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="pt-8 border-t border-zinc-100 flex flex-col gap-3"
            >
              <span className="font-mono text-[8px] tracking-[0.2em] text-zinc-400 uppercase font-semibold">
                TECHNOLOGIES & EXPERTISE
              </span>
              <p className="text-sm text-zinc-500 mb-3">
              Building mobile applications, enterprise platforms,
              banking solutions, logistics systems, AI-powered tools,
              and scalable cloud infrastructure.
              </p>
              <div className="flex flex-wrap gap-2">
                {coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] tracking-wider text-black bg-zinc-50 border border-zinc-200/50 px-3.5 py-1.5 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
