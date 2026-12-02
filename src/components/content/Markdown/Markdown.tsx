import { lazy, Suspense, type ReactNode } from 'react';

import type { CodeBlockCopyOptions } from '$/components/notes/NoteMarkdown';

// The notes renderer (react-markdown + remark/rehype plugins + KaTeX +
// highlight.js) is the heaviest dependency subtree in the app. Lazy-loading
// it HERE — once — means every call site below just renders markdown; none
// of them need to know the renderer is code-split or deal with Suspense.
const NoteMarkdown = lazy(() => import('$/components/notes/NoteMarkdown'));

export interface MarkdownProps {
    /** Raw Markdown source to render. */
    content: string;
    /** Enables the copy button on fenced code blocks, with its labels. */
    codeBlockCopy?: CodeBlockCopyOptions;
    /**
     * Shown while the renderer chunk streams in. Defaults to a plain "…"
     * placeholder; pass a shaped skeleton (e.g. matching paragraph count)
     * where layout shift would otherwise be noticeable.
     */
    fallback?: ReactNode;
}

const defaultFallback = (
    <p
        aria-hidden="true"
        className="font-mono text-xs uppercase tracking-[0.18em] text-subtle"
    >
        …
    </p>
);

/**
 * The single entry point for rendering Markdown anywhere on the site —
 * notes, project write-ups, Rust lesson bodies. Wraps the shared
 * `NoteMarkdown` renderer (GFM, Obsidian callouts, KaTeX, syntax
 * highlighting, YouTube embeds) with its lazy-load + Suspense boundary so
 * every page gets the same behavior and the same code-split chunk.
 */
export function Markdown({
    content,
    codeBlockCopy,
    fallback = defaultFallback,
}: MarkdownProps) {
    return (
        <Suspense fallback={fallback}>
            <NoteMarkdown content={content} codeBlockCopy={codeBlockCopy} />
        </Suspense>
    );
}

export default Markdown;
