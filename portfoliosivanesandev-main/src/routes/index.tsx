import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { ClientOnly } from "@/components/ClientOnly";
import { HeroScene } from "@/components/three/HeroScene";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "M. Sivanesan | Architecting AI & Full Stack Solutions" },
      { name: "description", content: "Python Full Stack & AI Developer. AWS Certified. Building intelligent multi-agent systems and cloud-native experiences." },
      { property: "og:title", content: "M. Sivanesan | Architecting AI & Full Stack Solutions" },
      { property: "og:description", content: "Python Full Stack & AI Developer. AWS Certified. Building intelligent systems." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden">
      <div className="absolute inset-0">
        <ClientOnly>
          <HeroScene />
        </ClientOnly>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-20 md:py-32 text-center pointer-events-none">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.3em] text-[var(--neon-cyan)]"
        >
          Python · Full Stack · AI · AWS
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 text-4xl md:text-7xl font-bold leading-[1.05]"
        >
          M. Sivanesan
          <span className="block mt-3 text-2xl md:text-4xl text-gradient-neon">
            Architecting AI &amp; Full Stack Solutions
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 mx-auto max-w-2xl text-base md:text-lg text-muted-foreground"
        >
          Results-driven developer crafting multi-agent AI systems, Django backends, and cloud-native
          apps on AWS. SIH 2024 Top 25.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 pointer-events-auto"
        >
          <Button asChild size="lg" className="bg-[var(--neon-cyan)] text-background hover:bg-[var(--neon-cyan)]/90 neon-glow-cyan">
            <Link to="/projects">View Projects <ArrowRight className="ml-1" /></Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-[var(--neon-magenta)] text-[var(--neon-magenta)] hover:bg-[var(--neon-magenta)]/10">
            <a href="https://github.com/Sivanesan-m" target="_blank" rel="noopener noreferrer">
              <Download className="mr-1" /> Resume
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
