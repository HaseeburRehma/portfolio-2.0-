'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { ComponentProps } from 'react';

interface Props extends ComponentProps<typeof Link> {
    back?: boolean;
}

const COVER_MS = 620; // three bands, 70 ms apart, 480 ms each

const TransitionLink = ({
    href,
    onClick,
    children,
    back = false,
    ...rest
}: Props) => {
    const router = useRouter();

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        // let the browser handle new-tab clicks
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();

        const curtain = document.querySelector<HTMLElement>('.curtain');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (curtain) curtain.dataset.phase = 'enter';

        window.setTimeout(
            () => {
                if (back) {
                    router.back();
                } else if (href) {
                    router.push(href.toString());
                } else if (onClick) {
                    onClick(e);
                }
                // The new page brings its own curtain. If this one is still here
                // (same page, or navigation did not happen), open it again.
                window.setTimeout(() => {
                    if (curtain?.isConnected) curtain.dataset.phase = 'reveal';
                }, 900);
            },
            curtain && !reduced ? COVER_MS : 0,
        );
    };

    return (
        <Link href={href} {...rest} onClick={handleLinkClick}>
            {children}
        </Link>
    );
};

export default TransitionLink;
