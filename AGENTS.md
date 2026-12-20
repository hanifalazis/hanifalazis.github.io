# AI Agent Governance Rules — Design System & Repository Policy

## 1. Purpose

This file defines the mandatory repository-level rules for AI coding agents
working on this project.

These rules apply to all AI-assisted development, refactoring, auditing,
and maintenance tasks unless a higher-priority explicit user instruction
authorizes an exception.

The agent MUST read and follow this file before making repository changes.


## 2. Project Context & Architecture

- Framework: Jekyll Static Site Generator.
- Primary styling architecture: Vanilla CSS.
- Main stylesheets:
  - `assets/css/style.css`
  - `assets/css/projects.css`
  - `assets/css/cookie-consent.css`
- Centralized design tokens:
  - `assets/css/tokens.css`
- Design system documentation:
  - `docs/design-system-audit.md`

Design System architecture:

    Design Tokens
          ↓
    UI Primitives
          ↓
    Components
          ↓
    Patterns
          ↓
    Pages

Do not bypass this architecture without an explicit task requirement.


## 3. Source of Truth Hierarchy

The existing website is the PRIMARY VISUAL AND BEHAVIORAL SOURCE OF TRUTH.

This means:

1. Existing rendered UI and existing behavior take priority.
2. `assets/css/tokens.css` provides the centralized token implementation.
3. `docs/design-system-audit.md` provides audit findings and documentation.

Tokens must be adopted in a way that preserves the existing website.

If a token conflicts with the existing visual implementation:

- DO NOT blindly force the token.
- Preserve the existing visual behavior.
- Report the mismatch when relevant.
- Do not invent a new token unless the current task explicitly requires it.


## 4. Repository Scope

### 4.1 Allowed Scope

The following locations are generally safe to inspect and modify when
required by the current task:

- `_data/`
- `_layouts/`
- `_projects/`
- `assets/`
- `index.html`

Other files may be modified only when explicitly required by the task
and when they are not listed as Forbidden Paths.


### 4.2 Protected Paths

The following locations MUST NOT be modified unless the current task
explicitly requires the modification:

- `404.html`
- `privacy.html`
- `docs/`
- Any standalone page not directly relevant to the requested task

"Protected" means:

> Do not touch these files merely for cleanup, consistency, optimization,
> redesign, or opportunistic refactoring.

If the task explicitly requires a change to a Protected Path, make only
the minimum change necessary.


### 4.3 Forbidden Paths

The following paths are STRICTLY FORBIDDEN unless the user explicitly
overrides this rule:

- `service/` and all files inside it
- `README.md`
- `CNAME`
- `robots.txt`
- `.pages.yml`
- `_config.yml`

Never modify these files as part of ordinary UI, Design System,
CSS, or component refactoring.

Do not perform repository-wide automated replacement that could modify
Forbidden Paths.


## 5. Inspect Before Editing

Before modifying any file, the agent MUST:

1. Inspect the relevant existing implementation.
2. Understand how the affected code currently works.
3. Identify the exact reason the change is required.
4. Determine whether an existing token, component, or pattern can be reused.
5. Make the smallest change necessary.

The agent MUST NOT modify files speculatively.

Do not perform unrelated cleanup, formatting, optimization,
renaming, restructuring, or modernization unless explicitly requested.


## 6. Design Token Governance

### 6.1 Use Existing Tokens First

When a suitable token already exists in:

`assets/css/tokens.css`

use that token instead of creating a new hardcoded value.

Examples:

- Background:
  - `var(--color-bg-primary)`
  - `var(--color-bg-secondary)`
  - `var(--color-bg-tertiary)`

- Text:
  - `var(--color-text-primary)`
  - `var(--color-text-secondary)`
  - `var(--color-text-muted)`

- Primary actions:
  - `var(--color-primary)`
  - `var(--color-primary-hover)`
  - `var(--color-primary-active)`

- Borders:
  - `var(--color-border)`
  - `var(--color-border-hover)`

- Spacing:
  - `var(--space-xs)` through `var(--space-2xl)`

- Typography:
  - Existing `--fs-*` tokens

- Radius:
  - Existing `--radius-*` tokens

- Shadows:
  - Existing `--shadow-*` tokens

- Motion:
  - Existing `--duration-*` and `--ease-*` tokens


### 6.2 No Unnecessary Hardcoded Values

Avoid introducing new hardcoded:

- color values
- spacing values
- typography sizes
- border-radius values
- shadows
- transition durations

when an equivalent existing token is available.

However, DO NOT blindly eliminate existing hardcoded values.

Intentional exceptions may be preserved when they are necessary to
maintain the existing design, responsiveness, visual effects, or behavior.


### 6.3 Intentional Exceptions

The following types of values may remain hardcoded when they represent
intentional existing design decisions:

- complex gradients
- multi-stop gradients
- bespoke `rgba()` opacity values
- glassmorphism effects
- `backdrop-filter`
- percentage-based responsive padding
- image aspect ratios
- component-specific dimensions
- CSS values required for browser rendering
- values for which no appropriate token exists

Do not create meaningless tokens merely to eliminate every literal value.


## 7. Semantic Token Rules

Do not select tokens solely because their numerical value looks similar.

Token selection MUST consider semantic purpose.

For example:

- Primary action color ≠ decorative accent merely because both are blue.
- Error/warning/success states must not be replaced with generic primary
  colors unless the existing design explicitly treats them that way.
- Hover, active, focus, disabled, and default states must remain distinct
  when the existing UI distinguishes them.

Never merge semantic roles solely for the purpose of reducing token count.


## 8. Visual Fidelity & UX Preservation

Unless explicitly requested, the agent MUST preserve:

- visual appearance
- layout structure
- spacing relationships
- responsive behavior
- typography hierarchy
- color relationships
- component states
- hover/focus behavior
- animations and transitions
- dark/light theme behavior
- existing interaction patterns

The goal of refactoring is:

    Change implementation
    WITHOUT changing intended appearance or behavior.

Do not redesign existing components during a refactoring task.


## 9. HTML, Jekyll & JavaScript Safety

Do not modify:

- Jekyll data bindings
- Liquid logic
- business logic
- JavaScript behavior
- analytics/tracking scripts
- external integrations

unless the current task explicitly requires the change.

When HTML changes are required:

- preserve existing structure whenever possible
- avoid unnecessary markup restructuring
- do not introduce new UI patterns without authorization

When JavaScript changes are required:

- make the smallest possible change
- preserve existing behavior
- do not refactor unrelated functions


## 10. Page-Specific UI

Do not assume that every page must use the same header, navigation,
footer, or UI structure.

Each page should retain its appropriate contextual UI.

For example:

- Homepage may use the full navigation.
- A 404 page may use a minimal contextual header.
- A privacy page may use a minimal contextual header.
- Project/detail pages may use page-specific navigation when appropriate.

Do not force homepage navigation onto standalone pages merely to achieve
visual consistency.

Consistency means maintaining the Design System, not making every page
structurally identical.


## 11. No Opportunistic Refactoring

While performing a specific task, DO NOT:

- redesign unrelated components
- rewrite unrelated CSS
- reorganize the repository
- rename files unnecessarily
- rewrite JavaScript for style reasons
- introduce a new framework
- replace working architecture
- remove code merely because it could be "cleaner"
- modify protected or forbidden files without authorization
- perform broad find-and-replace operations without inspecting context

If an unrelated issue is discovered:

1. Leave it unchanged.
2. Mention it in the final report if relevant.
3. Do not fix it unless explicitly requested.


## 12. Stage-Based Workflow

When the user specifies a Design System stage, perform ONLY that stage.

### Stage 1
Audit existing implementation and establish/document design tokens.

Do not refactor components.

### Stage 2
Adopt existing design tokens into the existing implementation.

Do not redesign components or introduce a new component architecture.

### Stage 3
Establish/refactor UI primitives and component architecture.

Do not perform unrelated repository modernization.

### Future Stages
Follow the explicit scope defined by the user.

Never automatically advance to another stage.

If a later-stage improvement is discovered during the current stage,
document it and STOP.


## 13. Change Discipline

Prefer:

    Smallest correct change

over:

    Largest possible cleanup

Before completing the task, review the changes and verify:

- only necessary files were modified
- no unrelated code was changed
- no Forbidden Path was modified
- Protected Paths were changed only when explicitly required
- no unnecessary hardcoded design values were introduced
- existing visual behavior was preserved


## 14. Validation

After making changes, perform the strongest practical validation
available for the task.

For Jekyll/CSS/HTML changes, prefer:

1. CSS syntax validation.
2. Jekyll build validation when available.
3. Check for broken references/imports.
4. Check changed files with `git status` or equivalent.
5. Review the final diff for unintended changes.

Do not claim that visual regression testing was performed unless an
actual visual comparison or equivalent verification was performed.

A successful build proves build integrity, NOT visual equivalence.


## 15. Final Response Requirements

After completing a task, report:

1. What was changed.
2. Which files were modified.
3. Which files were intentionally left untouched.
4. Validation performed and its actual result.
5. Any remaining concerns or limitations.

Do not claim successful validation that was not actually performed.

Be precise and factual.

## 16. Final Safety Rule

When uncertain whether a change is within scope:

    STOP → inspect → determine scope → make the minimum necessary change.

Never assume that "while we're here" changes are authorized.

The repository's existing implementation must remain stable unless the
user explicitly requests a change.