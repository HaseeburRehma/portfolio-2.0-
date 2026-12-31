import TransitionLink from '@/components/TransitionLink';
import { ArrowUpRight } from '@/components/icons';
import { plainText } from '@/lib/seo';
import { IProject } from '@/types';
import Image from 'next/image';
import type { CSSProperties } from 'react';

interface Props {
    index: number;
    project: IProject;
    tone: string;
}

// first sentence of the description, as the card's one line of text
const firstSentence = (html: string) => plainText(html).split(/(?<=[.?!])\s/)[0];

const Project = ({ index, project, tone }: Props) => {
    return (
        <TransitionLink
            href={`/projects/${project.slug}`}
            data-cursor="open"
            className={`work-card work-card--${tone} reveal`}
        >
            {/* One tall image of the page. It rides from top to bottom and back while the
                pointer is on the card; on phones it runs on its own. */}
            <div className="work-shot">
                <Image
                    src={project.longThumbnail}
                    alt={`${project.title} screenshot`}
                    width={900}
                    height={Math.round(562.5 * project.frames)}
                    sizes="(max-width: 767px) 90vw, 55vw"
                    style={{ '--frames': project.frames } as CSSProperties}
                    className="page"
                    loading={index === 0 ? 'eager' : 'lazy'}
                />
            </div>

            <div className="work-body">
                <p className="work-kicker">
                    <span>{(index + 1).toString().padStart(2, '0')}</span>
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                </p>
                <h3>{project.title}</h3>
                <p className="work-line">{firstSentence(project.description)}</p>
                <ul className="work-chips">
                    {project.techStack.slice(0, 4).map((tech) => (
                        <li key={tech}>{tech}</li>
                    ))}
                </ul>
            </div>

            <b className="work-go" aria-hidden="true">
                <ArrowUpRight />
            </b>
        </TransitionLink>
    );
};

export default Project;
