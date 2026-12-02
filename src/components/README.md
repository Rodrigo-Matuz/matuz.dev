# Component notes

Components are organized **folder-per-component**: each folder contains the component file, its colocated test, and an `index.ts` barrel.

```text
ui/Button/
├── Button.tsx        # implementation (default export)
├── Button.test.tsx   # colocated tests
└── index.ts          # export { default } from './Button'
```

Import via the folder — the barrel resolves it, so there's no `Button/Button` repetition:

```ts
import Button from '$/components/ui/Button';
import type { ButtonProps } from '$/components/ui/Button'; // named type re-exports
```

This folder is split by responsibility:

- `layout/` provides page-level primitives: `Container` (max-width + gutters), `Section` (rhythm wrapper with optional `band` / `band="soft"` solid background bands), `SectionHeading` (eyebrow + display-serif title, with a `split` two-column layout), `Header` (fixed chrome that hides on scroll down and reappears on scroll up) and `Footer`, and `PageBackground`.
- `ui/` contains neutral building blocks: `Button` (uppercase CTA with `color` variants; renders as `<a>` when given `href`), `Eyebrow` (colored micro-label), `ArrowLink` (text link + animated diagonal arrow), `LanguageMenu` (self-contained bilingual switcher with SVG flags via `flag-icons`), `BrandIcon` (inline GitHub/LinkedIn/RSS/Discord glyphs, lucide-react dropped brand icons so these are local), `SafeLink` (scrape-resistant link — the `href` is injected only on hover/touch/focus so crawlers never harvest emails/profile URLs), plus `Badge`, `Card`, `Divider`, `IconButton`, `NavMenu` (mobile drawer) for upcoming sections.
- `content/` contains portfolio-specific presentations (`ProjectCard`, `SocialLink`, `TechBadge`) and `Markdown` — the single entry point for rendering Markdown anywhere on the site (notes, project write-ups, Rust lesson bodies). It wraps `notes/NoteMarkdown` with the lazy-load + `Suspense` boundary internally, so call sites just render `<Markdown content={...} />` and never touch `lazy`/`Suspense` or the renderer's code-split chunk themselves; pass `fallback` only where a shaped skeleton (e.g. matching paragraph count) avoids layout shift.
- `notes/` contains the Markdown rendering engine and the notes reading experience: `NoteMarkdown` (Obsidian callouts, KaTeX math, syntax highlighting, footnotes, deflists, YouTube embeds, `%% comments %%` stripping — imported only by `content/Markdown`, never directly by pages), `NoteSidebar` (folder-grouped list, mobile dropdown), `RelativeTimeTag` ("updated 2d ago" tag), and `CopySourceButton` (puts the note's entire raw `.md` source on the clipboard).

Prefer composing these pieces over duplicating their borders, spacing, and interaction rules in pages. Components receive `className` for small contextual adjustments; visual tokens come from the theme in `src/index.css`.

Stateful components (`LanguageMenu`) own their own open/close behavior; pages pass only data and callbacks (`language`, `onLanguageChange`).
