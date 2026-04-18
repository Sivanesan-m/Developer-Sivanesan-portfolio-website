import { Github, Linkedin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} M. Sivanesan. Crafted with code & curiosity.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Sivanesan-m"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-[var(--neon-cyan)] transition-colors"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com/in/m-sivanesan-66415b24a"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-[var(--neon-cyan)] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
