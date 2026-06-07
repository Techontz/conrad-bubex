import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formState.name || !formState.email || !formState.message) {
      alert("Please enter Name, Email, and Message detail.");
      return;
    }

    setStatus("submitting");

    // Simulate premium submission sequence
    setTimeout(() => {
      setStatus("success");
      setFormState({
        name: "",
        email: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-36 bg-white relative overflow-hidden border-t border-zinc-100">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Huge Launch Statement */}
          <div className="lg:col-span-5 text-left space-y-6">
            <span className="font-mono text-[9px] tracking-[0.25em] text-zinc-400 uppercase block mb-3">
              CHAPTER V / THE INQUIRY
            </span>
            <h2 className="font-display font-black text-5xl sm:text-6xl md:text-7xl tracking-tighter text-black leading-tight">
              HAVE AN <br />
              IDEA? <br />
              <span className="text-zinc-300">LET'S BUILD IT.</span>
            </h2>
            <p className="font-sans text-xs md:text-sm text-zinc-500 max-w-xs leading-relaxed">
              We create custom elite products tailored strictly for operation excellence. Send your concept specs directly to Conrad.
            </p>
          </div>

          {/* Right Column: Elegant Minimal Form */}
          <div className="lg:col-span-7 w-full relative">
            <AnimatePresence mode="wait">
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-white rounded-2xl flex flex-col items-center justify-center text-center z-10 p-8 border border-zinc-150 shadow-sm"
                >
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <CheckCircle2 className="w-12 h-12 text-black mb-4" />
                  </motion.div>
                  <h3 className="font-display font-bold text-lg text-black mb-1">
                    Receipt Acknowledged
                  </h3>
                  <p className="font-sans text-xs text-zinc-500 max-w-xs mb-8">
                    Conrad has been paged with your specs. Expect a technical brief in under 12 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-[10px] font-mono tracking-widest uppercase border border-neutral-300 hover:border-black px-6 py-2.5 rounded-full text-black font-semibold transition-colors"
                  >
                    Transmit Another Spec
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-10 text-left">
              
              {/* Field: Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="font-mono text-[8px] tracking-widest text-zinc-400 uppercase">
                  NAME / CORPORATE ID
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Victor Buberwa"
                  value={formState.name}
                  onChange={handleInputChange}
                  className="w-full bg-transparent text-black text-xs md:text-sm py-4 border-b border-zinc-200 focus:border-black outline-hidden transition-colors rounded-none placeholder:text-zinc-300"
                />
              </div>

              {/* Field: Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-mono text-[8px] tracking-widest text-zinc-400 uppercase">
                  EMAIL ADDRESS
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  placeholder="e.g. victor@enterprise.com"
                  value={formState.email}
                  onChange={handleInputChange}
                  className="w-full bg-transparent text-black text-xs md:text-sm py-4 border-b border-zinc-200 focus:border-black outline-hidden transition-colors rounded-none placeholder:text-zinc-300"
                />
              </div>

              {/* Field: Objective */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-mono text-[8px] tracking-widest text-zinc-400 uppercase">
                  PROJECT SPECIFICATIONS
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={3}
                  placeholder="e.g. High-throughput fleet dispatch logistics, integrated with GPS route Optimization."
                  value={formState.message}
                  onChange={handleInputChange}
                  className="w-full bg-transparent text-black text-xs md:text-sm py-4 border-b border-zinc-200 focus:border-black outline-hidden transition-colors resize-none rounded-none placeholder:text-zinc-300"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 group text-[11px] font-mono uppercase tracking-widest font-bold text-black border-b-2 border-black pb-2 hover:opacity-60 transition-opacity cursor-pointer mt-4"
              >
                <span>{status === "submitting" ? "Transmitting..." : "Send Message"}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
