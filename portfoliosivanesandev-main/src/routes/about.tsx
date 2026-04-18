import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { GraduationCap, Cloud, FileText, Trophy } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — M. Sivanesan" },
      { name: "description", content: "B.Tech IT graduate, AWS Cloud Practitioner, published IoT researcher, and SIH 2024 finalist." },
      { property: "og:title", content: "About — M. Sivanesan" },
      { property: "og:description", content: "B.Tech IT graduate, AWS Cloud Practitioner, published IoT researcher." },
    ],
  }),
  component: AboutPage,
});

const highlights = [
  { icon: GraduationCap, label: "B.Tech in IT", value: "7.5 CGPA" },
  { icon: Cloud, label: "AWS Cloud", value: "Practitioner" },
  { icon: FileText, label: "Published", value: "IoT Research" },
  { icon: Trophy, label: "SIH 2024", value: "Top 25 Finalist" },
];

function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-bold"
      >
        About <span className="text-gradient-neon">Me</span>
      </motion.h1>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-10 grid md:grid-cols-2 gap-10"
      >
        <div className="space-y-5 text-muted-foreground leading-relaxed">
          <p>
            I'm a results-driven <span className="text-foreground font-medium">Python Full Stack & AI Developer</span>{" "}
            with hands-on experience designing multi-agent AI systems, Django REST backends, and cloud-native
            applications on AWS.
          </p>
          <p>
            My journey blends <span className="text-foreground font-medium">academic rigor</span> — a B.Tech in
            Information Technology with 7.5 CGPA and published research in IoT — with{" "}
            <span className="text-foreground font-medium">real-world execution</span> at national hackathons like
            Smart India Hackathon 2024, where my team reached the Top 25.
          </p>
          <p>
            I care about building systems that are intelligent by default, observable in production, and a delight
            to use. From 7-layer agentic architectures to role-based hospital management platforms, I ship.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
              className="glass rounded-xl p-5 hover:border-[var(--neon-cyan)]/40 transition-colors"
            >
              <h.icon className="text-[var(--neon-cyan)] mb-3" size={24} />
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{h.label}</p>
              <p className="mt-1 font-display font-semibold text-lg">{h.value}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
