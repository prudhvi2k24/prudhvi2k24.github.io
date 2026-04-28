"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { personalInfo, stats, GITHUB_USERNAME } from "@/lib/data";
import { MapPin, Mail, Phone } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-secondary text-xs uppercase tracking-[0.25em] mb-3">About Me</p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            Building the <span className="gradient-text">AI Future</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-12 items-start">
          {/* Left: photo + contact */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.12, duration: 0.6 }}
            className="flex flex-col items-center lg:items-start"
          >
            {/* Profile photo */}
            <div className="relative mb-6">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-indigo-500 via-cyan-400 to-violet-500 p-[3px]">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#050b18]">
                  <Image
                    src={`https://avatars.githubusercontent.com/${GITHUB_USERNAME}`}
                    alt="Prudhvi S Chundru"
                    width={224}
                    height={224}
                    className="object-cover rounded-full"
                    priority
                  />
                </div>
              </div>
              {/* Status dot */}
              <div className="absolute bottom-3 right-3 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#050b18] shadow-lg shadow-emerald-500/50" title="Open to work" />
            </div>

            <h3 className="text-white font-bold text-lg mb-0.5 text-center lg:text-left">{personalInfo.name}</h3>
            <p className="font-mono text-primary text-xs mb-5 text-center lg:text-left">{personalInfo.title}</p>

            <div className="space-y-3 w-full">
              {[
                { icon: <MapPin size={14} className="text-primary flex-shrink-0" />, text: personalInfo.location },
                { icon: <Mail size={14} className="text-secondary flex-shrink-0" />, text: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: <Phone size={14} className="text-accent flex-shrink-0" />, text: personalInfo.phone },
              ].map(({ icon, text, href }, i) => (
                <div key={i} className="flex items-center gap-2.5 text-slate-400 text-sm">
                  {icon}
                  {href ? (
                    <a href={href} className="hover:text-secondary transition-colors truncate">{text}</a>
                  ) : (
                    <span>{text}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: summary + stats */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-slate-300 text-lg leading-relaxed mb-8"
            >
              {personalInfo.summary}
            </motion.p>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.28 + i * 0.09, duration: 0.45 }}
                  className="glass p-5 text-center"
                >
                  <div className="text-2xl font-bold font-mono gradient-text">
                    {s.value}{s.suffix}
                  </div>
                  <div className="text-slate-500 text-xs mt-1.5 leading-snug">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
