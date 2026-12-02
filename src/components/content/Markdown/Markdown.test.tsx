import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Markdown } from './Markdown';

describe('Markdown', () => {
    it('renders Markdown content once the lazy chunk resolves', async () => {
        render(<Markdown content={'# Title\n\nSome text.'} />);

        expect(
            await screen.findByRole(
                'heading',
                { level: 1 },
                { timeout: 10000 },
            ),
        ).toHaveTextContent('Title');
        expect(screen.getByText('Some text.')).toBeInTheDocument();
    });

    it('still renders content when a custom fallback is provided', async () => {
        render(
            <Markdown
                content={'# Title\n\nSome text.'}
                fallback={<p>custom fallback</p>}
            />,
        );

        expect(
            await screen.findByRole(
                'heading',
                { level: 1 },
                { timeout: 10000 },
            ),
        ).toHaveTextContent('Title');
    });

    it('forwards codeBlockCopy to the underlying renderer', async () => {
        render(
            <Markdown
                content={'```ts\nconst x = 1;\n```'}
                codeBlockCopy={{ label: 'Copy code', notice: 'Copied!' }}
            />,
        );

        expect(
            await screen.findByRole(
                'button',
                { name: 'Copy code' },
                { timeout: 10000 },
            ),
        ).toBeInTheDocument();
    });
});
