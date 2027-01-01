import { notFound } from 'next/navigation';
import ProjectDetails from './_components/ProjectDetails';
import JsonLd from '@/components/JsonLd';
import { PROJECTS, toneOf } from '@/lib/data';
import { plainText, projectSchema, shorten } from '@/lib/seo';
import { Metadata } from 'next';

export const generateStaticParams = async () => {
    return PROJECTS.map((project) => ({ slug: project.slug }));
};

export const generateMetadata = async ({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
    const { slug } = await params;
    const project = PROJECTS.find((project) => project.slug === slug);
    if (!project) return {};

    const title = `${project.title}: ${project.category ?? 'project'} with ${project.techStack
        .slice(0, 3)
        .join(', ')}`;
    const description = shorten(plainText(project.description));
    const path = `/projects/${project.slug}`;

    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: 'article',
            url: path,
            title,
            description,
            images: [{ url: project.thumbnail, width: 1280, height: 800, alt: `${project.title} screenshot` }],
        },
        twitter: { card: 'summary_large_image', title, description, images: [project.thumbnail] },
    };
};

const Page = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;

    const index = PROJECTS.findIndex((project) => project.slug === slug);

    if (index < 0) {
        return notFound();
    }

    const project = PROJECTS[index];
    const nextIndex = (index + 1) % PROJECTS.length;

    return (
        <>
            <JsonLd data={projectSchema(project)} />
            <ProjectDetails
                key={slug}
                project={project}
                tone={toneOf(index)}
                next={PROJECTS[nextIndex]}
                nextTone={toneOf(nextIndex)}
            />
        </>
    );
};

export default Page;
