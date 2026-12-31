import type { SVGProps } from 'react';

const ArrowUpRight = (props: SVGProps<SVGSVGElement>) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
    >
        <path d="M5 19 19 5M8 5h11v11" />
    </svg>
);

export default ArrowUpRight;
