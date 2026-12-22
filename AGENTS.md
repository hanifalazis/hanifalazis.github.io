# AI Agent Governance Rules — Architecture & Repository Policy

## 1. Purpose

This file defines the mandatory repository-level rules for AI coding agents
working on this project.

These rules apply to all AI-assisted development, refactoring, auditing,
and maintenance tasks unless a higher-priority explicit user instruction
authorizes an exception.

The agent MUST read and follow this file before making repository changes.


## 2. Project Context & Architecture

- **Framework:** Astro 7 (static site output).
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + custom CSS in `src/styles/global.css`.
- **Language:** TypeScript & Astro components.
- **Content:** Astro Content Collections (`src/content.config.ts` & `src/content/projects/*.md`).
- **Deployment:** GitHub Actions (`.github/workflows/deploy.yml`) → GitHub Pages (Node.js 24).
- **SEO & Sitemap:** `@astrojs/sitemap` (`sitemap-index.xml`) + `public/robots.txt`.

Architecture flow:

    Data & Content (`src/data/`, `src/content/`)
          ↓
    Components (`src/components/`)
          ↓
    Layouts (`src/layouts/BaseLayout.astro`)
          ↓
    Pages (`src/pages/`)

Global styling, custom properties, theme variants (`@custom-variant dark`),
and signature animations live in `src/styles/global.css`.

Do not bypass this architecture without an explicit task requirement.


## 3. Source of Truth Hierarchy

The existing website is the PRIMARY VISUAL AND BEHAVIORAL SOURCE OF TRUTH.

1. Existing rendered UI and existing interactive behavior take priority.
2. `src/styles/global.css` provides theme variables, layout container alignment, and signature animations.
3. `src/data/profile.ts`, `src/data/i18n.ts`, and `src/content/projects/` provide structured content.

Preserve signature UX details unless explicitly asked to change them:
- Full-screen celestial Light/Dark theme transition.
- Active scroll-spy navigation with clean URLs (no `#hash` clutter).
- Custom inline SVG cursor (dart arrow default + hand pointer hover, light/dark aware) and particle trail.
- Hero aura ring & orbit gradient ring on portrait hover.
- MOS Excel Expert 365 badge sheen hover effect.
- Tech stack chip snow-particle hover effect and dark-mode contrast flip.
- Consistent `max-w-6xl` (`72rem`) horizontal container alignment across sections.


## 4. Repository Scope

### 4.1 Allowed Scope

Generally safe to inspect and modify when required by the current task:

- `src/components/`
- `src/content/`
- `src/data/`
- `src/layouts/`
- `src/pages/` (except `src/pages/404.astro`)
- `src/styles/`
- `public/assets/`


### 4.2 Protected Paths

MUST NOT be modified unless the current task explicitly requires it:

- `src/pages/404.astro`
- `README.md`
- `AGENTS.md`
- `astro.config.mjs`
- `package.json`
- `tsconfig.json`

"Protected" means:

> Do not touch these files merely for cleanup, consistency, optimization,
> redesign, or opportunistic refactoring.

If the task explicitly requires a change to a Protected Path, make only
the minimum change necessary.


### 4.3 Forbidden Paths

STRICTLY FORBIDDEN unless the user explicitly overrides this rule:

- `public/CNAME`
- `public/robots.txt`
- `.github/workflows/deploy.yml`

Never modify these files as part of ordinary UI, CSS, content, or
component refactoring.


## 5. Inspect Before Editing

Before modifying any file, the agent MUST:

1. Inspect the relevant existing implementation.
2. Understand how the affected code currently works.
3. Identify the exact reason the change is required.
4. Determine whether an existing style rule, component, or data structure can be reused.
5. Make the smallest change necessary.

Do not perform unrelated cleanup, formatting, optimization, renaming,
restructuring, or modernization unless explicitly requested.


## 6. Styling, Theme & Semantic Color Governance

- Prefer existing Tailwind v4 utilities, brand colors (`brand`, `brand-accent`), and CSS custom properties in `src/styles/global.css`.
- Keep light and dark mode contrast readable across every surface and interactive state (default, hover, active, focus, disabled).
- Do not blindly eliminate intentional hardcoded values for complex gradients, bespoke `rgba()` opacities, glassmorphism/`backdrop-filter`, keyframe animations, inline SVG data URIs, or component-specific dimensions.
- Respect `prefers-reduced-motion` and touch-device media checks (`@media (hover: hover) and (pointer: fine)`).


## 7. Visual Fidelity & UX Preservation

Unless explicitly requested, preserve:

- visual appearance and layout structure
- `max-w-6xl` (`72rem`) + `px-5 sm:px-6 lg:px-8` horizontal container alignment
- responsive behavior (desktop & mobile drawer)
- typography hierarchy and color relationships
- bilingual (ID/EN) parity for all visible labels and ARIA attributes
- animations, transitions, hover/focus states, and dark/light theme behavior

Do not redesign existing components during a targeted fix or refactor.


## 8. Astro, TypeScript & Client Script Safety

- Keep `src/content.config.ts` compatible with the installed Astro version (`astro/zod`, `astro/loaders`).
- Preserve existing client-side behavior in `src/layouts/BaseLayout.astro` (theme toggle, i18n switching, scroll-spy, smooth scroll, cursor trail, back-to-top, mobile drawer).
- When modifying UI text, keep both Indonesian and English entries synchronized in `src/data/i18n.ts` or `src/data/profile.ts`.
- Avoid introducing unnecessary runtime dependencies or client frameworks.


## 9. Page-Specific UI

Do not force homepage navigation onto standalone pages merely to achieve
structural consistency. Each page retains contextual UI appropriate to its purpose
(e.g., full navigation on `/`, minimal contextual navigation on `/404` and `/projects/[slug]`).


## 10. No Opportunistic Refactoring

While performing a specific task, DO NOT:

- redesign unrelated components
- rewrite unrelated CSS or scripts
- reorganize the repository or rename files unnecessarily
- introduce a new framework
- remove code merely because it could be "cleaner"
- modify protected or forbidden files without explicit authorization
- commit temporary files or local scratch directories


## 11. Change Discipline

Prefer the **smallest correct change** over the largest possible cleanup.

Before completing a task, verify:

- only necessary files were modified
- no unrelated code was changed
- no Forbidden Path was modified
- Protected Paths were changed only when explicitly required
- both ID and EN text remain aligned if copy changed


## 12. Validation

After making changes, perform the strongest practical validation available:

1. Run `npm run build` and verify exit code `0` with all static routes generated.
2. Check for broken imports, missing assets, or invalid SVG/XML data URIs when edited.
3. Verify changed files with `git status` and review `git diff` for unintended changes.

Do not claim that visual regression testing in a browser was performed
unless an actual browser inspection was performed.


## 13. Final Response Requirements

After completing a task, report concisely:

1. What was changed.
2. Which files were modified.
3. Which files were intentionally left untouched.
4. Validation performed and its actual result.
5. Any remaining concerns or limitations.

Be precise and factual.


## 14. Final Safety Rule

When uncertain whether a change is within scope:

    STOP → inspect → determine scope → make the minimum necessary change.

Never assume that "while we're here" changes are authorized.
