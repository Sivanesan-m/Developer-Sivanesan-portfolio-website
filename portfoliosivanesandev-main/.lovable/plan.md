

# M. Sivanesan — 3D Animated Developer Portfolio

A high-end, dark "Cyber-Tech" portfolio with neon accents, 3D visuals, and smooth animations. Built across 6 dedicated routes for SSR + SEO.

## Tech & Libraries
- TanStack Start + React + Tailwind (already set up)
- `three`, `@react-three/fiber`, `@react-three/drei` for 3D scenes
- `framer-motion` for page/element animations
- Existing shadcn/ui components for forms, cards, buttons

## Routes (separate files, each with own SEO meta)
1. `/` **Home** — Full-screen 3D hero (animated particle field + floating geometric core), headline "M. Sivanesan | Architecting AI & Full Stack Solutions", CTAs: Download Resume + View Projects.
2. `/about` **About** — Bio, B.Tech IT (7.5 CGPA), AWS Cloud Practitioner, IoT research, SIH 2024 recognition. Subtle 3D accent.
3. `/skills` **Skills** — Interactive 3D rotating skill sphere (drag to rotate) grouped: Frontend, Backend/AI (Python, Django, REST, MySQL), Cloud/Tools (AWS EC2/S3/Lambda/IAM, Git).
4. `/projects` **Projects** — 3D tilt-on-hover cards in a gallery (Framer Motion + CSS 3D transforms):
   - Pocket Paw (Multi-Agent AI, 7-layer architecture)
   - 3D Movie Booking (AI-enhanced streaming)
   - Hospital Management (Django MVC, RBAC)
   - IoT Disaster System (SIH 2024 Top 25)
   - Each "View Project" → `github.com/Sivanesan-m`
5. `/experience` **Experience & Certifications** — 3D vertical timeline (Login 360 AI Python Full Stack, TN-Skills) + cert badges (AWS Re/Start, Microsoft Python Specialist).
6. `/contact` **Contact** — Glassmorphism form (name, email, message) with toast on submit + LinkedIn link.

Bonus section on `/about` or as `/research`: Research & Achievements (Wireless Data Encryption paper, Metaverse presentation). I'll fold this into `/experience` as a "Research" block to keep it at 6 routes.

## Shared Layout
- Persistent top nav in `__root.tsx` with active-link neon underline
- Dark background with subtle animated gradient/particles
- Footer with GitHub + LinkedIn

## Design System
- Background: near-black (#0a0a12)
- Neon accents: cyan + magenta
- Font: modern geometric sans (Space Grotesk / Inter)
- 60fps scroll transitions, reduced-motion respect

## SEO
Each route gets unique title/description/og:title/og:description tailored to the section.

