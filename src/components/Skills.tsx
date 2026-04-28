"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/lib/data";

const CAT_COLORS: Record<string, { tag: string }> = {
  "Generative AI & LLM":    { tag: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300 hover:border-indigo-400/60 hover:bg-indigo-500/20" },
  "Programming":             { tag: "border-violet-500/30 bg-violet-500/10 text-violet-300 hover:border-violet-400/60 hover:bg-violet-500/20" },
  "Data Engineering":        { tag: "border-blue-500/30 bg-blue-500/10 text-blue-300 hover:border-blue-400/60 hover:bg-blue-500/20" },
  "Databases & Warehousing": { tag: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300 hover:border-cyan-400/60 hover:bg-cyan-500/20" },
  "Vector & Graph DBs":      { tag: "border-teal-500/30 bg-teal-500/10 text-teal-300 hover:border-teal-400/60 hover:bg-teal-500/20" },
  "Cloud Platforms":         { tag: "border-sky-500/30 bg-sky-500/10 text-sky-300 hover:border-sky-400/60 hover:bg-sky-500/20" },
  "Backend & APIs":          { tag: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:border-emerald-400/60 hover:bg-emerald-500/20" },
  "MLOps & DevOps":          { tag: "border-orange-500/30 bg-orange-500/10 text-orange-300 hover:border-orange-400/60 hover:bg-orange-500/20" },
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-secondary text-xs uppercase tracking-[0.25em] mb-3">Technical Stack</p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {Object.entries(skills).map(([cat, items], ci) => {
            const colors = CAT_COLORS[cat] ?? CAT_COLORS["Generative AI & LLM"];
            return (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: ci * 0.07, duration: 0.5 }}
                className="glass p-6"
              >
                <h3 className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-4 pb-3 border-b border-white/5">
                  {cat}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, si) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : {}}
                      transition={{ delay: ci * 0.07 + si * 0.025, duration: 0.3 }}
                      className={`px-2.5 py-1 rounded-full text-xs border cursor-default transition-all duration-200 ${colors.tag}`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
