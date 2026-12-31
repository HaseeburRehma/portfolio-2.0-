'use client';
import { PROJECTS } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Image from 'next/image';
import React, { useRef, useState } from 'react';
import Project from './Project';

gsap.registerPlugin(useGSAP);

const PREVIEW_W = 380; // px, desktop hover card width (16:10)
const RIGHT_GAP = 150; // px kept free for the category / year column

const ProjectList = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const previewRef = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState<string | null>(null);
    const [isDesktop, setIsDesktop] = useState(false);

    // Hover preview follows the cursor inside the list (desktop only).
    useGSAP(
        () => {
            const mq = window.matchMedia('(min-width: 768px) and (hover: hover)');
            const update = () => setIsDesktop(mq.matches);
            update();
            mq.addEventListener('change', update);

            const el = previewRef.current;
            const box = containerRef.current;
            if (!el || !box) return () => mq.removeEventListener('change', update);

            const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
            const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });

            const onMove = (e: MouseEvent) => {
                const r = box.getBoundingClientRect();
                const w = el.offsetWidth;
                const h = el.offsetHeight;
                // pinned to the right of the list, beside the titles; follows the cursor vertically
                // with a slight horizontal drift for a sense of motion
                const drift = ((e.clientX - r.left) / r.width - 0.5) * 40;
                const x = Math.max(r.width - w - RIGHT_GAP + drift, 0);
                const y = Math.min(Math.max(e.clientY - r.top - h / 2, -h / 4), r.height - h * 0.75);
                xTo(x);
                yTo(y);
            };
            box.addEventListener('mousemove', onMove);
            return () => {
                box.removeEventListener('mousemove', onMove);
                mq.removeEventListener('change', update);
            };
        },
        { scope: containerRef },
    );

    const activeProject = PROJECTS.find((p) => p.slug === active);

    return (
        <section className="work" id="selected-projects" aria-labelledby="work-title">
            <h2 id="work-title" className="display title-reveal">
                Selected
                <br />
                projects
            </h2>

            <div
                className="group/projects relative"
                ref={containerRef}
                onMouseLeave={() => setActive(null)}
            >
                {/* Desktop hover preview */}
                <div
                    ref={previewRef}
                    aria-hidden="true"
                    className={cn(
                        'max-md:hidden pointer-events-none absolute left-0 top-0 z-20 transition-opacity duration-300 ease-out',
                        active && isDesktop ? 'opacity-100' : 'opacity-0',
                    )}
                    style={{ width: PREVIEW_W }}
                >
                    <div
                        className={cn(
                            'work-thumb transition-transform duration-500 ease-out',
                            active && isDesktop ? 'scale-100 -rotate-3' : 'scale-90 rotate-0',
                        )}
                    >
                        {/* One tall image per project. The hovered one rides from the top of the
                            page to the bottom and back for as long as the pointer stays. */}
                        {PROJECTS.map((project) => (
                            <Image
                                key={project.slug}
                                src={project.longThumbnail}
                                alt=""
                                width={900}
                                height={Math.round(562.5 * project.frames)}
                                sizes={`${PREVIEW_W}px`}
                                style={{ '--frames': project.frames } as React.CSSProperties}
                                className={cn(
                                    'page transition-opacity duration-500 ease-out',
                                    project.slug === active
                                        ? 'opacity-100 is-playing'
                                        : 'opacity-0',
                                )}
                            />
                        ))}
                        {activeProject && (
                            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-xs font-bold">
                                <span className="rounded-full bg-acid px-2.5 py-1 text-ink">
                                    {activeProject.category}
                                </span>
                                <span className="rounded-full bg-ink px-2.5 py-1 text-lavender">
                                    {activeProject.year}
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-col max-md:gap-14">
                    {PROJECTS.map((project, index) => (
                        <Project
                            index={index}
                            project={project}
                            onMouseEnter={setActive}
                            key={project.slug}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectList;
