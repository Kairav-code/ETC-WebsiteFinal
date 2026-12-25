# Project memory

## Product intent & audience

- Multi-page site for **Your Expressions Theatre Club** (youth/amateur theatre group), run in a Vite + React preview environment.
- Sections: landing/intro sequence, About Us, Achievements, Theatron (annual event) editions with photo galleries + lightbox, and PKM section.
- Audience: club members, alumni, and visitors browsing event history and team photos.

## Brand personality & voice

- Celebratory and community-oriented; showcases club history, achievements, and team identity through imagery-heavy storytelling.

## Visual design & UX direction

- Uses **framer-motion** for animations, including a landing/intro sequence and animated variants defined as shared constants across sections (PKM, Theatron, TheatronEditions).
- Photo galleries use a lightbox pattern; Theatron editions are presented per-edition with galleries.
- Team/photo assets live under an `@assets` alias; asset module typings must cover both lowercase (`.jpg`) and uppercase (`.JPG`) extensions.

## Decisions, constraints & rationale

- **Stack:** Vite + React + TypeScript + framer-motion + Express-style dev/preview setup with a lockfile; use lockfile installs — `--no-lockfile` breaks resolution on unpinned type package specs.
- Vite config hard-required `PORT` and `BASE_PATH` env vars; relaxed to fall back to sensible defaults so preview always starts.
- framer-motion newer versions type easing arrays strictly; fix pattern is annotating variant constants with framer-motion's `Variants` type and tuple assertions for easing arrays (resolved ~51 type errors this way).
- tsconfig requires explicit `@assets` path mapping; added a small declaration file for uppercase-extension image imports.
- Build and workspace-wide typecheck pass cleanly as of this turn.

## Open questions & assumptions

- Assumed default ports/base path are acceptable for preview; whether production deploys need specific env values is unknown.
- Whether the PKM section and Theatron editions content is final or will be updated with new editions/photos over time.
- Accessibility and responsive behavior beyond current implementation haven't been explicitly reviewed.