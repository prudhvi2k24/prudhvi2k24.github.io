"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { featuredProjects, GITHUB_USERNAME } from "@/lib/data";
import { fetchGitHubRepos, LANGUAGE_COLORS, type GitHubRepo } from "@/lib/github";
import { Github, Star, GitFork, ExternalLink, Loader2 } from "lucide-react";

function FeaturedCard({ p, i }: { p: (typeof featuredProjects)[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.12, duration: 0.55 }}
      className="glass p-7 flex flex-col hover:-translate-y-2 transition-transform duration-300 hover:shadow-lg hover:shadow-indigo-900/20"
    >
      <p className="font-mono text-secondary text-xs uppercase tracking-widest mb-1">{p.subtitle}</p>
      <h3 className="text-white font-bold text-xl mb-3">{p.name}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-4">{p.description}</p>
      <ul className="space-y-2 mb-5 flex-1">
        {p.highlights.map((h, j) => (
          <li key={j} className="text-slate-400 text-sm flex gap-2 leading-snug">
            <span className="text-indigo-400 flex-shrink-0 mt-0.5">▸</span>
            {h}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-1.5 mb-5">
        {p.tech.map((t) => (
          <span key={t} className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs rounded font-mono">{t}</span>
        ))}
      </div>
      <a href={p.github} target="_blank" rel="noopener noreferrer"
        className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors text-sm">
        <Github size={15} /> View on GitHub
      </a>
    </motion.div>
  );
}

function RepoCard({ repo, i }: { repo: GitHubRepo; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const langColor = repo.language ? (LANGUAGE_COLORS[repo.language] ?? "#8b949e") : "#8b949e";

  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: (i % 6) * 0.07, duration: 0.4 }}
      className="glass p-5 flex flex-col hover:-translate-y-1 transition-all duration-200 group"
    >
      <div className="flex items-start justify-between mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <Github size={15} className="text-slate-500 group-hover:text-primary transition-colors flex-shrink-0" />
          <span className="text-white text-sm font-medium group-hover:text-primary transition-colors truncate">{repo.name}</span>
        </div>
        <ExternalLink size={13} className="text-slate-700 group-hover:text-slate-400 transition-colors flex-shrink-0 ml-2" />
      </div>

      {repo.description && (
        <p className="text-slate-500 text-xs leading-relaxed mb-4 flex-1 line-clamp-3">{repo.description}</p>
      )}

      <div className="flex items-center gap-4 text-xs text-slate-600 mt-auto">
        {repo.language && (
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: langColor }} />
            <span>{repo.language}</span>
          </div>
        )}
        {repo.stargazers_count > 0 && (
          <div className="flex items-center gap-1"><Star size={11} />{repo.stargazers_count}</div>
        )}
        {repo.forks_count > 0 && (
          <div className="flex items-center gap-1"><GitFork size={11} />{repo.forks_count}</div>
        )}
      </div>
    </motion.a>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchGitHubRepos(GITHUB_USERNAME)
      .then(setRepos)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="projects" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-secondary text-xs uppercase tracking-[0.25em] mb-3">Portfolio</p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {featuredProjects.map((p, i) => <FeaturedCard key={p.name} p={p} i={i} />)}
        </div>

        {/* Dynamic GitHub repos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.55 }}
        >
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div>
              <h3 className="text-2xl font-bold text-white">
                GitHub <span className="gradient-text">Repositories</span>
              </h3>
              <p className="text-slate-600 text-xs font-mono mt-1">
                Live from GitHub API · Auto-updates when you push new repos
              </p>
            </div>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border border-white/10 text-slate-400 hover:text-primary hover:border-primary/40 rounded-lg text-sm transition-all"
            >
              <Github size={15} /> View All
            </a>
          </div>

          {loading && (
            <div className="flex items-center justify-center py-20">
              <Loader2 size={30} className="text-primary animate-spin" />
            </div>
          )}

          {error && (
            <div className="text-center py-20">
              <Github size={44} className="mx-auto mb-4 text-slate-700" />
              <p className="text-slate-500 mb-3">Could not load repositories.</p>
              <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer"
                className="text-primary text-sm hover:underline">
                Browse GitHub profile →
              </a>
            </div>
          )}

          {!loading && !error && repos.length === 0 && (
            <p className="text-slate-600 text-center py-16">No public repositories found.</p>
          )}

          {!loading && !error && repos.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {repos.map((r, i) => <RepoCard key={r.id} repo={r} i={i} />)}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
