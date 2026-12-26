# Project memory

## Product intent & audience

- Single-page-app portfolio (Vite + React + Tailwind + lucide-react) for Vincenzo Cocciolone, Electrical Engineering undergraduate at UC Davis; primary audience is engineering recruiters.
- Four documented projects: Dual-Axis Solar Tracker, ESP32-CAM Motion Detection System, Adaptive Traffic Light System, XRP Robotics Project. Each has a detail page with Problem / Approach / Outcome format.
- Site sections: Home, About, Projects, Skills, Contact. No backend, auth, dashboards, or extra features per user direction.
- Strict no-fabrication rule: no invented achievements, results, or qualifications; placeholders used where info is unavailable. Copy is centralized for easy editing.

## Brand personality & voice

- Professional, personable, concise; sophisticated engineering tone — distinctive rather than generic-student.
- Project links read "View project details" (not "read case study"). XRP project labeled "Robotics engineering project" (not "group project"), dated Apr. 2026 – May 2026.
- Education copy: "B.S. Electrical Engineering · Expected June 2028" on home page.
- Home hero: "Vincenzo Cocciolone" on one line, "Electrical Engineering Portfolio" combined on a single line, with "UC Davis Undergraduate" subtitle below.
- No "Open to internships & research" badge at the top of the home page (removed per user request).
- Contact page link cards: "Connect with me on LinkedIn" and "Connect with me on Handshake" (Handshake card sits under LinkedIn). Résumé link on Contact reads "Resume available to view" (American spelling, no accent).
- No "Want the full detail?" résumé-offer callout on the Skills page (removed).

## Visual design & UX direction

- Palette: warm off-white base with ink-dark sections; copper and teal engineering-inspired accents; subtle circuit-grid texture on dark panels ("blueprint" hero).
- Typography: Space Grotesk (display), Inter (body), JetBrains Mono (technical/mono accents); strong hierarchy.
- Layout: minimalist, generous whitespace; responsive with a mobile menu. Hero has View Projects / Get in Touch CTAs plus LinkedIn, Handshake, and email (inbox) icon buttons. Handshake URL: `https://ucdavis.joinhandshake.com/profiles/xr846y`.
- Contact page mirrors home's link-card pattern (LinkedIn, now Handshake) for consistency.
- Motion: subtle scroll-reveal animations and hover transitions, performance-conscious; no skill-level proficiency ratings (avoids implying unverified proficiency). No decorative scroll-down chevron.
- Reusable components + a `src/data/` content layer so projects/skills/bio are edited as plain text.

## Decisions, constraints & rationale

- Framework: Vite + React (JSX), Tailwind, lucide-react icons only; `@/` path alias to `src/` (see `.bolt/prompt`).
- All editable content (bio, email, LinkedIn, GitHub, Handshake, grad year, experience, projects, skills) lives in `src/data/`.
- LinkedIn URL is the user's real profile (vincenzococciolone); Handshake profile link confirmed — both treated as authoritative. Handshake appears on both Home and Contact pages.
- Project images are placeholders; swap via links in the projects data file.
- Contact form is UI-only (client-side success/error feedback) — not wired to a form service yet.
- Typecheck and build pass cleanly.

## Open questions & assumptions

- Skills lists remain example-only; must be verified/replaced by the user (no résumé provided).
- Remaining placeholders: email, GitHub, and any other identity fields besides name/LinkedIn/Handshake/graduation date.
- Contact form backend/form-service choice unresolved.
- Interests assumed per user prompt: embedded systems, circuit design, power systems, robotics.