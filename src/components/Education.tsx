"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { education, certifications } from "@/lib/data";
import { GraduationCap, Award, Calendar, MapPin } from "lucide-react";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-secondary text-xs uppercase tracking-[0.25em] mb-3">Background</p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="flex items-center gap-2 text-slate-300 font-bold mb-6">
              <GraduationCap size={18} className="text-primary" /> Education
            </h3>
            <div className="space-y-4">
              {education.map((e, i) => (
                <motion.div
                  key={e.school}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.12, duration: 0.5 }}
                  className="glass p-6"
                >
                  <h4 className="text-white font-bold leading-snug">{e.degree}</h4>
                  <p className="text-primary text-sm font-mono mt-1.5">{e.school}</p>
                  <div className="flex items-center justify-between mt-3 text-slate-500 text-xs">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={11} />{e.period}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={11} />{e.location}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-slate-300 font-bold mb-6">
              <Award size={18} className="text-secondary" /> Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((c, i) => (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.12, duration: 0.5 }}
                  className="glass p-6 flex items-center gap-5"
                >
                  <span className="text-4xl leading-none">{c.icon}</span>
                  <div>
                    <h4 className="text-white font-bold">{c.name}</h4>
                    <p className="text-slate-500 text-sm mt-0.5">{c.issuer}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
