import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Award, BookOpen, Briefcase } from "lucide-react";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience & Certifications — M. Sivanesan" },
      { name: "description", content: "Training at Login 360 (AI Python Full Stack) and TN-Skills. Certified in AWS Re/Start and Microsoft Python." },
      { property: "og:title", content: "Experience & Certifications — M. Sivanesan" },
      { property: "og:description", content: "Training, certifications, and published research." },
    ],
  }),
  component: ExperiencePage,
});

const timeline = [
  {
    icon: Briefcase,
    title: "AI-Implemented Python Full Stack Program",
    org: "Login 360",
    period: "Specialized Training",
    desc: "Intensive program covering Python, Django, REST APIs, React, and applied AI integration.",
  },
  {
    icon: Briefcase,
    title: "Full Stack Development",
    org: "TN-Skills",
    period: "Government Certified",
    desc: "Government of Tamil Nadu skills program — end-to-end web application development.",
  },
  {
    icon: Award,
    title: "AWS Re/Start Graduate",
    org: "Amazon Web Services",
    period: "Cloud Practitioner",
    desc: "Cloud foundations on EC2, S3, Lambda, IAM, and core AWS architectural patterns.",
  },
  {
    icon: Award,
    title: "Microsoft Python Specialist",
    org: "Microsoft",
    period: "Certification",
    desc: "Python language proficiency and applied software engineering practices.",
  },
];

const research = [
  {
    title: "Wireless Data Encryption",
    venue: "Conference Paper",
    desc: "Published research on encryption methodologies for wireless data transmission.",
  },
  {
    title: "Metaverse: Frontiers & Applications",
    venue: "Technical Presentation",
    desc: "Presentation exploring the architecture and societal implications of the metaverse.",
  },
];

function ExperiencePage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-bold"
      >
        Experience &amp; <span className="text-gradient-neon">Credentials</span>
      </motion.h1>

      <div className="mt-14 relative">
        <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--neon-cyan)] via-[var(--neon-magenta)] to-transparent" />
        <ul className="space-y-8">
          {timeline.map((t, i) => (
            <motion.li
              key={t.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative pl-14 md:pl-20"
            >
              <div
                className="absolute left-0 md:left-2 top-1 w-9 h-9 rounded-full glass flex items-center justify-center neon-glow-cyan"
                style={{ transform: "translateZ(20px)" }}
              >
                <t.icon size={16} className="text-[var(--neon-cyan)]" />
              </div>
              <div className="glass rounded-xl p-5 hover:border-[var(--neon-cyan)]/40 transition-colors">
                <p className="text-xs uppercase tracking-widest text-[var(--neon-magenta)]">{t.period}</p>
                <h3 className="mt-1 font-display text-lg font-semibold">{t.title}</h3>
                <p className="text-sm text-muted-foreground">{t.org}</p>
                <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-20"
      >
        <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
          <BookOpen className="text-[var(--neon-cyan)]" /> Research &amp; Achievements
        </h2>
        <div className="mt-6 grid md:grid-cols-2 gap-5">
          {research.map((r) => (
            <div key={r.title} className="glass rounded-xl p-5">
              <p className="text-xs uppercase tracking-widest text-[var(--neon-cyan)]">{r.venue}</p>
              <h3 className="mt-1 font-display font-semibold">{r.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{r.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
