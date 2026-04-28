"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo, GITHUB_USERNAME } from "@/lib/data";
import { Mail, MapPin, Github, Linkedin, Phone, ArrowUpRight } from "lucide-react";

const items = [
  { icon: Mail, label: "Email", value: "prudhvichundru01@gmail.com", href: `mailto:${personalInfo.email}`, color: "text-indigo-400" },
  { icon: Phone, label: "Phone", value: "(806) 559-6739", href: "tel:+18065596739", color: "text-cyan-400" },
  { icon: MapPin, label: "Location", value: "Dallas, TX", href: null, color: "text-violet-400" },
  { icon: Github, label: "GitHub", value: `github.com/${GITHUB_USERNAME}`, href: personalInfo.github, color: "text-slate-300" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/prudhvichundru", href: personalInfo.linkedin, color: "text-blue-400" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="relative z-10 py-24 px-6">
      <div className="max-w-3xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <p className="font-mono text-secondary text-xs uppercase tracking-[0.25em] mb-3">Let&apos;s Connect</p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-slate-400 max-w-md mx-auto">
            Open to new opportunities, collaborations, and conversations about AI and ML systems.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-3 mb-10">
          {items.map(({ icon: Icon, label, value, href, color }, i) => {
            const inner = (
              <div className="flex items-center gap-4 px-5 py-4">
                <Icon size={18} className={`${color} flex-shrink-0`} />
                <div className="min-w-0">
                  <p className="text-slate-600 text-xs font-mono uppercase tracking-wider">{label}</p>
                  <p className="text-slate-200 text-sm mt-0.5 truncate">{value}</p>
                </div>
                {href && <ArrowUpRight size={14} className="text-slate-700 group-hover:text-slate-400 transition-colors ml-auto flex-shrink-0" />}
              </div>
            );

            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                {href ? (
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="glass block hover:-translate-y-0.5 transition-transform duration-200 group">
                    {inner}
                  </a>
                ) : (
                  <div className="glass">{inner}</div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="text-center"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-semibold rounded-xl hover:from-indigo-500 hover:to-cyan-500 transition-all duration-300 shadow-lg shadow-indigo-900/40 hover:-translate-y-0.5 hover:shadow-indigo-700/30 text-base"
          >
            <Mail size={18} /> Send Me a Message
          </a>
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.65 }}
          className="text-center mt-16 pt-8 border-t border-white/5"
        >
          <p className="text-slate-700 text-xs font-mono">
            Designed & built by <span className="text-slate-500">Prudhvi S Chundru</span>
          </p>
        </motion.footer>
      </div>
    </section>
  );
}
