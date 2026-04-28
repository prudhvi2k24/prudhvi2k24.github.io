"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience } from "@/lib/data";
import { Calendar } from "lucide-react";

function Card({ exp, index }: { exp: (typeof experience)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -35 : 35 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative"
    >
      {/* Dot */}
      <div className="absolute left-4 md:left-1/2 top-7 w-3.5 h-3.5 -translate-x-1/2 z-10 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 shadow-md shadow-indigo-500/50" />

      <div
        className={`pl-10 md:pl-0 md:w-[46%] ${
          index % 2 === 0 ? "md:pr-10 md:mr-auto" : "md:pl-10 md:ml-auto"
        }`}
      >
        <div className="glass p-6 hover:-translate-y-1 transition-transform duration-300">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
            <div>
              <h3 className="text-white font-bold text-lg">{exp.company}</h3>
              <p className="text-primary text-sm font-mono mt-0.5">{exp.role}</p>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 text-xs font-mono whitespace-nowrap">
              <Calendar size={12} />
              <span>{exp.period}</span>
            </div>
          </div>

          <ul className="space-y-2 mb-4">
            {exp.bullets.map((b, i) => (
              <li key={i} className="text-slate-400 text-sm flex gap-2 leading-snug">
                <span className="text-cyan-500 flex-shrink-0 mt-0.5">▸</span>
                {b}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
            {exp.tech.map((t) => (
              <span key={t} className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs rounded font-mono">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-secondary text-xs uppercase tracking-[0.25em] mb-3">Work History</p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            Professional <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="relative space-y-10">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-indigo-500/50 via-cyan-500/20 to-transparent" />

          {experience.map((exp, i) => (
            <Card key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
