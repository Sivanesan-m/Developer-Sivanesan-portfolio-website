import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ClientOnly } from "@/components/ClientOnly";
import { SkillSphere } from "@/components/three/SkillSphere";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills — M. Sivanesan" },
      { name: "description", content: "Interactive 3D visualization of technical skills: Python, Django, React, AWS (EC2/S3/Lambda/IAM), MySQL, AI/ML." },
      { property: "og:title", content: "Skills — M. Sivanesan" },
      { property: "og:description", content: "3D rotating skill sphere — full stack, AI, and AWS cloud expertise." },
    ],
  }),
  component: SkillsPage,
});

const groups = [
  {
    title: "Frontend",
    color: "var(--neon-cyan)",
    items: ["React.js", "JavaScript ES6+", "TypeScript", "HTML5", "CSS3", "Tailwind","Bootstrap"],
  },
  {
    title: "Backend / AI",
    color: "var(--neon-magenta)",
    items: ["Python", "Django", "REST APIs", "MySQL", "Multi-Agent AI", "LLM Integration"],
  },
  {
    title: "Cloud / Tools",
    color: "var(--neon-violet)",
    items: ["AWS EC2", "AWS S3", "AWS Lambda", "AWS IAM", "Git", "GitHub"],
  },
];

function SkillsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-bold"
      >
        Technical <span className="text-gradient-neon">Toolkit</span>
      </motion.h1>
      <p className="mt-4 text-muted-foreground max-w-2xl">
        Drag the sphere to explore. The stack I use to ship intelligent, scalable products.
      </p>

      <div className="mt-12 grid lg:grid-cols-5 gap-10 items-center">
        <div className="lg:col-span-2 h-[400px] md:h-[500px] glass rounded-2xl overflow-hidden">
          <ClientOnly fallback={<div className="h-full flex items-center justify-center text-muted-foreground">Loading 3D…</div>}>
            <SkillSphere />
          </ClientOnly>
        </div>

        <div className="lg:col-span-3 grid gap-6">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="glass rounded-xl p-6"
            >
              <h3 className="font-display font-semibold text-lg" style={{ color: g.color }}>
                {g.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 text-xs rounded-full border border-border bg-secondary/40 hover:border-[var(--neon-cyan)]/50 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
