import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { TiltCard } from "@/components/TiltCard";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — M. Sivanesan" },
      { name: "description", content: "Featured projects: Pocket Paw multi-agent AI, 3D Movie Booking, Hospital Management (Django), IoT Disaster System (SIH 2024)." },
      { property: "og:title", content: "Projects — M. Sivanesan" },
      { property: "og:description", content: "Multi-agent AI, Django apps, IoT — selected work by M. Sivanesan." },
    ],
  }),
  component: ProjectsPage,
});

const projects = [
  {
    title: "Pocket Paw",
    tagline: "Self-hosted Multi-Agent AI",
    description: "A 7-layer agentic architecture orchestrating specialized AI agents for autonomous task execution.",
    tags: ["Python", "Multi-Agent", "LLM", "Architecture"],
    accent: "var(--neon-cyan)",
  },
  {
    title: "3D Movie Booking",
    tagline: "AI-enhanced streaming app",
    description: "Immersive booking flow with animated UIs, smart recommendations, and frictionless checkout.",
    tags: ["React", "Three.js", "AI", "UX"],
    accent: "var(--neon-magenta)",
  },
  {
    title: "Hospital Management",
    tagline: "Django MVC + RBAC",
    description: "Enterprise-grade system with role-based access, scheduling, and audit trails for clinics.",
    tags: ["Django", "MySQL", "RBAC", "REST"],
    accent: "var(--neon-violet)",
  },
  {
    title: "IoT Disaster System",
    tagline: "SIH 2024 — Top 25",
    description: "Real-time sensor monitoring & alerting platform recognized at Smart India Hackathon 2024.",
    tags: ["IoT", "Real-time", "Python", "Cloud"],
    accent: "var(--neon-cyan)",
  },
];

function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-bold"
      >
        Featured <span className="text-gradient-neon">Projects</span>
      </motion.h1>
      <p className="mt-4 text-muted-foreground max-w-2xl">
        A selection of work spanning AI agents, cloud platforms, and full-stack systems.
      </p>

      <div className="mt-12 grid md:grid-cols-2 gap-8" style={{ perspective: "1200px" }}>
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <TiltCard className="glass rounded-2xl p-7 h-full relative overflow-hidden group">
              <div
                className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{ background: `linear-gradient(135deg, ${p.accent}30, transparent 60%)` }}
              />
              <div className="relative" style={{ transform: "translateZ(40px)" }}>
                <p className="text-xs uppercase tracking-widest" style={{ color: p.accent }}>
                  {p.tagline}
                </p>
                <h3 className="mt-2 text-2xl font-display font-bold">{p.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-secondary/60 border border-border">
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href="https://github.com/Sivanesan-m"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium hover:text-[var(--neon-cyan)] transition-colors"
                >
                  <Github size={16} /> View Project <ExternalLink size={14} />
                </a>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
