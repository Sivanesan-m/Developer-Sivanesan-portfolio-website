import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { Linkedin, Github, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — M. Sivanesan" },
      { name: "description", content: "Get in touch with M. Sivanesan — open to roles in Python Full Stack and AI development." },
      { property: "og:title", content: "Contact — M. Sivanesan" },
      { property: "og:description", content: "Reach out for collaborations, roles, or AI projects." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Message sent!", { description: "I'll get back to you shortly." });
      (e.target as HTMLFormElement).reset();
      setSubmitting(false);
    }, 800);
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-bold"
      >
        Let's <span className="text-gradient-neon">Connect</span>
      </motion.h1>
      <p className="mt-4 text-muted-foreground max-w-xl">
        Have a project, role, or idea in mind? Drop a message — I read every one.
      </p>

      <div className="mt-12 grid md:grid-cols-5 gap-8">
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-3 glass rounded-2xl p-7 space-y-5"
        >
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" required placeholder="Your name" className="bg-background/40" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required placeholder="you@example.com" className="bg-background/40" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" required rows={5} placeholder="Tell me a bit about it…" className="bg-background/40" />
          </div>
          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-[var(--neon-cyan)] text-background hover:bg-[var(--neon-cyan)]/90 neon-glow-cyan"
          >
            <Send className="mr-1" size={16} />
            {submitting ? "Sending…" : "Send Message"}
          </Button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-2 space-y-4"
        >
          <a
            href="https://linkedin.com/in/m-sivanesan-66415b24a"
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-xl p-5 flex items-center gap-4 hover:border-[var(--neon-cyan)]/50 transition-colors block"
          >
            <Linkedin className="text-[var(--neon-cyan)]" />
            <div>
              <p className="font-display font-semibold">LinkedIn</p>
              <p className="text-xs text-muted-foreground">m-sivanesan</p>
            </div>
          </a>
          <a
            href="https://github.com/Sivanesan-m"
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-xl p-5 flex items-center gap-4 hover:border-[var(--neon-magenta)]/50 transition-colors block"
          >
            <Github className="text-[var(--neon-magenta)]" />
            <div>
              <p className="font-display font-semibold">GitHub</p>
              <p className="text-xs text-muted-foreground">Sivanesan-m</p>
            </div>
          </a>
          <div className="glass rounded-xl p-5 flex items-center gap-4">
            <Mail className="text-[var(--neon-violet)]" />
            <div>
              <p className="font-display font-semibold">Open to opportunities</p>
              <p className="text-xs text-muted-foreground">Full Stack · AI · Cloud</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
