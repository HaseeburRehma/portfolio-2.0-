'use client';
import parse from 'html-react-parser';
import TransitionLink from '@/components/TransitionLink';
import { ArrowUpRight } from '@/components/icons';
import { toneOf } from '@/lib/data';
import { IProject } from '@/types';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';
import { CSSProperties, useRef } from 'react';

interface Props {
    project: IProject;
    next: IProject;
}

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Length of the longest line when a title is broken in two as evenly as possible.
const twoLineLength = (title: string) => {
    const words = title.split(' ');
    return Math.min(
        ...words.map((_, i) =>
            Math.max(words.slice(0, i).join(' ').length, words.slice(i).join(' ').length),
        ),
    );
};

// The title is as large as its length allows: one line if it is short, else two.
const titleSize = (title: string) =>
    ({
        '--chars': title.length > 14 ? twoLineLength(title) : title.length,
        '--chars-phone': twoLineLength(title),
        '--max': title.length > 14 ? '24svh' : '46svh',
    }) as CSSProperties;

const ProjectDetails = ({ project, next }: Props) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [role, ...work] = project.role.split(/<br\s*\/?>/).map((line) => line.trim().replace(/^- /, ''));

    // The window holds still while the page inside it scrolls from top to bottom.
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add('(prefers-reduced-motion: no-preference)', () => {
                const track = containerRef.current?.querySelector<HTMLElement>('.detail-track');
                const frame = track?.querySelector<HTMLElement>('.detail-window');
                const page = frame?.querySelector<HTMLElement>('img');
                if (!track || !frame || !page) return;
                gsap.to(page, {
                    y: () => frame.clientHeight - page.offsetHeight,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: track,
                        start: () => `top ${getComputedStyle(frame).top}`,
                        end: () => `+=${track.offsetHeight - frame.offsetHeight}`,
                        scrub: true,
                        invalidateOnRefresh: true,
                    },
                });
            });
        },
        { scope: containerRef },
    );

    return (
        <article ref={containerRef}>
            <header className="detail-hero wave-bottom" style={toneOf(project)}>
                <TransitionLink back href="/" className="detail-back group">
                    <ArrowLeft className="group-hover:-translate-x-1 transition-transform duration-300" />
                    All projects
                </TransitionLink>

                <h1 className="display" style={titleSize(project.title)}>
                    <span className="hero-line">
                        <span>{project.title}</span>
                    </span>
                </h1>

                <div className="detail-intro">
                    <p>{project.line}</p>
                    <div className="detail-links">
                        {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noreferrer noopener">
                                Open the live site <ExternalLink size={20} />
                            </a>
                        )}
                        {project.sourceCode && (
                            <a href={project.sourceCode} target="_blank" rel="noreferrer noopener">
                                Source code <Github size={20} />
                            </a>
                        )}
                    </div>
                </div>
            </header>

            <div className="detail-body">
                <div className="detail-track" style={{ '--frames': project.frames } as CSSProperties}>
                    <div className="detail-window">
                        <Image
                            src={project.longThumbnail}
                            alt={`${project.title} screenshot`}
                            width={1440}
                            height={Math.round(900 * project.frames)}
                            sizes="(max-width: 1600px) 90vw, 1440px"
                            priority
                        />
                    </div>
                </div>

                <div className="detail-text">
                    <h2 className="display title-reveal">The project</h2>
                    <div className="detail-about">{parse(project.description)}</div>
                    <dl className="detail-facts">
                        <div>
                            <dt>Year</dt>
                            <dd>{project.year}</dd>
                        </div>
                        <div>
                            <dt>Type</dt>
                            <dd>{project.category}</dd>
                        </div>
                        <div>
                            <dt>My role</dt>
                            <dd>{role}</dd>
                        </div>
                    </dl>
                </div>

                {project.results && (
                    <div className="detail-text">
                        <h2 className="display title-reveal">{project.results.title}</h2>
                        <div>
                            <table className="detail-results">
                                <caption>{project.results.caption}</caption>
                                <thead>
                                    <tr>
                                        {project.results.columns.map((name) => (
                                            <th key={name} scope="col">
                                                {name}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {project.results.rows.map(([name, ...times]) => (
                                        <tr key={name}>
                                            <th scope="row">{name}</th>
                                            {times.map((time, i) => (
                                                <td key={i}>{time}</td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <ul className="detail-work">
                                {project.results.lessons.map((line) => (
                                    <li key={line}>{line}</li>
                                ))}
                            </ul>
                            <p className="detail-method">{project.results.method}</p>
                        </div>
                    </div>
                )}

                <div className="detail-text">
                    <h2 className="display title-reveal">What I did</h2>
                    <div>
                        <ul className="detail-work">
                            {work.map((line) => (
                                <li key={line}>{line}</li>
                            ))}
                        </ul>
                        <ul className="detail-tech" aria-label="Built with">
                            {project.techStack.map((tech) => (
                                <li key={tech}>{tech}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                <TransitionLink href={`/projects/${next.slug}`} className="detail-next" style={toneOf(next)}>
                    <div>
                        <p>Next project</p>
                        <h2>{next.title}</h2>
                        <ArrowUpRight className="work-go" />
                    </div>
                    <Image
                        src={next.longThumbnail}
                        alt=""
                        width={1440}
                        height={Math.round(900 * next.frames)}
                        sizes="(max-width: 767px) 84vw, 45vw"
                    />
                </TransitionLink>
            </div>
        </article>
    );
};

export default ProjectDetails;
