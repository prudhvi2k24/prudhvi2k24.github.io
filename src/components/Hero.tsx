"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { personalInfo, GITHUB_USERNAME } from "@/lib/data";
import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";

const roles = [
  "Generative AI Engineer",
  "LLM Systems Architect",
  "RAG Specialist",
  "Multi-Agent AI Builder",
  "ML Platform Engineer",
];

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[idx];
    let t: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      t = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIdx((i) => (i + 1) % roles.length);
    } else {
      t = setTimeout(
        () => setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)),
        deleting ? 45 : 75
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, idx]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Ambient glow orbs */}
      <div className="absolute top-1/3 left-1/4 w-[32rem] h-[32rem] bg-indigo-600/8 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-[28rem] h-[28rem] bg-cyan-600/8 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1.5s" }} />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.05, duration: 0.5, ease: "easeOut" }}
          className="flex justify-center mb-6"
        >
          <div className="relative w-24 h-24 sm:w-28 sm:h-28">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 via-cyan-400 to-violet-500 p-[2.5px] animate-spin-slow">
              <div className="w-full h-full rounded-full bg-[#050b18]" />
            </div>
            <div className="absolute inset-[3px] rounded-full overflow-hidden">
              <Image
                src={`https://avatars.githubusercontent.com/${GITHUB_USERNAME}`}
                alt="Prudhvi S Chundru"
                fill
                className="object-cover rounded-full"
                priority
              />
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="font-mono text-secondary text-xs uppercase tracking-[0.3em] mb-5"
        >
          Hello, I&apos;m
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="text-5xl sm:text-6xl md:text-8xl font-bold mb-5 leading-tight"
        >
          <span className="gradient-text">Prudhvi S Chundru</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="h-10 flex items-center justify-center mb-7"
        >
          <span className="font-mono text-lg sm:text-xl md:text-2xl text-slate-300">
            <span className="text-secondary opacity-60">[ </span>
            <span>{text}</span>
            <span className="animate-pulse text-primary ml-0.5">|</span>
            <span className="text-secondary opacity-60"> ]</span>
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          6+ years building production-grade LLM systems, RAG pipelines, and multi-agent AI
          platforms across regulated enterprise environments — AWS · Azure · GCP.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            className="px-7 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-semibold rounded-xl hover:from-indigo-500 hover:to-cyan-500 transition-all duration-300 shadow-lg shadow-indigo-900/40 hover:-translate-y-0.5 hover:shadow-indigo-700/40"
          >
            Explore My Work
          </a>
          <a
            href="#contact"
            className="px-7 py-3 border border-white/15 text-slate-300 font-semibold rounded-xl hover:border-primary/60 hover:text-primary transition-all duration-300 hover:-translate-y-0.5"
          >
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="flex items-center justify-center gap-7"
        >
          {[
            { href: personalInfo.github, icon: <Github size={20} />, color: "hover:text-primary" },
            { href: personalInfo.linkedin, icon: <Linkedin size={20} />, color: "hover:text-secondary" },
            { href: `mailto:${personalInfo.email}`, icon: <Mail size={20} />, color: "hover:text-accent" },
          ].map(({ href, icon, color }, i) => (
            <a key={i} href={href} target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={`text-slate-500 ${color} transition-all duration-200 hover:scale-110`}>
              {icon}
            </a>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.1, y: { repeat: Infinity, duration: 2.2, ease: "easeInOut" } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-600 hover:text-primary transition-colors"
      >
        <ChevronDown size={26} />
      </motion.a>
    </section>
  );
}
