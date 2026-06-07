import { motion } from "motion/react";

const metrics = [
  {
    value: "50+",
    label: "Projects Delivered",
  },
  {
    value: "15+",
    label: "Products Built",
  },
  {
    value: "6+",
    label: "Industries Served",
  },
  {
    value: "∞",
    label: "Ideas Still Building",
  },
];

export default function ImpactMetrics() {
  return (
    <section className="py-32 border-y border-zinc-100 bg-white">
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {metrics.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: index * 0.1,
            }}
            className="h-[260px] flex flex-col justify-center items-center border-r border-zinc-100 last:border-r-0"
          >
            <h3 className="text-6xl md:text-8xl font-black tracking-tight text-black">
              {item.value}
            </h3>

            <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-zinc-400">
              {item.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}