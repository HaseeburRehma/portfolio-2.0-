'use client';
import parse from 'html-react-parser';
import TransitionLink from '@/components/TransitionLink';
import { IProject } from '@/types';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { useRef } from 'react';

interface Props {
    project: IProject;
}

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ProjectDetails = ({ project }: Props) => {
    const containerRef = useRef<HTMLDivElement>(null);

    // parallax effect on images
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add('(prefers-reduced-motion: no-preference)', () => {
                gsap.utils.toArray<HTMLDivElement>('#images > div').forEach((imageDiv) => {
                    gsap.to(imageDiv, {
                        backgroundPosition: `center 0%`,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: imageDiv,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true,
                        },
                    });
                });
            });
        },
        { scope: containerRef },
    );

    return (
        <article ref={containerRef}>
            <header className="detail-hero wave-bottom">
                <TransitionLink back href="/" className="detail-back group">
                    <ArrowLeft className="group-hover:-translate-x-1 group-hover:text-acid transition-all duration-300" />
                    Back
                </TransitionLink>

                <h1 className="display">
                    <span className="hero-line">
                        <span>{project.title}</span>
                    </span>
                </h1>

                <div className="detail-links">
                    {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer noopener">
                            Open the live site <ExternalLink size={18} />
                        </a>
                    )}
                    {project.sourceCode && (
                        <a href={project.sourceCode} target="_blank" rel="noreferrer noopener">
                            Source code <Github size={18} />
                        </a>
                    )}
                </div>
            </header>

            <div className="detail-body">
                <div className="grid gap-10 md:grid-cols-12 max-w-[1100px] mx-auto">
                    <div className="md:col-span-4 space-y-8">
                        <div>
                            <p className="detail-label">Year</p>
                            <div className="text-lg font-bold">{project.year}</div>
                        </div>
                        {project.category && (
                            <div>
                                <p className="detail-label">Type</p>
                                <div className="text-lg font-bold">{project.category}</div>
                            </div>
                        )}
                        <div>
                            <p className="detail-label">Tech &amp; technique</p>
                            <ul className="work-tags !mt-0">
                                {project.techStack.map((tech) => (
                                    <li key={tech}>{tech}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="md:col-span-8 space-y-8">
                        <div>
                            <p className="detail-label">Description</p>
                            <div className="text-lg font-medium leading-relaxed markdown-text">
                                {parse(project.description)}
                            </div>
                        </div>
                        {project.role && (
                            <div>
                                <p className="detail-label">My role</p>
                                <div className="text-lg font-medium leading-relaxed">
                                    {parse(project.role)}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div
                    className="relative flex flex-col gap-5 max-w-[1100px] mx-auto mt-14 md:mt-20"
                    id="images"
                >
                    {project.images.map((image) => (
                        <div
                            key={image}
                            className="detail-shot reveal group"
                            style={{
                                backgroundImage: `url(${image})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center 50%',
                                backgroundRepeat: 'no-repeat',
                            }}
                        >
                            <a
                                href={image}
                                target="_blank"
                                aria-label="Open the full image"
                                className="absolute top-4 right-4 size-12 inline-flex justify-center items-center rounded-full bg-ink text-lavender transition-all opacity-0 hover:bg-acid hover:text-ink group-hover:opacity-100 focus-visible:opacity-100"
                            >
                                <ExternalLink />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </article>
    );
};

export default ProjectDetails;
