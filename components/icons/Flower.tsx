import type { SVGProps } from 'react';

// Twelve-petal flower used as the spinning mark on cards, the marquee and the page transition.
const Flower = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" aria-hidden="true" {...props}>
        {Array.from({ length: 12 }, (_, i) => (
            <path
                key={i}
                d="M50 4c7 8 9 19 0 30-9-11-7-22 0-30Z"
                transform={`rotate(${i * 30} 50 50)`}
            />
        ))}
    </svg>
);

export default Flower;
