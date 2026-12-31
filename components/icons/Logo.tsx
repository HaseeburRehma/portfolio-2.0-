import type { SVGProps } from 'react';

// The mark: an H whose crossbar carries a commit dot, like the graph in the hero.
const Logo = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 64 64" aria-hidden="true" {...props}>
        <circle cx="32" cy="32" r="32" fill="#c3ed3c" />
        <path
            d="M21 17v30M43 17v30M21 32h22"
            fill="none"
            stroke="#14072f"
            strokeWidth="8"
            strokeLinecap="round"
        />
        <circle cx="32" cy="32" r="6.5" fill="#c3ed3c" stroke="#14072f" strokeWidth="4.5" />
    </svg>
);

export default Logo;
