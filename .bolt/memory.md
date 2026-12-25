# Project memory

## Product intent & audience

- Single-page-app portfolio (Vite + React + Tailwind + lucide-react) for an Electrical Engineering student at UC Davis; primary audience is engineering recruiters.
- Four documented projects: Dual-Axis Solar Tracker, ESP32-CAM Motion Detection System, Adaptive Traffic Light System, XRP Robotics Project. Each has a detail page with Problem / Approach / Outcome format.
- Site sections: Home, About, Projects, Skills, Contact. No backend, auth, dashboards, or extra features per user direction.
- Strict no-fabrication rule: no invented achievements, results, or qualifications; placeholders used where info is unavailable. Copy is centralized for easy editing.

## Brand personality & voice

- Professional, personable, concise; sophisticated engineering tone — distinctive rather than generic-student.
- Contact copy is honest with the user; skills content was flagged as example-only since no résumé was actually provided.

## Visual design & UX direction

- Palette: warm off-white base with ink-dark sections; copper and teal engineering-inspired accents; subtle circuit-grid texture on dark panels ("blueprint" hero).
- Typography: Space Grotesk (display), Inter (body), JetBrains Mono (technical/mono accents); strong hierarchy.
- Layout: minimalist, generous whitespace, well-organized sections; responsive with a mobile menu.
- Motion: subtle scroll-reveal animations and hover transitions, performance-conscious; no skill-level proficiency ratings (omitted to avoid implying unverified proficiency).
- Reusable components + a `src/data/` content layer so projects/skills/bio are edited as plain text.

## Decisions, constraints & rationale

- Framework: Vite + React (JSX), Tailwind, lucide-react icons only; `@/` path alias to `src/` (see `.bolt/prompt`).
- All editable content (name, email, LinkedIn, GitHub, grad year, bio, experience, projects, skills) lives in `src/data/`; name is currently a placeholder ("Your Name").
- Project images are stock placeholders explicitly labeled as such; swap via links in the projects data file.
- Contact form is UI-only (client-side success/error feedback) — not wired to a form service yet.
- Typecheck and build pass cleanly.

## Open questions & assumptions

- No résumé was provided: skills lists are examples and must be verified/replaced by the user; no résumé file stored.
- Personal identity fields (name, email, LinkedIn, GitHub, graduation year) still placeholders — user to fill in.
- Contact form backend/form-service choice unresolved.
- Interests assumed per user prompt: embedded systems, circuit design, power systems, robotics.