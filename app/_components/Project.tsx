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

// the card's one line of text: the description up to its first full stop or list
const firstLine = (html: string) =>
    plainText(html).split(/(?<=[.?!])\s|(?<!\)):\s|,\splus\s/)[0].replace(/\.$/, '');

const Project = ({ index, project, tone }: Props) => {
    return (
        <TransitionLink
            href={`/projects/${project.slug}`}
            data-cursor="open"
            className={`work-card work-card--${tone}`}
        >
            <p className="work-meta">
                <span>{project.year}</span>
                <span>{project.category}</span>
            </p>

            <div className="work-head">
                <h3>{project.title}</h3>
                <p>{firstLine(project.description)}</p>
                <ArrowUpRight className="work-go" />
            </div>

            {/* One tall image of the page. It rides from top to bottom and back while the
                pointer is on the card; on phones it runs on its own. */}
            <div className="work-panel">
                <div className="work-shot">
                    <Image
                        src={project.longThumbnail}
                        alt={`${project.title} screenshot`}
                        width={1440}
                        height={900 * project.frames}
                        sizes="(max-width: 767px) 80vw, 50vw"
                        style={{ '--frames': project.frames } as CSSProperties}
                        className="page"
                        loading={index === 0 ? 'eager' : 'lazy'}
                    />
                </div>
            </div>
        </TransitionLink>
    );
};

export default Project;
