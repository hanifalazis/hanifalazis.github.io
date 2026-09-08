# Design System Audit - Stage 1

## 1. Repository / Architecture
- **Framework:** Jekyll, running as a static site generator.
- **CSS Architecture:** Vanilla CSS organized into separate files (`style.css`, `projects.css`, `cookie-consent.css`). Tailwind CSS is loaded via CDN with a customized configuration object in `index.html`, but the project primarily relies on custom Vanilla CSS.
- **Existing Theme/Token System:** A basic scale for typography (e.g., `--fs-base`, `--fs-h1`) exists within a `:root` block in `style.css`. There is a robust dark/light mode toggle managed via `data-theme` attributes and `.dark` classes (for Tailwind compatibility).
- **Major Visual Patterns:** Heavy use of glassmorphism (translucent backgrounds with backdrop blur), gradients, rounded corners, subtle shadows, and interactive hover states (scale transformations).

## 2. Color Audit
**Existing Color Families:**
- **Blues (Primary):** `#2a5da8`, `#3f78d1`, `#1e4a8f`, `#4a9eff`, `#3a8eef`, `#1d4ed8`, `#2563eb`. Used extensively for buttons, accents, icons, and highlights.
- **Grays (Backgrounds & Text):** Ranging from very dark (`#0c0c0c`, `#0f172a`, `#111827`) for dark mode backgrounds to very light (`#f8fafc`, `#f1f5f9`, `#ffffff`) for light mode backgrounds and text.
- **Gradients:** Complex gradients in backgrounds and button states using `rgba` values with varying opacities.

**Repeated Colors & Semantic Groups:**
- `#2a5da8` is clearly the primary brand color.
- `#3f78d1` serves as the primary hover state or light-mode counterpart.
- `#4a9eff` is used as an accent or active state in filters and toggles.
- `#0f172a` is the standard dark mode background color.
- `#f8fafc` is the standard light mode background color.

**Consolidated Values / Proposed Tokens:**
Extracted into `assets/css/tokens.css` with a foundation of primitive colors (`--blue-100` to `--blue-900`, `--gray-50` to `--gray-950`) and semantic tokens (`--color-bg-primary`, `--color-text-primary`, `--color-primary`).

**Potential Accessibility Issues:**
- Some text overlays on images (`projects.css` `.overlay-description`) use `rgba(255, 255, 255, 0.95)` on variable backgrounds, which may cause contrast issues depending on the image beneath.
- Light mode link colors and muted texts (`rgba(0,0,0,0.6)`) should be checked against minimum WCAG contrast ratios.

## 3. Typography Audit
- **Font Families:** `'Poppins', sans-serif` is used globally.
- **Type Scale (Existing):** Well-defined using `clamp()` for fluid responsiveness (e.g., `--fs-body`, `--fs-h1` to `--fs-h3`, `--fs-subtitle`, `--fs-nav`). This scale has been preserved.
- **Weight System:** `400` (Regular), `500` (Medium), `600` (Semi-bold), `700` (Bold), `900` (Black) are explicitly used.
- **Line Heights:** `1.3`, `1.6` (base), `1.7`. Formalized into semantic tokens (`--line-height-tight`, `--line-height-base`, etc.).

## 4. Spacing Audit
- **Spacing Scale & Recurring Values:** The design uses `rem` units widely. Common values include `0.5rem`, `0.8rem`, `1rem`, `1.5rem`, `2rem`, `3rem`, `4rem`, and `6rem`.
- **Proposed Spacing Scale:**
  - `--space-xs`: 0.5rem
  - `--space-sm`: 1rem
  - `--space-md`: 1.5rem
  - `--space-lg`: 2rem
  - `--space-xl`: 3rem
  - `--space-2xl`: 4rem
  - `--space-section`: 6rem
- **Meaningful Exceptions:** Specific component padding (e.g., `1.5rem 7%` for the header) relies on percentages for responsive layout and should remain untouched by generic tokens.

## 5. Radius / Shadow Audit
- **Radius System:** Common values are `0.5rem` (8px), `1rem` (16px), `15px`/`25px` (pill shapes), and `50%` (circular elements). Proposed tokens: `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-pill`, `--radius-full`.
- **Shadow/Elevation System:** Shadows are used extensively to indicate interactivity and hierarchy.
  - Examples: `0 4px 12px rgba(...)`, `0 10px 30px rgba(...)`, `0 20px 40px rgba(...)`.
  - Proposed tokens: `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-glow` (for active/focus states).

## 6. Layout / Responsive Audit
- **Container System & Layout Tokens:** The site uses percentage-based horizontal padding (`7%`, `5%`, `3%`) to manage content width rather than a strict `max-width` container.
- **Breakpoints:** Media queries are placed at `1200px`, `1024px`, `768px`, `640px`, and `480px`.
- *Note:* No changes were made to layout behavior. The existing structure works well for the design language.

## 7. Z-Index Audit
- **Existing Layers:** Z-indexes range from `1` to `10000` (cookie banner), with intermediate values like `1000` (header), `1100` (back to top), `1600` (theme transition), `2000` (skip link).
- **Recommended Semantic Layering:**
  - `--z-base`: 1
  - `--z-dropdown`: 1000
  - `--z-sticky`: 1100
  - `--z-overlay`: 1600
  - `--z-modal`: 2000
  - `--z-toast`: 10000

## 8. Motion Audit
- **Existing Durations:** `0.15s`, `0.3s`, `0.4s` are the most common transition durations.
- **Easing:** `ease` is most common, with some use of `cubic-bezier(0.4, 0, 0.2, 1)`.
- **Patterns:** Scale and translation on hover. The existing system also correctly respects `@media (prefers-reduced-motion: reduce)`.

## 9. Token Architecture
The tokens have been formalized conceptually and placed in `assets/css/tokens.css` following this architecture:

```
Primitive / Foundation Tokens
├── Colors (--blue-500, --gray-100)
├── Typography (--fs-body, --font-weight-bold)
├── Spacing (--space-md)
├── Radius (--radius-md)
├── Shadows (--shadow-md)
├── Z-index (--z-overlay)
└── Motion (--duration-base)
            ↓
Semantic Tokens
├── Background (--color-bg-primary)
├── Text (--color-text-primary)
├── Border (--color-border)
├── Primary (--color-primary, --color-primary-hover)
```

## 10. Important Exceptions
- **Component Specific Gradients:** Some backgrounds use highly specific radial gradients (e.g., `radial-gradient(circle at 12% 18%, ...)`). These were intentionally not normalized into tokens as they are bespoke illustrations/backgrounds for specific sections.
- **Percentage Padding:** Section padding relies heavily on percentages (`7%`, `5%`) instead of fixed `rem` values to achieve a fluid responsive design. These were not converted to fixed spacing tokens.

## 11. Accessibility Notes
- **Contrast:** The text color on light mode `rgba(0, 0, 0, 0.6)` for subtitles might need a slight contrast bump to meet WCAG AA standards.
- **Focus States:** The project currently uses `outline: 3px solid #3f78d1` which is good practice. This should be tied to a semantic focus token in the future.
- *Note:* No visual changes were made during this audit phase.

## 12. Scope Compliance
- **Excluded Files/Directories:** `service/`, `404.html`, `privacy.html`, and other configuration files were strictly excluded and untouched.
- **Repository-wide Crawling:** Avoided. Only approved paths were audited.
- **No Component Refactoring:** No existing components, HTML files, or CSS classes were altered to use the new tokens.
- **No Redesign:** The visual language was extracted as-is without redesigning the UI.

## 13. Validation Status
- **Syntax:** The `assets/css/tokens.css` file is valid CSS.
- **Build/Unexpected Changes:** No unrelated or excluded files were modified. The repository's existing state is preserved perfectly.

## 14. Stage 2 Readiness
The repository is **READY FOR STAGE 2**. The centralized design token file (`assets/css/tokens.css`) has been established and documented, providing a solid foundation for refactoring base components in the next stage.
