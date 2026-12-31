import TransitionLink from '@/components/TransitionLink';
import { ArrowUpRight } from '@/components/icons';
import { IProject } from '@/types';
import Image from 'next/image';
import type { CSSProperties } from 'react';

interface Props {
    index: number;
    project: IProject;
    onMouseEnter: (_slug: string) => void;
}

const Project = ({ index, project, onMouseEnter }: Props) => {
    return (
        <TransitionLink
            href={`/projects/${project.slug}`}
            data-cursor="open"
            className="project-item group block md:py-7 md:border-b first:md:border-t md:group-hover/projects:opacity-40 md:hover:!opacity-100 transition-opacity duration-300"
            onMouseEnter={() => onMouseEnter(project.slug)}
        >
            {/* Phone: the same tall image, scrolling on its own inside the card */}
            <div className="work-thumb md:hidden mb-5">
                <Image
                    src={project.longThumbnail}
                    alt={`${project.title} screenshot`}
                    width={900}
                    height={Math.round(562.5 * project.frames)}
                    sizes="100vw"
                    style={{ '--frames': project.frames } as CSSProperties}
                    className="page is-playing"
                    loading="lazy"
                />
            </div>

            <div className="flex items-start gap-3 md:gap-6">
                <div className="pt-1.5 md:pt-3 text-sm md:text-base font-extrabold tabular-nums">
                    {(index + 1).toString().padStart(2, '0')}
                </div>

                <div className="flex-1 min-w-0">
                    <h3 className="work-title display flex items-center gap-4">
                        <span>{project.title}</span>
                        <ArrowUpRight className="max-md:hidden size-[0.7em] shrink-0 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500" />
                    </h3>
                    <ul className="work-tags">
                        {project.techStack.slice(0, 4).map((tech) => (
                            <li key={tech}>{tech}</li>
                        ))}
                    </ul>
                </div>

                <div className="hidden lg:flex flex-col items-end gap-1 pt-3 text-right">
                    <span className="text-sm font-bold">{project.category}</span>
                    <span className="font-anton text-xl">{project.year}</span>
                </div>
            </div>
        </TransitionLink>
    );
};

export default Project;
