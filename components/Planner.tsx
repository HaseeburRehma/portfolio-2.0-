'use client';
import { useState } from 'react';
import { NEEDS } from '@/lib/contact';
import ContactButton from './ContactButton';
import { ArrowUpRight } from './icons';

const GOALS = [
    { need: NEEDS[0], name: 'Website', cta: 'build my website', face: '✹' },
    { need: NEEDS[1], name: 'Web app', cta: 'build my web app', face: '✿' },
    { need: NEEDS[2], name: 'Mobile app', cta: 'build my mobile app', face: '✸' },
];

// Three round badges: pick what you need, and the form opens with it filled in.
const Planner = () => {
    const [picked, setPicked] = useState(1);

    return (
        <section id="planner" aria-labelledby="planner-title">
            <h2 id="planner-title" className="display title-reveal">
                What do you need built?
            </h2>
            <div role="group" aria-label="Project type">
                {GOALS.map((goal, i) => (
                    <button
                        type="button"
                        key={goal.need}
                        aria-pressed={picked === i}
                        onClick={() => setPicked(i)}
                    >
                        <span>
                            <svg viewBox="0 0 120 120" aria-hidden="true">
                                <defs>
                                    <path
                                        id={`badge-${i}`}
                                        d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0"
                                    />
                                </defs>
                                <text>
                                    <textPath href={`#badge-${i}`} textLength="285">
                                        {`${goal.need.toUpperCase()}  •  `.repeat(2)}
                                    </textPath>
                                </text>
                            </svg>
                            <b aria-hidden="true">{goal.face}</b>
                        </span>
                        <strong>
                            <i aria-hidden="true">{picked === i ? '✴' : ''}</i>
                            {goal.name}
                        </strong>
                    </button>
                ))}
            </div>
            <ContactButton className="round-link" need={GOALS[picked].need}>
                <span>{GOALS[picked].cta}</span>
                <b aria-hidden="true">
                    <ArrowUpRight />
                </b>
            </ContactButton>
        </section>
    );
};

export default Planner;
