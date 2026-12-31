'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useRef, useState } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const QUESTIONS = [
    {
        question: 'What do you build?',
        answer: 'Websites, web apps and mobile apps, with Next.js, React Native, Node.js and PostgreSQL.',
    },
    {
        question: 'Can you build all of it?',
        answer: 'Yes. Database, API, screens, tests and the store release.',
    },
    {
        question: 'Where are you based?',
        answer: 'Islamabad, Pakistan. I work remotely with clients in Germany and the United States.',
    },
    {
        question: 'How do you use AI?',
        answer: 'Daily, for coding. I review every change before it ships.',
    },
    {
        question: 'How do we start?',
        answer: 'Send a short message through the form. It lands in my inbox.',
    },
];

type Phase = 'waiting' | 'typing' | 'answer';

// One question and its answer. While it scrolls into view the question appears,
// three dots "type", then the answer lands.
const ChatItem = ({ item }: { item: (typeof QUESTIONS)[number] }) => {
    const ref = useRef<HTMLLIElement>(null);
    const [phase, setPhase] = useState<Phase>('answer');

    useGSAP(() => {
        const mm = gsap.matchMedia();
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            const update = ({ progress, direction }: ScrollTrigger) => {
                if (progress <= 0) setPhase('waiting');
                else if (progress >= 1) setPhase('answer');
                else if (direction > 0) setPhase(progress >= 0.5 ? 'answer' : 'typing');
                else setPhase(progress < 0.5 ? 'waiting' : 'typing');
            };
            ScrollTrigger.create({
                trigger: ref.current,
                start: 'top 78%',
                end: 'bottom 62%',
                onUpdate: update,
                onRefresh: update,
            });
            return () => setPhase('answer');
        });
    });

    return (
        <li ref={ref} data-phase={phase} className="chat-item">
            <div className="chat-question">{item.question}</div>
            <div className="chat-answer-area">
                <div className="chat-typing" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <div className="chat-answer-reveal">
                    <div className="chat-answer">{item.answer}</div>
                </div>
                <span aria-hidden="true" className="chat-avatar">
                    HR
                </span>
            </div>
        </li>
    );
};

const Faq = () => {
    return (
        <section className="faq" id="faq" aria-labelledby="faq-title">
            <h2 id="faq-title" className="display title-reveal">
                Questions
                <br />
                people ask
            </h2>
            <ul>
                {QUESTIONS.map((item) => (
                    <ChatItem item={item} key={item.question} />
                ))}
            </ul>
        </section>
    );
};

export default Faq;
